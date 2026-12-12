---
title: "HTML4 常用语法（下）：表格、表单与元信息"
description: "html表格基本结构如图"
pubDate: 2026-10-08
tags: ["前端", "HTML/CSS"]
seriesId: "html-css"
seriesOrder: 2
---

### 1.7 表格

html表格基本结构如图:

[![html.png](https://s2.loli.net/2025/03/25/OuMVU9c7gw2b84H.png)](https://s2.loli.net/2025/03/25/OuMVU9c7gw2b84H.png)

使用标签 `table` 表示html中的表格，`caption` 标签表示表格标题，`thead` 标签表示表格头部标题（相当于Excel中的标题行），`tbody` 表示表格主体内容，`tfoot` 标签表示表格脚注，`tr` 表示表格的每一行，`th` 和 `td` 表示表格的每个单元格，`th` 只能用在 `thead` 表格头部标题中。这些标签都是双标签。

```
<table>
    <!-- 表格标题 -->
    <caption>学生信息</caption>
    <!-- 表格标题行 -->
    <thead>
        <th>姓名</th>
        <th>性别</th>
        <th>年级</th>
        <th>班级</th>
    </thead>
    <!-- 表格主体 -->
    <tbody>
        <tr>
            <td>张三</td>
            <td>男</td>
            <td>一年级</td>
            <td>三班</td>
        </tr>
        <tr>
            <td>李四</td>
            <td>男</td>
            <td>二年级</td>
            <td>五班</td>
        </tr>
        <tr>
            <td>王五</td>
            <td>女</td>
            <td>一年级</td>
            <td>一班</td>
        </tr>
        <tr>
            <td>赵六</td>
            <td>男</td>
            <td>三年级</td>
            <td>二班</td>
        </tr>
    </tbody>
    <!-- 表格脚注 -->
    <tfoot>
        <tr>
            <td></td>
            <td></td>
            <td></td>
            <td>共计4人</td>
        </tr>
    </tfoot>
</table>
```

常用属性：
- 表格标签 `table`
    - width ：设置表格宽度。
    - height ：设置表格最小高度，表格最终高度可能比设置的值大。
    - border ：设置表格边框宽度。
    - cellspacing ： 设置单元格之间的间距。
- 表格头部标题 `thead`，表格主体 `tbody`，表格脚注 `tfoot`，表格行 `tr`
    - height ：设置表格头部高度。
    - align ： 设置单元格的水平对齐方式，可选值如下：
        - left ：左对齐
        - center ：中间对齐
        - right ：右对齐
    - valign ：设置单元格的垂直对齐方式，可选值如下：
        - top ：顶部对齐
        - middle ：中间对齐
        - bottom ：底部对齐
- 表头单元格 `th`，其他单元格 `td`
    - width ：设置单元格的宽度，同列所有单元格全都受影响。
    - heigth ：设置单元格的高度，同行所有单元格全都受影响。
    - align ：设置单元格的水平对齐方式。
    - valign ：设置单元格的垂直对齐方式。
    - rowspan ：指定要跨的行数。
    - colspan ：指定要跨的列数。

> **note**
>
> 1. table 元素的 border 属性可以控制表格外边框，但 border 值的大小，并不控制单元格边框的宽度，
>
> 2. 默认情况下，每列的宽度，得看这一列单元格最长的那个文字。
>
> 3. 给某个 th 或 td 设置了宽度之后，他们所在的那一列的宽度就确定了。
>
> 4. 给某个 th 或 td 设置了高度之后，他们所在的那一行的高度就确定了。

编写比较复杂的表格时，先写出表格的基本框架：

```
<table border="1" cellspacing="0">
    <!-- 表格标题 -->
    <caption>课程表</caption>
    <!-- 标题行：第一行 -->
    <thead>
        <th>1-1</th>
        <th>1-2</th>
        <th>1-3</th>
        <th>1-4</th>
        <th>1-5</th>
        <th>1-6</th>
    </thead>
    <tbody>
        <!-- 第二行 -->
        <tr>
            <td>2-1</td>
            <td>2-2</td>
            <td>2-3</td>
            <td>2-4</td>
            <td>2-5</td>
            <td>2-6</td>
        </tr>
        <!-- 第三行 -->
        <tr>
            <td>3-1</td>
            <td>3-2</td>
            <td>3-3</td>
            <td>3-4</td>
            <td>3-5</td>
            <td>3-6</td>
        </tr>
        <!-- 第四行 -->
        <tr>
            <td>4-1</td>
            <td>4-2</td>
            <td>4-3</td>
            <td>4-4</td>
            <td>4-5</td>
            <td>4-6</td>
        </tr>
        <!-- 第五行 -->
        <tr>
            <td>5-1</td>
            <td>5-2</td>
            <td>5-3</td>
            <td>5-4</td>
            <td>5-5</td>
            <td>5-6</td>
        </tr>
        <!-- 第六行 -->
        <tr>
            <td>6-1</td>
            <td>6-2</td>
            <td>6-3</td>
            <td>6-4</td>
            <td>6-5</td>
            <td>6-6</td>
        </tr>
        <!-- 第七行 -->
        <tr>
            <td>7-1</td>
            <td>7-2</td>
            <td>7-3</td>
            <td>7-4</td>
            <td>7-5</td>
            <td>7-6</td>
        </tr>
    </tbody>
</table>
```

然后在这个基础上修改：

```
<table border="1" cellspacing="0">
    <!-- 表格标题 -->
    <caption>课程表</caption>
    <!-- 标题行：第一行 -->
    <thead>
        <th>时间</th>
        <th>周一</th>
        <th>周二</th>
        <th>周三</th>
        <th>周四</th>
        <th>周五</th>
    </thead>
    <tbody align="center">
        <!-- 第二行 -->
        <tr>
            <td rowspan="2">上午</td>
            <td>材料力学</td>
            <td>大学英语</td>
            <td>马克思主义</td>
            <td>大学英语</td>
            <td>工程地质</td>
        </tr>
        <!-- 第三行 -->
        <tr>
            <td>大学体育</td>
            <td>工程测量</td>
            <td>工程地质</td>
            <td>习近平新时代社会主义</td>
            <td>工程测量</td>
        </tr>
        <!-- 第四行 -->
        <tr>
            <td>中午</td>
            <td colspan="5">午休</td>
        </tr>
        <!-- 第五行 -->
        <tr>
            <td rowspan="2">下午</td>
            <td rowspan="3">无课</td>
            <td>概率论</td>
            <td>物理实验</td>
            <td>概率论</td>
            <td>马克思主义</td>
        </tr>
        <!-- 第六行 -->
        <tr>
            <td>无课</td>
            <td>材料力学</td>
            <td>无课</td>
            <td rowspan="2">无课</td>
        </tr>
        <!-- 第七行 -->
        <tr>
            <td>晚上</td>
            <td>习近平新时代社会主义</td>
            <td colspan="2">晚自习</td>
        </tr>
    </tbody>
</table>
```

### 1.8 其他常用标签

换行标签 `br`，单标签

分割线标签 `hr`，单标签

按原文显示 `pre`，双标签，一般用于在页面中嵌入大段代码

> **Note**
>
> 1. 不要用 `br` 来增加文本之间的行间隔，应使用 `p` 元素，或 CSS的 margin 属性。
>
> 2. `hr` 的语义是分隔，如果不想要语义，只是想画一条水平线，那么应当使用 CSS 完成。

### 1.9 表单

使用 `form` 标签表示表单，使用 `input` 表示表单中的输入框，使用 `button` 标签表示表单中的按钮
- 表单标签 `form`
    - `action` 用于指定表单的提交地址（网址）
    - `target` 表单提交时，如何打开页面。常用值：
        - `_self` 本窗口打开
        - `_blank` 新窗口打开
    - `method` 用于控制表单的提交方式
    - `novalidate` HTML5新增属性，如果给 form 标签设置了该属性，表单提交的时候不再进行验证。
- 输入框标签 `input`
    - `type` 输入框的类型，不同类型的输入框有不同的标签属性
    - `name` 指定提交数据的名字（网址 `?` 之后的参数的参数名）
- 按钮标签 `button`

> **HTML5新增的input标签的type属性值**
>
> - `email` 邮箱类型的输入框，表单提交时会验证格式，输入为空则不验证格式。
>
> - `url` url 类型的输入框，表单提交时会验证格式，输入为空则不验证格式。
>
> - `number` 数字类型的输入框，表单提交时会验证格式，输入为空则不验证格式。
>
> - `search` 搜索类型的输入框，表单提交时不会验证格式。
>
> - `tel` 电话类型的输入框，表单提交时不会验证格式，在移动端使用时，会唤起数字键盘。
>
> - `range` 范围选择框，默认值为 50 ，表单提交时不会验证格式。
>
> - `color` 颜色选择框，默认值为黑色，表单提交时不会验证格式。
>
> - `date` 日期选择框，默认值为空，表单提交时不会验证格式。
>
> - `month` 月份选择框，默认值为空，表单提交时不会验证格式。
>
> - `week` 周选择框，默认值为空，表单提交时不会验证格式。
>
> - `time` 时间选择框，默认值为空，表单提交时不会验证格式。
>
> - `datetime-local` 日期+时间选择框，默认值为空，表单提交时不会验证格式。

> **HTML5新增的表单控件属性**
>
> - `placeholder` 提示文字（占位符），适用于文字输入类的表单控件。
>
> - `required` 表示该输入项必填， 适用于除按钮外其他表单控件。
>
> - `autofocus` 自动获取焦点，适用于所有表单控件。
>
> - `autocomplete` 自动完成，可以设置为 on 或 off ，适用于文字输入类的表单控件。注意：密码输入框、多行输入框不可用。
>
> - `pattern` 填写正则表达式，适用于文本输入类表单控件。注意：多行输入不可用，且空的输入框不会验证，往往与 required 配合。

表单中常用的文本控件：

**文本输入框**

`<input type="text">`

常用属性如下：
- `name` 数据名称，URL的 `?` 之后的参数的参数名
- `value` 输入框默认输入内容
- `maxlength` 输入框最大可输入长度

```
<form action="https://www.baidu.com/s" target="_blank" method="get">
    <input type="text" name="wd" placeholder="输入你想搜索的内容">
    <button>去百度搜索</button>
</form>
<form action="https://www.sogou.com/web" target="_blank" method="get">
    <input type="text" name="query" value="学习">
    <button>去搜狗搜索</button>
</form>
```

**密码输入框**

`<input type="password">`

和文本输入框类似，只是隐藏了输入框中输入的内容

```
<form action="https://www.sogou.com/web" target="_blank" method="get">
    <input type="password" name="query" placeholder="请输入密码">
    <button>提交</button>
</form>
```

**单选框**

往往多个一起使用

`<input type="radio">`

常用属性：
- `name` URL的 `?` 之后的参数的参数名，要实现单选按钮的效果，这一组单选按钮的 `name` 属性值必须相同
- `value` 提交时实际提交的值
- `checked` 让此选项默认选中，此属性不需要属性值

```
<form action="https://www.jd.com/" target="_blank" method="get">
    <input type="radio" name="gender" value="male" checked>男
    <input type="radio" name="gender" value="female">女
    <br>
    <button>提交</button>
</form>
```

**复选框**

`<input type="checkbox">`

类似于单选框，但是可以多选，多个一起使用也可以设置相同的 `name` 属性

常用属性：
- `name` URL的 `?` 之后的参数的参数名
- `value` 提交时实际提交的值
- `checked` 让此选项默认选中，此属性不需要属性值

```
<form action="https://www.jd.com/" target="_blank" method="get">
    <input type="checkbox" name="hobby" value="chess" checked>下棋
    <input type="checkbox" name="hobby" value="sports">运动
    <br>
    <button>提交</button>
</form>
```

**隐藏域**

`<input type="hidden">`

提交表单时在URL的 `?` 之后添加一些参数

常用属性：
- `name` 属性：指定数据的名称。
- `value` 属性：指定的是真正提交的数据。

**提交按钮**

```
<!-- 方法一：使用input标签 -->
<input type="submit">
<!-- 方法二：使用button标签 -->
<button>提交</button>
```

```
<form action="https://www.sogou.com/web" target="_blank" method="get">
    <input type="text" name="query">
    <!-- <button>去搜狗搜索</button> -->
    <input type="submit" value="点我提交表单">
</form>
```

> **warning**
>
> 1. button 标签 type 属性的默认值是 submit 。
>
> 2. button 不要指定 name 属性
>
> 3. input 标签编写的按钮，使用 value 属性指定按钮文字。默认是 “提交”

**重置按钮**

```
<!-- 方法一：使用input标签 -->
<input type="reset">
<!-- 方法二：使用button标签 -->
<button type="reset">重置</button>
```

```
<form action="https://www.sogou.com/web" target="_blank" method="get">
    <input type="text" name="query">
    <input type="reset">
    <!-- <button type="reset">重置</button> -->
</form>
```

> **warning**
>
> 1. button 不要指定 name 属性
>
> 2. input 标签编写的按钮，使用 value 属性指定按钮文字。

**普通按钮**

```
<input type="button" value="普通按钮">
<button type="button">普通按钮</button>
```

**文本域**

使用 `textarea` 标签表示文本域，和普通的文本框类似

常用属性：
- rows 属性：指定默认显示的行数，会影响文本域的高度。
- cols 属性：指定默认显示的列数，会影响文本域的宽度。
- 不能编写 type 属性，其他属性，与普通文本输入框一致。

```
<form action="https://www.jd.com/" target="_blank" method="get">
    <textarea name="msg" rows="3" cols="30" placeholder="我是文本域"></textarea>
    <button>提交</button>
</form>
```

**下拉框**

使用 `select` 标签表示下拉框，`option` 标签表示下拉框中的选项。二者都是双标签

常用属性：
- `select` 标签的 `name` 属性：指定数据的名称，URL的 `?` 之后的参数的参数名
- option 标签设置 value 属性， 如果没有 value 属性，提交的数据是 option 中间的文字；如果设置了 value 属性，提交的数据就是 value 的值（建议设置 value 属性）
- option 标签设置了 selected 属性，表示默认选中。

```
<form action="https://www.jd.com/" target="_blank" method="get">
    <select name="lang">
        <option value="py">Python</option>
        <option value="md">Markdown</option>
        <option value="h5">HTML5</option>
    </select>
    <button>提交</button>
</form>
```

> **tip**
>
> input 、 textarea 、 button 、 select 、 option 都可以设置 disabled 属性，来禁用某个表单控件（控件变成灰色）

> **note**
>
> 可以使用 `label` 标签将文字与表单控件绑定在一起。
>
> 两种与 label 关联方式如下：
>
> 1. 让 label 标签的 `for` 属性的值等于表单控件的 `id` 。
>
> 2. 把表单控件套在 `label` 标签的里面。
>
> > **example**
> >
> > ```
> > <!-- 方法一 -->
> > <form action="https://www.jd.com/" target="_blank" method="get">
> >     <label for="my-name">姓名：</label>
> >     <input type="text" name="name" id="my-name">
> >     <button>提交</button>
> > </form>
> >
> > <!-- 方法二 -->
> > <form action="https://www.jd.com/" target="_blank" method="get">
> >     <label>姓名：
> >         <input type="text" name="name">
> >     </label>
> >     <button>提交</button>
> > </form>
> > ```

> **note**
>
> 可以使用 `fieldset` 标签和 `legend` 为表单中的控件分组，类似于tkinter中的Labelframe控件。`fieldset` 用来分组，`legend` 用来设置分组标题。
>
> > **example**
> >
> > ```
> > <form action="https://www.jd.com/" target="_blank" method="get">
> >     <fieldset>
> >         <legend>主要信息</legend>
> >         姓名：
> >         <input type="text" name="name">
> >         <br>
> >         性别：
> >         <input type="radio" name="gender" value="male">男
> >         <input type="radio" name="gender" value="female">女
> >         <br>
> >     </fieldset>
> >     <fieldset>
> >         <legend>联系方式</legend>
> >         电话：
> >         <input type="text" name="phone">
> >         <br>
> >         微信：
> >         <input type="text" name="wechat">
> >         <br>
> >         邮箱：
> >         <input type="text" name="email">
> >     </fieldset>
> >     <button>提交</button>
> > </form>
> > ```

### 1.10 框架

框架标签 `iframe`，双标签，用于在网页中嵌入其他文件，常用属性如下：
- name ：框架名字，可以与 target 属性配合。
- src 地址，可以用来嵌入视频、音频、图片等，如果嵌入的文件浏览器能打开则会显示，不能打开的会弹出下载框。可以用于嵌入其他网页，有些网页可能会拒绝，可以用于嵌入广告
- width ： 框架的宽。
- height ： 框架的高度。
- frameborder ：是否显示边框，值：0或者1

> **note**
>
> 常用于：
>
> 1. 在网页中嵌入广告。
>
> 2. 与超链接 `a` 或表单 `form` 的 target 配合，展示不同的内容。
>
> > **example**
> >
> > ```
> > <a href="http://127.0.0.1:8000/markdown/" target="md">点我查阅md语法</a>
> > <br>
> > <iframe name="md" frameborder="0"></iframe>
> > ```

### 1.11 HTML实体

类似于转义字符。字符实体由三部分组成：一个 `&` 和 一个实体名称（或者一个 `#` 和 一个实体编号），最后加上一个分号 `;`

| 显示效果 | 描述 | 实体名称 | 实体编号 |
| --- | --- | --- | --- |
|  | 空格 | & nbsp; | & #160; |
| < | 小于号 | & lt; | & #60; |
| > | 大于号 | & gt; | & #62; |
| & | 和号 | & amp; | & #38; |
| " | 引号 | & quot; | & #34; |
| ´ | 反引号 | & acute; | & #180; |
| ￠ | 分（cent） | & cent; | & #162; |
| £ | 镑（pound） | & pound; | & #163; |
| ¥ | 元（yen） | & yen; | & #165; |
| € | 欧元（euro） | & euro; | & #8364; |
| © | 版权（copyright） | & copy; | & #169; |
| ® | 注册商标 | & reg; | & #174; |
| ™ | 商标 | & trade; | & #8482; |
| × | 乘号 | & times | & #215; |
| ÷ | 除号 | & divide; | & #247; |

### 1.12 HTML全局属性

所有HTML标签共有的属性。

常用全局属性：
- `id` 给标签指定唯一标识，注意： id 是不能重复的。作用：可以让 label 标签与表单控件相关联；也可以与 CSS 、 JavaScript 配合使用
- `class` 给标签指定类名，随后通过 CSS 就可以给标签设置样式。
- `style` 给标签设置 CSS 样式。
- `dir` 内容的方向，值: ltr (从左到右)、 rtl(从右到左)
- `title` 给标签设置一个文字提示，一般超链接和图片用得比较多。
- `lang` 给标签指定语言

### 1.13 meta元信息

常用元信息：
1. 配置字符编码

```
<meta charset="utf-8">
```
1. 针对 IE 浏览器的兼容性配置。

```
<meta http-equiv="X-UA-Compatible" content="IE=edge">
```
1. 针对移动端的配置

```
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```
1. 配置网页关键字

```
<meta name="keywords" content="8-12个以英文逗号隔开的单词/词语">
```
1. 配置网页描述信息

```
<meta name="description" content="80字以内的一段话，与网站内容相关">
```
1. 针对搜索引擎爬虫配置：

```
<meta name="robots" content="此处可选值见下表">
```

| 值 | 描述 |
| --- | --- |
| index | 允许搜索爬虫索引此页面 |
| noindex | 要求搜索爬虫不索引此页面 |
| follow | 允许搜索爬虫跟随此页面上的链接 |
| nofollow | 要求搜索爬虫不跟随此页面上的链接 |
| all | 与 index, follow 等价 |
| none | 与 noindex, nofollow 等价 |
| noarchive | 要求搜索引擎不缓存页面内容 |
| nocache | noarchive 的替代名称 |
1. 配置网页作者：

```
<meta name="author" content="tony">
```
1. 配置网页生成工具

```
<meta name="generator" content="Visual Studio Code">
```
1. 配置定义网页版权信息：

```
<meta name="copyright" content="2023-2027©版权所有">
```
1. 配置网页自动刷新

```
<meta http-equiv="refresh" content="10;url=http://www.baidu.com">
```
