// The player's server item id (used for bookmarks and for casting a downloaded book) comes from the
// current playback session, so it is set however playback started: the in-app play button, a
// headphone or notification press that resumes the last session, or the app relaunching mid-book.
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/plugins/capacitor', () => ({ AbsAudioPlayer: {}, AbsLogger: {} }))
vi.mock('@capacitor/dialog', () => ({ Dialog: {} }))
vi.mock('@capacitor/core', () => ({ Capacitor: { getPlatform: () => 'android' } }))

const { default: Container } = await import('@/components/app/AudioPlayerContainer.vue')
const { serverLibraryItemId, serverEpisodeId } = Container.computed

function context(session) {
  return { $store: { state: { currentPlaybackSession: session } } }
}

describe('AudioPlayerContainer server item id', () => {
  it('comes from a downloaded book session started outside the in-app play button', () => {
    const session = { libraryItemId: 'li-1', episodeId: null, localLibraryItem: { id: 'local_1' } }
    expect(serverLibraryItemId.call(context(session))).toBe('li-1')
  })

  it('comes from a streamed session', () => {
    expect(serverLibraryItemId.call(context({ libraryItemId: 'li-2' }))).toBe('li-2')
  })

  it('is null for a download with no server item', () => {
    expect(serverLibraryItemId.call(context({ libraryItemId: null, localLibraryItem: { id: 'local_2' } }))).toBe(null)
  })

  it('is null with no session', () => {
    expect(serverLibraryItemId.call(context(null))).toBe(null)
  })

  it('gives the server episode id', () => {
    expect(serverEpisodeId.call(context({ libraryItemId: 'li-3', episodeId: 'ep-1' }))).toBe('ep-1')
  })
})
