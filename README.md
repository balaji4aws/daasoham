# Daasoham — Song Catalogue

A simple website to find and enjoy the songs from the [Daasoham](https://www.youtube.com/@daasoham) YouTube channel — the devotional songs of the Haridasas in Kannada, along with Sanskrit prayers (stotras) and chants, mostly sung by Venugopal Khatavkar.

## [▶ Open the Catalogue](https://balaji4aws.github.io/daasoham/?script=__any&sort=views)

[![The Daasoham catalogue page in action](assets/preview.gif)](https://balaji4aws.github.io/daasoham/?script=__any&sort=views)

## What did I build?

A simple website that gathers every song from the Daasoham channel into one place you can search, sort and read. Behind the page is a single tidy list of all the songs with their details — the song name, who wrote it, who sings it, the language, the words, the date and the view count — and the website sits on top of that list.

## Why I built it?

The channel has hundreds of songs, and everything about each one sits inside its video description. To find a particular kind of song you had to open video after video and read each one. There was no way to simply search or sort them.

I wanted to be able to type a name like "Purandara" and instantly see all his songs, or pick a filter to list only the songs whose words are written out. So I made this.

## How to use it?

1. [Open the catalogue](https://balaji4aws.github.io/daasoham/?script=__any&sort=views).
2. Type a song, composer, singer — or even a line of the lyrics — in the search box, or use the drop-downs to narrow the list.
3. Click a song to watch it on YouTube, or tap **Lyrics** to read the words right there.

The page opens on the songs that have written lyrics, most-viewed first — switch the lyrics drop-down to **"Any lyrics"** to see every song.

Nothing to install and no sign-in. It works on a phone or a computer.

## Product Features

What the catalogue lets you do:

- **Smart search** — by song name, composer, singer, or a line of the lyrics (any script); it forgives accents and small typos, suggests names as you type, and shows the best matches first.
- **Filter** by language, composer, lyrics script (or whether a song has a lyrics PDF), or video vs Short, and **sort** by views, likes, date (newest or oldest), length or title.
- **Read the lyrics** on the page, in Kannada, Devanagari, Telugu, Tamil, Malayalam or Roman (English) letters, with **A−/A+ buttons to enlarge the text** for easy reading.
- **Read any song in the script you know** — even one the channel didn't type it in; it can be shown in Kannada, Devanagari, Telugu, Tamil or Roman on the spot (a best-effort conversion of the letters, marked "auto").
- **One tap** opens the song on YouTube.
- **Save your favourites** — tap the ★ on any song to keep it in your own set, then open "Favourites" to see just those and play them one after another. They stay on your device, with no sign-in.
- **Share one song** — tap "Share" on any song to copy a link that opens straight to that song's lyrics; perfect for sending in WhatsApp.
- **Share or bookmark any view** — your search and filters are saved in the page's web link.
- **Watch a series in order** — multi-part recordings like Sumadhwa Vijaya, Srinivasa Kalyana and Dwadasha Stotra are grouped so you can play every part from the beginning, in order.
- **A "Song of the day"** — one song (that has its lyrics) is featured each day, the same for everyone, so there is always something to open and listen to.
- **Download the lyrics PDF** — when the channel shared one, a **📄 PDF** button on the song opens it to read or save.
- **Install it, use it offline** — add it to your phone's home screen like an app; once it has loaded, it keeps working without a connection.

The full feature list is in [`DESIGN.md`](docs/DESIGN.md).

What it covers:

- **Every song on the channel**, going back to 2019 — the live count and view totals are shown at the top of the catalogue.
- Mostly **Kannada** songs, with many **Sanskrit** prayers, and a few in Telugu and Hindi.
- Most songs name who wrote them — Purandara Dasa, Vijaya Dasa, Vadiraja, Jagannatha Dasa and others.
- Many songs include their **full lyrics**, often typed in several scripts at once.

## Repo Structure

What is inside this project, grouped into folders:

| Folder / file | What it is |
|---|---|
| `index.html` | The catalogue web page you see above. |
| `README.md` | This page. |
| `data/processed.csv` | The clean, tidied list of songs that the web page shows; download it and open in Excel or Google Sheets. |
| `data/raw.csv` | The raw list exactly as collected from YouTube, kept as-is before tidying. |
| `docs/DESIGN.md` | A short, plain note on how the catalogue was put together. |
| `assets/` | The pictures and extras the page uses — the preview, icons and the share image. |

## Caution Notes

- Everything here comes from what the channel posted publicly. Nothing was written down by ear.
- The lyrics appear exactly as the channel typed them.
- Some songs show their words only on the video or in its subtitles, so those are not in the list.
- View counts are a snapshot from the most recent refresh, so the live numbers on YouTube may be a little higher.
- This is **unofficial**. All the songs belong to the Daasoham channel — this is simply a catalogue of its public information, made by a listener who enjoys it.
