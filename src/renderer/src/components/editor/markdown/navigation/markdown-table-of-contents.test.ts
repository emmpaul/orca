import { describe, expect, it } from 'vitest'
import { buildMarkdownTableOfContents } from './markdown-table-of-contents'

describe('buildMarkdownTableOfContents', () => {
  it('slugs the raw heading text so ids match rehype-slug for consecutive spaces', () => {
    const toc = buildMarkdownTableOfContents('## Build  status\n')

    expect(toc).toEqual([{ children: [], id: 'build--status', level: 2, title: 'Build status' }])
  })

  it('suffixes duplicate consecutive-space headings like the preview', () => {
    const toc = buildMarkdownTableOfContents('## Build  status\n\n## Build  status\n')

    expect(toc.map((item) => item.id)).toEqual(['build--status', 'build--status-1'])
    expect(toc.map((item) => item.title)).toEqual(['Build status', 'Build status'])
  })
})
