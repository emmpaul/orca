// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { scrollToAnchorInEditor } from './markdown-anchor-scroll'

function editorRoot(html: string): HTMLElement {
  const root = document.createElement('div')
  root.innerHTML = html
  document.body.append(root)
  return root
}

function scrolledHeadingIds(root: HTMLElement, anchor: string): string[] {
  const scrolled: string[] = []
  for (const heading of root.querySelectorAll<HTMLElement>('h2')) {
    heading.scrollIntoView = vi.fn(() => {
      scrolled.push(heading.dataset.testid ?? '')
    })
  }
  scrollToAnchorInEditor(root, anchor)
  return scrolled
}

describe('scrollToAnchorInEditor', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('resolves a consecutive-space heading by its rehype-slug id', () => {
    const root = editorRoot(
      '<h2 data-testid="single">Build status</h2><h2 data-testid="double">Build  status</h2>'
    )

    expect(scrolledHeadingIds(root, 'build--status')).toEqual(['double'])
  })

  it('resolves the duplicate suffix for repeated consecutive-space headings', () => {
    const root = editorRoot(
      '<h2 data-testid="first">Build  status</h2><h2 data-testid="second">Build  status</h2>'
    )

    expect(scrolledHeadingIds(root, 'build--status-1')).toEqual(['second'])
  })
})
