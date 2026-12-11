// A created bookmark must reach the store from the HTTP response, not only from the server's
// socket.io user_updated push, which never arrives while the socket is down.
import { describe, expect, it, vi } from 'vitest'

vi.mock('@capacitor/dialog', () => ({ Dialog: {} }))

const { default: BookmarksModal } = await import('@/components/modals/BookmarksModal.vue')

describe('BookmarksModal submitCreateBookmark', () => {
  it('adds the bookmark the server returns to the store', async () => {
    const created = { libraryItemId: 'li-1', time: 61, title: 'Here', createdAt: 1 }
    const ctx = {
      newBookmarkTitle: 'Here',
      currentTime: 61.7,
      libraryItemId: 'li-1',
      showBookmarkTitleInput: true,
      show: true,
      $nativeHttp: { post: vi.fn().mockResolvedValue(created) },
      $store: { commit: vi.fn() },
      $toast: { success: vi.fn(), error: vi.fn() },
      $strings: {},
      $formatDate: vi.fn()
    }
    BookmarksModal.methods.submitCreateBookmark.call(ctx)
    await vi.waitFor(() => expect(ctx.$store.commit).toHaveBeenCalledWith('user/addBookmark', created))
    expect(ctx.$nativeHttp.post).toHaveBeenCalledWith('/api/me/item/li-1/bookmark', { title: 'Here', time: 61 })
  })
})
