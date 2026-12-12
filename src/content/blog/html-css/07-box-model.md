---
title: "盒子模型"
description: "css长度单位 CSS 中设置长度，必须加单位，否则样式无效！ px ：像素。"
pubDate: 2026-10-08
tags: ["前端", "HTML/CSS"]
seriesId: "html-css"
seriesOrder: 7
---

## 一、盒子模型

> **css长度单位**
>
> CSS 中设置长度，必须加单位，否则样式无效！
>
> - `px` ：像素。
>
> - `em` ：相对元素 font-size 的倍数。
>
> - `rem` ：相对根字体大小，html标签就是根。
>
> - `%` ：百分比，相对父元素计算。

### 1.1 CSS元素的显示模式

分为三种：*行内元素*、*块元素*、*行内块元素*

**块元素block**

又称：块级元素

特点：
1. 在页面中独占一行，不会与任何元素共用一行，是从上到下排列的。
2. 默认宽度：撑满父元素。
3. 默认高度：由内容撑开。
4. 可以通过 CSS 设置宽高。

常用块级元素：
- 主体结构标签： `html` `body`
- 排版标签： `h1` ~ `h6`  `hr`  `p`  `pre`  `div`
- 列表标签： `ul`  `ol`  `li`  `dl`  `dt`  `dd`
- 表格相关标签： `table`  `tbody`  `thead`  `tfoot`  `tr` 、`caption`
- 表单 `form` 与 选项 `option`

**行内元素inline**

又称：内联元素

特点:
1. 在页面中不独占一行，一行中不能容纳下的行内元素，会在下一行继续从左到右排列。
2. 默认宽度：由内容撑开。
3. 默认高度：由内容撑开。
4. 无法通过 CSS 设置宽高。

常用行内元素：
- 文本标签：  `br` `em` `strong` `sup` `sub` `del` `ins`
- 超链接 `a` 与 标签 `label`

**行内元素inline-block**

又称：内联块元素

特点：
1. 在页面中不独占一行，一行中不能容纳下的行内元素，会在下一行继续从左到右排列。
2. 默认宽度：由内容撑开。
3. 默认高度：由内容撑开。
4. 可以通过 CSS 设置宽高。

常用行内块元素：
- 图片：  `img`
- 单元格：  `td` `th`
- 表单控件：  `input` `textarea` `select` `button`
- 框架标签：  `iframe`

> **note**
>
> 元素早期只分为：行内元素、块级元素，区分条件也只有一条："是否独占一行"，如果按照这种分类方式，行内块元素应该算作行内元素。

> **Tip**
>
> 可以通过CSS的 `display` 属性修改元素的显示模式。
>
> `display` 属性的可选值如下：
>
> - `none` 元素会被隐藏。
>
> - `block` 元素将作为块级元素显示。
>
> - `inline` 元素将作为内联元素显示。
>
> - `inline-block` 元素将作为行内块元素显示。

### 1.2 盒子模型的基本组成

CSS 会把所有的 HTML 元素都看成一个盒子，所有的样式也都是基于这个盒子。这个盒子从外到里依次是：
1. margin（外边距）： 盒子与外界的距离。外边距 margin 不会影响盒子的大小，但会影响盒子的位置。
2. border（边框）： 盒子的边框。
3. padding（内边距）： 紧贴内容的补白区域。
4. content（内容）：元素中的文本或后代元素都是它的内容。

图示如下：

[![盒子模型（图一）](https://s2.loli.net/2025/04/02/Lk3AW1dT4zw9DsK.png)](https://s2.loli.net/2025/04/02/Lk3AW1dT4zw9DsK.png)

[![盒子模型（图二）](https://s2.loli.net/2025/04/02/5xPipn7IRQ2KM94.png)](https://s2.loli.net/2025/04/02/5xPipn7IRQ2KM94.png)

### 1.3 盒子内容区content

内容区常用属性，这些属性的属性值全是css长度：
- `width` 设置内容区域宽度
- `max-width` 设置内容区域的最大宽度，一般不与width一起使用
- `min-width` 设置内容区域的最小宽度，一般不与width一起使用
- `height` 设置内容区域的高度
- `max-height` 设置内容区域的最大高度，一般不与height一起使用
- `min-height` 设置内容区域的最小高度，一般不与height一起使用

> **默认宽度**
>
> 所谓的默认宽度，就是不设置 width 属性时，元素所呈现出来的宽度
>
> 总宽度 = 父的 content — 自身的左右 margin
>
> 内容区的宽度 = 父的 content — 自身的左右 margin — 自身的左右 border — 自身的左右padding

### 1.4 盒子内边距padding

内边距常用属性，属性值全是css长度单位：
- `padding-top` 上内边距 长度
- `padding-right` 右内边距 长度
- `padding-bottom` 下内边距 长度
- `padding-left` 左内边距 长度
- `padding` 复合属性 长度，可以设置以上属性 1 ~ 4 个值

> **note**
>
> `padding` 复合属性的使用规则：
>
> 1. `padding` 10px; 四个方向内边距都是 10px 。
>
> 2. `padding` 10px 20px; 上 10px ，左右 20px 。（上下、左右）
>
> 3. `padding` 10px 20px 30px; 上 10px ，左右 20px ，下 30px 。（上、左右、下）
>
> 4. `padding` 10px 20px 30px 40px; 上 10px ，右 20px ，下 30px ，左 40px 。（上、右、下、左）
>
> 注意：
>
> 1. padding 的值不能为负数。
>
> 2. 行内元素 的 左右内边距是没问题的，上下内边距不能完美的设置。
>
> 3. 块级元素、行内块元素，四个方向内边距都可以完美设置。

### 1.5 盒子边框border

边框属性共有20个，其中有4个复合属性。

**复合属性**
- `border` 复合属性，用于控制盒子边框
- `border-style` 边框线样式复合属性，用于控制四个方向边框的样式。可选值：none(无边框，默认值)/solid(实线)/dashed(虚线)/dotted(点线)/double(双实线)
- `border-width` 边框线宽度复合属性，用于控制四个方向边框线的宽度，默认是3px
- `border-color` 边框线颜色复合属性，用于控制四个方向边框线的颜色，默认是黑色
- `border-left` 左边框线复合属性，控制左边框
- `border-right` 右边框线复合属性
- `border-top` 上边框复合属性
- `border-bottom` 下边框复合属性

**左边框属性**
- `border-left-style`
- `border-left-width`
- `border-left-color`

**右边框属性**
- `border-right-style`
- `border-right-width`
- `border-right-color`

**上边框属性**
- `border-top-style`
- `border-top-width`
- `border-top-color`

**下边框属性**
- `border-bottom-style`
- `border-bottom-width`
- `border-bottom-color`

### 1.6 盒子外边距margin

外边距相关属性：
- `margin` 复合属性，可以写1-4个值，类似于padding
- `margin-top` 上外边距
- `margin-botton` 下外边距
- `margin-left` 左外边距
- `margin-right` 右外边距

> **note**
>
> 1. 子元素的 margin ，是参考父元素的 content 计算的。（因为是父亲的 content 中承装着子元素）
>
> 2. 上 margin 、左 margin ：影响自己的位置；下 margin 、右 margin ：影响后面兄弟元素的位置。
>
> 3. 块级元素、行内块元素，均可以完美地设置四个方向的 margin ；但行内元素，左右margin 可以完美设置，上下 margin 设置无效。
>
> 4. margin 的值也可以是 auto ，如果给一个块级元素设置左右 margin 都为 auto ，该块级元素会在父元素中水平居中。
>
> 5. margin 的值可以是负值。

> **margin塌陷**
>
> margin 塌陷：第一个子元素的 `margin-top` 会作用在父元素上，最后一个子元素的 `margin-bottom` 会作用在父元素上。margin塌陷会影响排版的效果，因此需要避免塌陷。
>
> 解决 margin 塌陷:
>
> - 方案一： 给父元素设置不为 0 的 padding
>
> - 方案二： 给父元素设置宽度不为 0 的 border
>
> - 方案三： 给父元素设置 css 样式 `overflow:hidden;` （推荐使用）

> **margin合并**
>
> margin 合并：上面兄弟元素的下外边距和下面兄弟元素的上外边距会合并，取一个最大的值，而不是相加。
>
> margin 合并无需解决，布局的时候上下的兄弟元素，只给一个设置上下外边距就可以了。

### 1.7 处理内容溢出

如果盒子的高度小于盒子中内容的高度，那么内容就会从盒子中溢出。内容溢出会影响排版，需要处理。

溢出相关属性：
- overflow 处理溢出内容，可选值如下：
    - hidden ：隐藏，常用值
    - auto ：自动显示滚动条，内容不溢出不显示，常用值
    - visible ：显示，默认值
    - scroll ：显示滚动条，不论内容是否溢出
- overflow-x 实验性属性，不推荐使用。水平方向溢出内容的处理方式 同 overflow
- overflow-y 实验性属性，不推荐使用。垂直方向溢出内容给的处理方式 同 overflow

### 1.8 隐藏元素的两种方式
- 方式一：visibility 属性
    - visibility 属性默认值是 show ，如果设置为 hidden ，元素会隐藏。
    - 元素看不见了，还占有原来的位置（元素的大小依然保持）。
- 方式二： display 属性
    - 设置 `display:none;` 就可以让元素隐藏。
    - 彻底地隐藏，不但看不见，也不占用任何位置，没有大小宽高。

### 1.9 样式的继承和默认样式

**样式的继承**

有些样式会继承，元素如果本身设置了某个样式，就使用本身设置的样式；但如果本身没有设置某个样式，会从父元素开始一级一级继承（优先继承离得近的祖先元素）。

会继承的 css 属性：字体属性、文本属性（除了vertical-align）、文字颜色 等。

不会继承的 css 属性：边框、背景、内边距、外边距、宽高、溢出方式 等。

一个规律：能继承的属性，都是不影响布局的，简单说：都是和盒子模型没关系的。

**默认样式**

元素一般都些默认的样式。

优先级：<mark>元素的默认样式 > 继承的样式</mark>，所以如果要重置元素的默认样式，选择器一定要直接选择器到该元素。

### 1.10 布局技巧
1. 行内元素、行内块元素，可以被父元素当做文本处理。即：可以像处理文本对齐一样，去处理行内、行内块在父元素中的对齐。例如： `text-align` `line-height` `text-indent` 等。
2. 如何让子元素，在父亲中*水平居中*：
    - <mark>若子元素为块元素，给父元素加上： `margin: 0 auto;` （常用于设计版心样式）</mark>
    - 若子元素为行内元素、行内块元素，给父元素加上： `text-align: center;`
3. 如何让子元素，在父亲中*垂直居中*：
    - 若子元素为块元素，给子元素加上： margin-top ，值为：(父元素 content -子元素盒子总高) / 2。
    - 若子元素为行内元素、行内块元素：让父元素的 <mark>height 属性值和line-height属性值相等</mark> ，每个子元素都加上： `vertical-align: middle;`
    - 若想绝对垂直居中，父元素 font-size 设置为 0

### 1.11 处理元素间的空白

行内元素、行内块元素，彼此之间的换行会被浏览器解析为一个空白字符。元素间的空白会影响排版，需要解决。

解决方案：
1. 方案一： 去掉换行和空格，这种方法降低了程序的易读性，不推荐使用
2. 方案二： 给父元素设置 `font-size: 0;` 再给需要显示文字的元素，单独设置字体大小（推荐）。

### 1.12 处理行内块间的幽灵空白

行内块元素与文本的基线对齐，而文本的基线与文本最底端之间是有一定距离的，这段距离就会产生额外的空白。

解决方案：
1. 方案一： 给行内块设置 vertical ，值不为 baseline 即可，设置为 middel 、 bottom 、top 均可。推荐使用
2. 方案二： 若父元素中只有一张图片，设置图片为 `display: block;` 将图片行内块转换为块元素。
3. 方案三： 给父元素设置 `font-size: 0;` 如果该行内块内部还有文本，则需单独设置 font-size
