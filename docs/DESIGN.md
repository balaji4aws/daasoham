# How this catalogue is made

This explains, in plain terms, how the Daasoham catalogue is built — the raw list of songs collected from YouTube (`raw.csv`), the tidied list the web page actually shows (`processed.csv`), and the web page itself (`index.html`). For what is inside and how to use it, see `README.md`.

## The idea

The [Daasoham](https://www.youtube.com/@daasoham) YouTube channel has hundreds of devotional songs. Each video's description often says who wrote the song, who sang it, and sometimes gives the full lyrics — all in free-flowing text that is hard to search. This project does two things:

- Turns those descriptions into a clean table: one row per video, with a separate column for each piece of information.
- Puts a simple web page on top of that table so anyone can search, filter and read.

## Building the table

1. **List every video.** We read the channel's video list and Shorts list to get the ID of every video.
2. **Collect the details.** For each video we collect what YouTube shows publicly: title, description, upload date, length, views, likes, comments and tags. We go slowly, a few videos at a time with pauses in between, so we don't overload YouTube.
3. **Sort the description into columns.** The description is plain text, so we read it line by line and pick out:
   - **Composer:** from the channel's own credit line, such as "Written by Sri Purandara Dasaru". Different spellings of one name are merged, so ಪುರಂದರ, Purandararu and Purandara Dasaru all become *Purandara Dasa*. A saint only *mentioned* in a song isn't counted as its writer.
   - **Singer and music:** from lines like "Sung by …" or "Music: …".
   - **Lyrics:** lines of verse are grouped by the alphabet they are written in, so Kannada, Telugu, Tamil, Devanagari, Malayalam and English letters each get their own column. Lyrics are copied exactly as written.
   - **Language of the song:** if the channel says it ("Telugu song"), we use that. Otherwise we look at the lyrics or title — Sanskrit and Kannada words end in different ways, which is a reliable clue. The table also records *why* each language was chosen.
4. **Double-check.** We spot-check the results against the original descriptions, and the language step was tested on songs whose language was already known.
5. **Save the raw table.** The result is saved as `raw.csv`, exactly as collected. The full original description stays in every row, so any value can be checked.
6. **Tidy into `processed.csv`.** The raw credit line sometimes runs on into a whole sentence (for example "Prasannavitthala Daasaru and performed by Venugopal Khatavkar"). A cleaning step trims the composer name back to just the name, drops anything that isn't a name, and, when a performer is named there but the singer column is empty, moves that performer into the singer column. The raw file is never changed; the web page reads this tidied `processed.csv`.

## The web page — features

`index.html` is the page you browse: **one self-contained file**, no libraries and nothing to install. It reads the CSV when it opens and shows every song as a card. Its full feature set:

**Search**
- Searches across song name, composer, singer **and the full lyrics text**, in any script — so you can find a song from a line of its lyrics, not just its title.
- Ignores filler words, so "show me the songs of Purandara Dasa" works.
- Forgives accents and small typos — "raghavendra" finds "Rāghavendra", "purandra" finds "Purandara".
- Ranks the best matches first (a title match beats a passing mention in the lyrics), then by the chosen sort order.
- Suggests composers, singers and songs as you type, usable by mouse or arrow keys.

**Filter and sort**
- Filter by sung language, composer, lyrics script, whether a song has a lyrics PDF, or video vs Short.
- Sort by most-viewed, most-liked, newest, oldest, longest, shortest or title. Search and filters combine.
- The page opens showing the songs that have lyrics, most-viewed first; set the lyrics filter to "Any lyrics" to list every song.

**Discover**
- A "Song of the day" — the same pick for everyone each day, changing at midnight.
- Quick-pick chips for the top composers, a "Surprise me" random song, and a "Stats" panel with the collection broken down by language and by year.
- "Recently viewed" picks up the songs whose lyrics you last opened.
- "Watch a series in order" groups the multi-part recordings (Sumadhwa Vijaya, Harikathamruta Sara, Srinivasa Kalyana, Dwadasha Stotra, Jitante Stotra), oldest-first, with a "Play all in order" button.

**Reading**
- A light/dark theme toggle, remembered on the device (and it follows your system setting the first time).
- A "Dual" view shows a second script under each line (Roman by default) — handy for singing along in a script you don't read; it is machine-made and marked not human-verified.
- Print a clean lyrics sheet for pooja, and get around by keyboard (`/` to search, ←/→ to switch script tabs, Esc to close).
- At the foot of the lyrics view, "More by this composer" links keep you browsing.

**What each song shows**
- Thumbnail, length, composer (tap it to see all songs by that composer), the music director when one is credited, upload date and view count, and a "New" badge on songs added in the last 30 days.
- The lyrics on the page, with a tab per script (Kannada, Devanagari, Telugu, Tamil, Malayalam, Roman), shown exactly as the channel typed them, with A−/A+ buttons to enlarge the text (the choice is remembered on the device). When you searched for a line of the lyrics, that line is highlighted and scrolled to.
- **Read any song in the script you know.** Besides the scripts the channel typed, each song offers Kannada, Devanagari, Telugu, Tamil and Roman as extra tabs marked "auto", converted on the spot. This is a *transliteration* (same sounds, different letters), not a translation; it is marked best-effort, and Tamil is only approximate because its script cannot show some sounds (kha/ga/gha and the like). The converter is a small library loaded only the first time you use it.
- Thumbnails load at a lighter size to save mobile data.
- A lyrics-PDF link when the channel gave one, or a note when the lyrics are only in the video's subtitles.
- A "best guess" note when the sung language was inferred rather than stated by the channel.
- One tap opens the song on YouTube.

**Your own favourites**
- A ★ on each song saves it to a personal set kept in the browser (no account, no server) — the set survives closing the page and stays on that device.
- A "Favourites" button shows just the saved songs, and "Play my favourites" opens them as one continuous YouTube queue.
- For a long list, the "Play" button opens 50 songs at a time and advances through the rest on each click.

**Sharing and embedding**
- A "Share" button on each song copies a link to that one song (`?song=<id>`); opening it brings up the catalogue with that song's lyrics already showing — handy for sending a single song in a chat.
- Every search and filter is kept in the web address, so any view can be bookmarked or shared, and the page can be embedded in another site already showing a chosen view.
- A link preview (title, description and image) appears when the link is shared in chat or social apps.
- Works on phones and computers, and always reads the latest version of the table.
- Can be installed as an app ("Add to Home Screen") and keeps working offline — the page and the song list are cached, so a saved view opens with no connection; when online it always fetches the latest.

## Keeping it up to date

From time to time the catalogue is refreshed by hand — the same steps are run again to add new videos, update view counts, and record the date if a video's title or description was edited. Videos that disappear from the channel stay in the table, marked as no longer on the channel.

## What we don't do

- We don't listen to or transcribe any audio. Everything comes from text the channel already published.
- We don't guess. If the description doesn't say something, the cell stays empty.
- Lyrics that appear only on screen or in subtitles are not included.

## Limits

The sorting is done by rules, not by a person reading every video, so a few values may be off. When something matters, check the `description` column. A song's language is a well-informed guess from its text, not a check against the audio.
