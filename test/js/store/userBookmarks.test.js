import { describe, expect, it } from 'vitest'
import { mutations } from '@/store/user'

function stateWithBookmarks(bookmarks) {
  return { user: { bookmarks } }
}

describe('user addBookmark', () => {
  it('adds a new bookmark to the user', () => {
    const state = stateWithBookmarks([])
    mutations.addBookmark(state, { libraryItemId: 'li-1', time: 60, title: 'Chapter 2' })
    expect(state.user.bookmarks).toEqual([{ libraryItemId: 'li-1', time: 60, title: 'Chapter 2' }])
  })

  it('replaces a bookmark at the same time in the same item instead of duplicating it', () => {
    const state = stateWithBookmarks([{ libraryItemId: 'li-1', time: 60, title: 'Old' }])
    mutations.addBookmark(state, { libraryItemId: 'li-1', time: 60, title: 'New' })
    expect(state.user.bookmarks).toEqual([{ libraryItemId: 'li-1', time: 60, title: 'New' }])
  })

  it('keeps bookmarks at the same time in other items', () => {
    const other = { libraryItemId: 'li-2', time: 60, title: 'Other book' }
    const state = stateWithBookmarks([other])
    mutations.addBookmark(state, { libraryItemId: 'li-1', time: 60, title: 'This book' })
    expect(state.user.bookmarks).toContainEqual(other)
    expect(state.user.bookmarks).toHaveLength(2)
  })

  it('does nothing when no user is loaded', () => {
    const state = { user: null }
    mutations.addBookmark(state, { libraryItemId: 'li-1', time: 60, title: 'x' })
    expect(state.user).toBeNull()
  })
})
