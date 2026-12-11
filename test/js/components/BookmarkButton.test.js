// Whether the full-screen player shows its bookmark button. Bookmarks are read and written with
// plain HTTP requests, so the button must not depend on the socket.io connection being up.
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/plugins/capacitor', () => ({ AbsAudioPlayer: {} }))
vi.mock('@capacitor/dialog', () => ({ Dialog: {} }))
vi.mock('@capacitor/core', () => ({ Capacitor: { getPlatform: () => 'android' } }))

const { default: AudioPlayer } = await import('@/components/app/AudioPlayer.vue')
const showBookmarksButton = AudioPlayer.computed.showBookmarksButton

function context({ isPodcast = false, serverLibraryItemId = 'li-1', networkConnected = true, socketConnected = true } = {}) {
  return { isPodcast, serverLibraryItemId, $store: { state: { networkConnected, socketConnected } } }
}

describe('AudioPlayer bookmark button', () => {
  it('shows for a server book while the socket is disconnected', () => {
    expect(showBookmarksButton.call(context({ socketConnected: false }))).toBe(true)
  })

  it('shows for a server book while connected', () => {
    expect(showBookmarksButton.call(context())).toBe(true)
  })

  it('hides with no network connection', () => {
    expect(showBookmarksButton.call(context({ networkConnected: false }))).toBe(false)
  })

  it('hides for podcasts', () => {
    expect(showBookmarksButton.call(context({ isPodcast: true }))).toBe(false)
  })

  it('hides for items not on the server', () => {
    expect(showBookmarksButton.call(context({ serverLibraryItemId: null }))).toBe(false)
  })
})
