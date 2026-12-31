# 语言研习 101 · 榕声

**用中文学方言和外语。第一站，福州。** 从「福州」两个字开始，听一听单字连起来，声调和韵母有什么变化。

[在线跟读](https://ryccal.github.io/Language101-CN/)　·　[下载单文件学习页](https://github.com/ryccaL/Language101-CN/raw/refs/heads/main/index.html)　·　[阅读 55 页学习册](Rongsheng-Fuzhou-101.pdf)　·　[English](README.en.md)

![榕声第一张词卡。左边显示福州的榕拼、调形与听音提示，右边是初见与客套词表。](docs/preview.png)

## 先练一分钟

1. 打开第一张卡，听「福州」的原声。对比单字本调 **houk24 ziu55** 和连读 **huk21 ziu55**，再跟着读两遍。
2. 选「遮住答案」，试着听出下一个词。遇到拿不准的读音，点「再练一次」或收藏。
3. 学完一组，点「听音选义」。答错的词可以单独再练。

## 这套课有什么

| 入口 | 练习方法 |
| --- | --- |
| 词卡跟读 | 40 组，每组 25 词。听原声、调语速，对照榕拼数字调和宽式国际音标 |
| 听力测验 | 每轮最多 10 题，听录音选普通话释义 |
| 词库 | 试搜「谢谢」、`hukziu` 或四位卡号，也可以筛出收藏和待复习的词 |
| 入门课 | 看十周计划，了解福州市区话、七个调和连读变化 |
| 词包与进度 | 导出进度，试用 8 张「大家庭的称呼」示范卡，或按模板做自己的词包 |

**离线使用**　把 `index.html` 保存到设备上，用 Chrome 或 Edge 打开。约 21 MB，已包含录音。若浏览器显示源代码，请右键点击上面的下载链接，选「链接另存为」，保留 `.html` 后缀。纸质练习可用 PDF，按相同编号回到网页听音。

**进度保存**　无需注册，学习记录保存在当前浏览器。在线版和离线版可能各自保存进度。换设备、移动文件或清除浏览数据前，请到「词包与进度」导出备份，另存自己导入的扩展词包。

## 从源码构建

下载或克隆仓库，在项目根目录运行下列命令。需要 Python 3.8 或更新版本，只用标准库，构建过程无需联网。

```sh
python tools/build.py
python tools/check.py
```

- [src/](src/) 包含页面模板、样式、插画与交互逻辑。
- [content/course.json](content/course.json) 可按组编辑词卡。[入门课](content/lessons.html) 包含参考资料与编注。
- [content/audio.zip](content/audio.zip) 按上游文件编号保存原声。多个词条可以共用一段录音。
- `python tools/build.py -o build/preview.html` 可以另外输出预览页。

## 帮忙校音

一句话在不同地方、不同年龄的人口中可能有好几种说法。欢迎在 [Issues](https://github.com/ryccaL/Language101-CN/issues) 留下**词卡编号、听到的读法、你熟悉的说法以及大致地区**。无需提供真实姓名、住址或个人联系方式。也可以[提交修改](CONTRIBUTING.md)。

## 致谢与许可

感谢[米时典 SeeDict 社区](https://www.seedict.com)和录音贡献者。词典资料、榕拼与原声取自 Xiaocan Li、Haoyu Lin 的 [FuzhouBench v1.0.1](https://github.com/Nang-muoi-sing/FuzhouBench)。本项目重新选词、分组，整理普通话释义、宽式音标和练习，保留录音原声。语音以福州市区话为主，音标是学习提示，部分连读仍需母语者校对。

| 范围 | 使用条件 |
| --- | --- |
| `src/`、`tools/` 的原创程序和页面资源 | [MIT](LICENSE) |
| 课程内容、改编词库、原声、学习册和含词卡的预览图 | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans)，署名、非商业性使用、相同方式共享 |
| `index.html` | 同时含程序和课程内容。分享整页时须保留课程的署名和许可 |

完整引用、改编说明及录音使用要求见[资料与许可说明](NOTICE.md)。
