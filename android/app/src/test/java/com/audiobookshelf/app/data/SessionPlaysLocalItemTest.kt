package com.audiobookshelf.app.data

import com.audiobookshelf.app.player.PLAYMETHOD_DIRECTPLAY
import com.audiobookshelf.app.player.PLAYMETHOD_LOCAL
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

// Deleting a download closes playback only when the loaded session plays from that download.
class SessionPlaysLocalItemTest {
  private val metadata = MediaTypeMetadata("Book", false)

  private fun localItem(id: String) =
    LocalLibraryItem(
      id, "internal-folder", "/downloads", "/downloads/$id", "file:///downloads/$id", false, "book",
      MediaType(metadata, null), mutableListOf(), null, null, true, null, null, null, "li-1"
    )

  private fun track(localFileId: String) =
    AudioTrack(0, 0.0, 100.0, "Episode", "/$localFileId.mp3", "audio/mpeg", null, true, localFileId, null)

  private fun session(playMethod: Int, localItem: LocalLibraryItem?, tracks: List<AudioTrack> = listOf()) =
    PlaybackSession(
      "session-1", null, "li-1", null, "book", metadata, DeviceInfo("d", "m", "m", 34, "0"),
      listOf(), "Book", null, null, 100.0, playMethod, 0L, 0L, 0L, tracks.toMutableList(), 10.0, null,
      localItem, null, null, null, null
    )

  @Test
  fun matchesTheLocalSessionOfTheDeletedItem() {
    assertTrue(sessionPlaysLocalItem(session(PLAYMETHOD_LOCAL, localItem("local_li-1")), "local_li-1"))
  }

  @Test
  fun ignoresADifferentDownload() {
    assertFalse(sessionPlaysLocalItem(session(PLAYMETHOD_LOCAL, localItem("local_li-1")), "local_li-2"))
  }

  @Test
  fun ignoresAStreamedSession() {
    assertFalse(sessionPlaysLocalItem(session(PLAYMETHOD_DIRECTPLAY, null), "local_li-1"))
  }

  @Test
  fun matchesADeletedTrackTheSessionPlays() {
    val playing = session(PLAYMETHOD_LOCAL, localItem("local_li-1"), listOf(track("file-a")))
    assertTrue(sessionPlaysLocalItem(playing, "local_li-1", "file-a"))
  }

  @Test
  fun ignoresAnotherEpisodeOfTheSameDownload() {
    val playing = session(PLAYMETHOD_LOCAL, localItem("local_li-1"), listOf(track("file-a")))
    assertFalse(sessionPlaysLocalItem(playing, "local_li-1", "file-b"))
  }

  @Test
  fun ignoresNoSessionOrNoId() {
    assertFalse(sessionPlaysLocalItem(null, "local_li-1"))
    assertFalse(sessionPlaysLocalItem(session(PLAYMETHOD_LOCAL, localItem("local_li-1")), ""))
  }
}
