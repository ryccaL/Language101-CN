# Language101-CN · Rongsheng

[中文](README.md) · [Study online](https://ryccal.github.io/Language101-CN/) · [Offline HTML](https://github.com/ryccaL/Language101-CN/raw/refs/heads/main/index.html) · [Printable PDF](Rongsheng-Fuzhou-101.pdf)

A series for learning regional varieties of Chinese and other languages through Mandarin. The first course introduces urban Fuzhou speech, a variety of Eastern Min. The lessons and interface are in Chinese.

![The opening card shows the word Fuzhou, its pronunciation and tone contours.](docs/preview.png)

## Start with one word

Open card 0001. Listen to the name of the city, 福州. Compare the citation form *houk24 ziu55* with *huk21 ziu55* in connected speech. Slow the recording down, repeat it and try the listening quiz.

- **1,000 cards in 40 groups.** Search by Chinese gloss, Yngping, broad IPA or number. The 55-page handbook follows the same numbering.
- **Ten-week study plan.** Practice tones, review favorites and revisit missed words. An optional sample pack teaches eight more family terms.
- **No sign-in.** The page stores progress in the current browser. Use 词包与进度 to export a backup before switching browsers. Online and offline progress can be separate.

For offline listening, save `index.html` to your device with its original extension, then open it in a browser. The file includes all audio and is about 21 MB.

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
