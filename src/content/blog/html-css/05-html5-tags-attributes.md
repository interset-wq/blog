---
title: "HTML5 新增标签与全局属性"
description: "whatwg和W3C官方文档"
pubDate: 2026-10-08
tags: ["前端", "HTML/CSS"]
seriesId: "html-css"
seriesOrder: 5
---

## 一、HTML5

[whatwg和W3C官方文档](https://html.spec.whatwg.org/multipage/index.html)

[MDN权威文档](https://developer.mozilla.org/zh-CN/docs/Web/HTML)

### 1.1 HTML5简介

HTML5 在狭义上是指新一代的 HTML 标准，在广义上是指：整个前端。HTML5支持： Chrome 、 Safari 、 Opera 、 Firefox 等主流浏览器。IE 浏览器必须是 9 及以上版本才支持 HTML5 ，且 IE9 仅支持部分 HTML5 新特性。

HTML5的优势：
1. 针对 JavaScript ，新增了很多可操作的接口。
2. 新增了一些语义化标签、全局属性。
3. 新增了多媒体标签，可以很好的替代 flash 。
4. 更加侧重语义化，对于 SEO 更友好。
5. 可移植性好，可以大量应用在移动设备上。

### 1.2 新增布局标签

以下标签全是双标签：
- `header` 整个页面，或部分区域的头部
- `footer` 整个页面，或部分区域的底部
- `nav` 导航
- `article` 文章、帖子、杂志、新闻、博客、评论等。
- `section` 页面中的某段文字，或文章中的某段文字（里面文字通常里面会包含标题）。
- `aside` 侧边栏

> **不建议使用的新增布局标签**
>
> - main 文档的主要内容 ( WHATWG 没有语义， IE 不支持)，几乎不用。
>
> - hgroup 包裹连续的标题，如文章主标题、副标题的组合 （ W3C 将其删除）

> **article 和 section的区别与联系**
>
> 1. `artical` 里面可以有多个 `section`
>
> 2. `section` 强调的是分段或分块，如果你想将一块内容分成几段的时候，可使用 `section` 元素。
>
> 3. `article` 比 `section` 更强调独立性，一块内容如果比较独立、比较完整，应该使用 `article` 元素。

### 1.3 新增状态标签

**meter 标签**

语义：定义已知范围内的标量测量。也被称为 gauge （尺度），双标签，显示效果类似于手机的电量条。常用属性如下：
- high 数值 规定高值
- low 数值 规定低值
- max 数值 规定最大值
- min 数值 规定最小值
- optimum 数值 规定最优值
- value 数值 规定当前值

**进度条progress标签**

语义：显示某个任务完成的进度的指示器，一般用于表示进度条，双标签，例如：工作完成进度等。常用属性如下：
- max 数值 规定目标值。
- value 数值 规定当前值。

### 1.4 新增列表标签

以下标签都是双标签：
- datalist 用于搜索框的关键字提示
- details 用于展示问题和答案，或对专有名词进行解释
- summary 写在 details 的里面，用于指定问题或专有名词

### 1.5 新增文本标签

**文字注音**
- ruby 包裹需要注音的文字 双
- rt 写注音， rt 标签写在 ruby 的里面 双

**文本标记mark标签**

mark 标记 双

注意： W3C 建议 mark 用于标记搜索结果中的关键字。

### 1.6 新增多媒体标签

**视频标签video**

video 标签用来定义视频，它是双标签。常用属性如下：
- src 视频地址
- width 设置视频播放器的宽度
- height 设置视频播放器的高度
- controls 无属性值 向用户显示视频控件（比如播放/暂停按钮）
- muted 无属性值 视频静音
- autoplay 无属性值 视频自动播放
- loop 无属性值 循环播放
- poster 属性值是URL地址 视频封面
- preload 视频预加载，如果使用 autoplay ，则忽略该属性。可选值如下：
    - none : 不预加载视频。
    - metadata : 仅预先获取视频的元数据（例如长度）。
    - auto : 可以下载整个视频文件，即使用户不希望使用它。

**音频标签audio**

audio 标签用来定义音频，它是双标签。
- src URL地址 音频地址
- controls 无属性值 向用户显示音频控件（比如播放/暂停按钮）
- autoplay 无属性值 音频自动播放
- muted 无属性值 音频静音
- loop 无属性值 循环播放
- preload 音频预加载，如果使用 autoplay ，则忽略该属性。可选值如下：
    - none : 不预加载视频。
    - metadata : 仅预先获取视频的元数据（例如长度）。
    - auto : 可以下载整个视频文件，即使用户不希望使用它。

### 1.7 新增全局属性
- contenteditable 表示元素是否可被用户编辑，可选值如下：
    - true ：可编辑
    - false ：不可编辑
- draggable 表示元素可以被拖动，可选值如下：
    - true ：可拖动
    - false ：不可拖动
- hidden 隐藏元素
- spellcheck 规定是否对元素进行拼写和语法检查，可选值如下：
    - true ：检查
    - false ：不检查
- contextmenu 规定元素的上下文菜单，在用户鼠标右键点击元素时显示。
- data-* 用于存储页面的私有定制数据。

### 1.8 兼容性处理

-

添加元信息，让浏览器处于最有的渲染模式

```
<!--设置IE总是使用最新的文档模式进行渲染-->
<meta http-equiv="X-UA-Compatible" content="IE=Edge">
<!--优先使用 webkit ( Chromium ) 内核进行渲染, 针对360等壳浏览器-->
<meta name="renderer" content="webkit">
```

-

使用 html5shiv.js 让低版本浏览器认识 H5 的语义化标签，主要针对IE浏览器

```
<!--[if lt ie 9]>
<script src="../sources/js/html5shiv.js"></script>
<![endif]-->
```

???+ note
- lt 小于
- lte 小于等于
- gt 大于
- gte 大于等于
- ! 逻辑非
