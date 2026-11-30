# Quran.com for Alfred

Open Quran.com verses straight from Alfred with the `quran` keyword.

| Type | Opens |
| --- | --- |
| `quran 7:172` | Verse 7:172 |
| `quran 7:172-173` | Verses 172–173 of Surah Al-A'raf |
| `quran 7 172` | Same as `7:172` |
| `quran 18` | All of Surah Al-Kahf |
| `quran baqarah 255` / `quran kahf 1-10` | Surahs by name |
| `quran mercy` | A Quran.com search for "mercy" |
| `quran` | Quran.com home |

Each result shows the surah's name and meaning before you press Return. If a verse doesn't exist (`2:300`), Alfred says so instead of opening a broken page. A range past the surah's end is cut to its last verse. A search result is always offered last.

## Installation

1. Use Alfred 5 or later with Powerpack.
2. Download [Quran.com.alfredworkflow](../../raw/refs/heads/main/Quran.com.alfredworkflow) and open it to import into Alfred.

There are no dependencies: the Script Filter uses JavaScript for Automation (`osascript -l JavaScript`), which ships with macOS.

## Files

- `workflow/quran.js`: parses the query and builds the Quran.com URLs. Holds the 114 surah names, meanings and verse counts (from the Quran.com API).
- `workflow/info.plist`: Alfred configuration (Script Filter → Open URL).
- `workflow/icon.png`: icon.
- `Quran.com.alfredworkflow`: importable package. Rebuild with `./build.sh`.

This is an independent workflow, not affiliated with Quran.com.
