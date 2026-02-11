import type { Media, Post } from '@/payload-types'

export const SITE_NAME = 'NewsBlog'
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
export const DEFAULT_TITLE = `${SITE_NAME} - Your Daily Tech Insights`
export const DEFAULT_DESCRIPTION = 'A modern news blog built with Next.js and Payload CMS'

export const buildAbsoluteUrl = (pathname = '/') => {
  const normalizedPath = pathname.startsWith('/') ? pathname : `/${pathname}`
  return new URL(normalizedPath, SITE_URL).toString()
}

const walkLexicalNodes = (node: unknown, fragments: string[]) => {
  if (!node || typeof node !== 'object') return

  const maybeNode = node as { text?: unknown; children?: unknown }
  if (typeof maybeNode.text === 'string') fragments.push(maybeNode.text)

  if (Array.isArray(maybeNode.children)) {
    maybeNode.children.forEach((child) => walkLexicalNodes(child, fragments))
  }
}

export const extractLexicalText = (value: Post['content'] | undefined, maxLength = 160) => {
  if (!value) return ''

  const fragments: string[] = []
  walkLexicalNodes(value.root, fragments)

  const normalized = fragments.join(' ').replace(/\s+/g, ' ').trim()
  if (!normalized) return ''

  if (normalized.length <= maxLength) return normalized
  return `${normalized.slice(0, maxLength - 1).trimEnd()}...`
}

export const getImageFromMedia = (value: number | Media | null | undefined) => {
  if (!value || typeof value !== 'object') return null
  return value.url ? buildAbsoluteUrl(value.url) : null
}
