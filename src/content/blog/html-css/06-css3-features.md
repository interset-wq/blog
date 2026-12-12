---
title: "CSS3 新特性：从背景到动画"
description: "CSS3 私有前缀 如下代码中的 -webkit- 就是私有前缀"
pubDate: 2026-10-08
tags: ["前端", "HTML/CSS"]
seriesId: "html-css"
seriesOrder: 6
---

## 二、CSS3

> **CSS3 私有前缀**
>
> 如下代码中的 -webkit- 就是私有前缀
>
> ```
> div {
>     width:400px;
>     height:400px;
>     -webkit-border-radius: 20px;
> }
> ```
>
> W3C 标准所提出的某个 CSS 特性，在被浏览器正式支持之前，浏览器厂商会根据浏览器的内核，使用私有前缀来测试该 CSS 特性，在浏览器正式支持该 CSS 特性后，就不需要私有前缀了。带私有前缀的属性相当于是实验性属性。
>
> 查询 CSS3 兼容性的网站：[https://caniuse.com/](https://caniuse.com/)
>
> 常见浏览器私有前缀
>
> - Chrome、Safari、Edge 浏览器： -webkit
>
> - Firefox 浏览器： -moz

> **CSS3 新增长度单位**
>
> - `rem` 根元素字体大小的倍数，只与根元素字体大小有关。
>
> - `vw` 视口宽度的百分之多少 10vw 就是视口宽度的 10% 。
>
> - `vh` 视口高度的百分之多少 10vh 就是视口高度的 10% 。
>
> - `vmax` 视口宽高中大的那个的百分之多少。
>
> - `vmin` 视口宽高中小的那个的百分之多少。

### 2.3 新增盒模型相关属性

**box-sizing 怪异盒模型**

使用 box-sizing 属性可以设置盒模型的两种类型。可选值如下：
- content-box  width 和 height 设置的是盒子内容区的大小。（默认值）
- border-box   width 和 height 设置的是盒子总大小。（怪异盒模型）

**resize 调整盒子大小**

使用 resize 属性可以控制是否允许用户调节元素尺寸。可选值如下：
- none 不允许用户调整元素大小。 (默认)
- both 用户可以调节元素的宽度和高度。
- horizontal 用户可以调节元素的宽度 。
- vertical 用户可以调节元素的高度。

**box-shadow 盒子阴影**

使用 box-shadow 属性为盒子添加阴影。

语法 `box-shadow: h-shadow v-shadow blur spread color inset;`

各个值的含义：
- h-shadow 水平阴影的位置，必须填写，可以为负值
- v-shadow 垂直阴影的位置，必须填写，可以为负值
- blur 可选，模糊距离
- spread 可选，阴影的外延值
- color 可选，阴影的颜色
- inset 可选，将外部阴影改为内部阴影

默认值： box-shadow:none 表示没有阴影

**opacity 不透明度**

opacity 属性能为整个元素添加透明效果， 值是 0 到 1 之间的小数， 0 是完全透明， 1 表示完全不透明。

opacity 与 rgba 的区别:
- opacity 是一个属性，设置的是整个元素（包括元素里的内容）的不透明度。
- rgba 是颜色的设置方式，用于设置颜色，它的透明度，仅仅是调整颜色的透明度。

### 2.4 CSS3 新增背景属性

5.1. background-origin

作用：设置背景图的原点。

语法
1. padding-box ：从 padding 区域开始显示背景图像。—— 默认值
2. border-box ： 从 border 区域开始显示背景图像。
3. content-box ： 从 content 区域开始显示背景图像。

5.2. background-clip

作用：设置背景图的向外裁剪的区域。

语法
4. border-box ： 从 border 区域开始向外裁剪背景。 —— 默认值
5. padding-box ： 从 padding 区域开始向外裁剪背景。
6. content-box ： 从 content 区域开始向外裁剪背景。
7. text ：背景图只呈现在文字上。注意：若值为 text ，那么 backgroun-clip 要加上 -webkit- 前缀。

### 2.5 CSS3 新增边框属性

### 2.6 CSS3 新增文本属性

### 2.7 CSS3 新增渐变

### 2.8 CSS3 新增2D和3D变换

### 2.9 CSS3 新增过渡

### 2.10 CSS3 新增动画

### 2.11 CSS3 新增多列布局
