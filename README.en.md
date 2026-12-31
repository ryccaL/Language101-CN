# Language101-CN · Rongsheng

[中文](README.md) · [Study online](https://ryccal.github.io/Language101-CN/) · [Offline HTML](https://github.com/ryccaL/Language101-CN/raw/refs/heads/main/index.html) · [Printable PDF](Rongsheng-Fuzhou-101.pdf)

Learn through a language you already know. The first course introduces urban Fuzhou speech, a variety of Eastern Min, with Chinese lessons and navigation.

![The opening card shows the word Fuzhou, its pronunciation and tone contours.](docs/preview.png)

## Start with one word

Open card 0001. Listen to the name of the city, 福州. Compare the citation form *houk24 ziu55* with *huk21 ziu55* in connected speech. Slow the recording down, repeat it and try the listening quiz.

- **1,000 cards in 40 groups.** Search by Chinese gloss, Yngping, broad IPA or number. The 55-page handbook follows the same numbering.
- **Ten-week study plan.** Practice tones, review favorites and revisit missed words. An optional sample pack teaches eight more family terms.
- **No sign-in.** The page stores progress in the current browser. Use 词包与进度 to export a backup before switching browsers. Online and offline progress can be separate.

For offline listening, save `index.html` to your device with its original extension, then open it in a browser. The file includes all audio and is about 21 MB.

## What would you like to learn, and in which language?

The current course teaches **Fuzhou through Mandarin**. You can already import a practice pack for a particular situation via 词包与进度. Each new language pairing needs its own course. Here are three ideas for future contributions.

| Language of instruction | Target | Example goal |
| --- | --- | --- |
| English | Fuzhou | Learn how to address relatives and chat at the dinner table |
| Mandarin | Japanese | Practice 100 phrases for train tickets, transfers and directions |
| Japanese | Shanghainese | Greet neighbors and order breakfast after moving to Shanghai |

Changing the language of instruction means adapting glosses, pronunciation tips and quiz choices. Changing the target also calls for new vocabulary, recordings cleared for sharing and exercises that teach the sounds of that language.

[Suggest a course](https://github.com/ryccaL/Language101-CN/issues/new?title=Course%20idea). Include your preferred language of instruction, target language, level, situation and approximate number of words or phrases. For example, “English → Fuzhou, complete beginner, 30 phrases to talk to Grandma at Lunar New Year.”

## Build and check

Run these commands from the repository root with Python 3.8 or later. No third-party packages or internet access are required.

```sh
python tools/build.py
python tools/check.py
```

Edit the [source files](src/) or [course data](content/course.json), then rebuild. Please include the card number and the local variant you know in [corrections](CONTRIBUTING.md). Some connected-speech transcriptions still need native-speaker review.

## Credits and licenses

Thanks to the [SeeDict community](https://www.seedict.com), its speakers, Xiaocan Li and Haoyu Lin. This course adapts [FuzhouBench v1.0.1](https://github.com/Nang-muoi-sing/FuzhouBench). We selected and grouped entries, edited Mandarin glosses, added transcription and practice material, and retained the original recordings.

Original software and interface files in `src/` and `tools/` are [MIT licensed](LICENSE). The course, audio and handbook are shared under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Both apply to their respective parts of the bundled HTML. Please read the [attribution and recording terms](NOTICE.md) before reuse.
