import { readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

function hasText(html) {
  return html.replace(/<[^>]*>|&nbsp;|&#160;|&#xA0;/gi, '').trim().length > 0
}

function cvContent(body) {
  const root = /<div\s+id="root">/i.exec(body)
  if (!root) return ''

  const rest = body.slice(root.index + root[0].length)
  let depth = 1
  for (const tag of rest.matchAll(/<\/?div\b[^>]*>/gi)) {
    depth += tag[0].startsWith('</') ? -1 : 1
    if (depth === 0) return rest.slice(0, tag.index)
  }
  return ''
}

function linkAttribute(link, name) {
  const attributes = link
    .slice(5, -1)
    .matchAll(/([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)
  for (const [, attribute, doubleQuoted, singleQuoted, unquoted] of attributes) {
    if (attribute.toLowerCase() === name) return doubleQuoted ?? singleQuoted ?? unquoted
  }
}

function verifyPage(html, file, url, content) {
  const markup = html.replace(
    /<!--[\s\S]*?-->|<(script|style|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,
    '',
  )
  const head = markup.match(/<head\b[^>]*>([\s\S]*?)<\/head\s*>/i)?.[1] ?? ''
  const canonicalLinks = (
    head.match(/<link(?=\s|\/?>)(?:[^"'<>]|"[^"]*"|'[^']*')*>/gi) ?? []
  ).filter((link) => linkAttribute(link, 'rel')?.toLowerCase().split(/\s+/).includes('canonical'))
  const href =
    canonicalLinks[0] && linkAttribute(canonicalLinks[0], 'href')?.replaceAll('&amp;', '&')
  if (canonicalLinks.length !== 1 || href !== url) {
    throw new Error(`${file}: expected exactly one canonical link to ${url}`)
  }

  const body = markup.match(/<body\b[^>]*>([\s\S]*?)<\/body\s*>/i)?.[1] ?? ''
  if (!hasText(content(body))) throw new Error(`${file}: missing prerendered content`)
}

function escapeXml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

export async function writeSitemap(outputDir, siteUrl) {
  const base = new URL(siteUrl)
  if (
    !['https:', 'http:'].includes(base.protocol) ||
    base.username ||
    base.password ||
    /[?#]/.test(base.href) ||
    !base.pathname.endsWith('/')
  ) {
    throw new Error('Expected an HTTP(S) site base URL ending in / without credentials or extras')
  }

  const urls = []
  for (const page of [
    { file: 'index.html', route: '', content: cvContent },
    {
      file: 'case-studies/index.html',
      route: 'case-studies/',
      optional: true,
      content: (body) => body.match(/<main\b[^>]*>([\s\S]*?)<\/main\s*>/i)?.[1] ?? '',
    },
  ]) {
    let html
    try {
      html = await readFile(join(outputDir, page.file), 'utf8')
    } catch (error) {
      if (page.optional && error.code === 'ENOENT') continue
      throw error
    }

    const url = new URL(page.route, base).href
    verifyPage(html, page.file, url, page.content)
    urls.push(url)
  }

  const entries = urls
    .map((url) => `  <url>\n    <loc>${escapeXml(url)}</loc>\n  </url>`)
    .join('\n')
  await writeFile(
    join(outputDir, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
  )
}
