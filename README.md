# Madhwa Daasoham — Song Catalog

A searchable catalog of every song on the [Daasoham](https://www.youtube.com/@daasoham) YouTube channel — Kannada *dasara padagalu* (songs of the Haridasas), Sanskrit stotras, chants and serialized recitations, mostly sung by Venugopal Khatavkar.

## Browse it online

**▶ [Open the catalog](https://balaji4aws.github.io/madhwa-daasoham/)**

[![The Madhwa Daasoham catalog page](preview.png)](https://balaji4aws.github.io/madhwa-daasoham/)

Search by song, composer or singer; filter by language, composer or lyrics script; sort by views or date; read the lyrics in each script the channel typed; and click through to watch on YouTube.

## What this is, and why

The Daasoham channel has hundreds of songs, and everything useful about each one — who wrote it, who sings it, the language, the lyrics — is buried in free-text video descriptions. You cannot search or sort that. There is no list of "all the Purandara Dasa songs" or "songs with Telugu lyrics".

So this project turns that scattered text into **one clean table**, with a row per video and a column for each useful fact, and puts a **simple web page** on top of it so anyone can browse and search. Two pieces:

- **`daasoham_videos.csv`** — the data. One row per video: title, composer, singer, upload date, views, duration, link, and the lyrics the channel typed in the description, separated by script (Kannada, Telugu, Devanagari, Tamil, Roman, …).
- **`index.html`** — the page you see above. It reads the CSV and lets people search, filter, read lyrics and open videos. It is one self-contained file with no logins and nothing to install.

Everything comes from information the channel already made public. Nothing is transcribed from audio, and the facts in free text (composer, singer, language) are read from the description as carefully as possible, with the original description kept in the data so anything can be checked.

## What's inside (snapshot 2026-12-29)

- **485 songs** (469 regular videos, 16 Shorts), uploaded 2019 to 2026, **144 million** views in all.
- **Sung language:** Kannada 229 · Sanskrit 170 · a few Telugu and Hindi · 81 not labelled.
- **Lyrics** are in the description for 210 songs, often typed in several scripts at once; a few also link a lyrics PDF.
- **Most songs (309)** name who wrote them. The most frequent composers:

| Composer | Songs |
|---|---|
| Prasanna Vitthala Dasa (Pt. Vadirajacharya Karanam) | 51 |
| Vadirajaru (Sri Vadiraja Tirtha) | 27 |
| Jagannatha Dasa | 27 |
| Vijaya Dasa | 23 |
| Purandara Dasa | 21 |
| Harapanahalli Bheemavva | 17 |
| Narayana Panditacharya (Sumadhwa Vijaya) | 16 |

- **Most-viewed:** Sri Raghavendra Akshara Malika Stotra (21.6 M), Sri Raghavendra Stotra (14.2 M), Gajendra Moksha (13.8 M).

## Using the data directly

The CSV is self-describing — open it in Excel, Google Sheets, a notebook, or hand it to an AI assistant. A few things worth knowing so it isn't misread:

- **An empty cell means the channel didn't state it**, not that it doesn't exist.
- **Script is not language.** Lyrics typed in Telugu script are usually still a Kannada song; the channel often types one song in four or five scripts.
- **Two different Vadirajas:** *Vadirajaru* is the 16th-century saint; *Prasanna Vitthala Dasa (Pt. Vadirajacharya Karanam)* is a modern composer. They are kept separate.
- **"About" is not "by":** a "Vadiraja Stuti" is a song *about* that saint, not one he wrote.
- **Lyrics are shown exactly as the channel typed them** (transliterations, not translations), and some songs have lyrics only on-screen or in subtitles, which are not in the file.
- **Numbers are a snapshot;** views and the song list are as of the date above.

The full list of columns and how each is derived is in [`DESIGN.md`](DESIGN.md).

## Note

Unofficial. All songs and content belong to the Daasoham channel; this is just a catalog of its public information, made by a listener.
