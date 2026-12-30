# How this catalogue is made

This explains, in plain terms, how the Madhwa Daasoham catalogue is built — both the list of songs (`daasoham_videos.csv`) and the web page that lets you browse it (`index.html`). For what is inside and how to use it, see `README.md`.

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
5. **Save.** The table is saved as one CSV file. The full original description stays in every row, so any value can be checked.

## The web page

`index.html` is the page you browse. A few things about it:

- It is **one self-contained file** — no separate programs or libraries, and nothing to install.
- When it opens, it reads the CSV and shows every song as a card with its thumbnail, details and lyrics.
- You can **search** by song, composer, singer or a line of the lyrics, **narrow** the list with filters, and **sort** it.
- The search ignores filler words (so "show me the songs of Purandara Dasa" works) and **suggests** composers, singers and songs as you type.
- Clicking a song opens it on **YouTube**.
- The page is published online so anyone can open it in a browser; it always reads the latest version of the table.

## Keeping it up to date

From time to time the catalogue is refreshed by hand — the same steps are run again to add new videos, update view counts, and record the date if a video's title or description was edited. Videos that disappear from the channel stay in the table, marked as no longer on the channel.

## What we don't do

- We don't listen to or transcribe any audio. Everything comes from text the channel already published.
- We don't guess. If the description doesn't say something, the cell stays empty.
- Lyrics that appear only on screen or in subtitles are not included.

## Limits

The sorting is done by rules, not by a person reading every video, so a few values may be off. When something matters, check the `description` column. A song's language is a well-informed guess from its text, not a check against the audio.
