---
title: "Revit 天正插件TR"
description: "Revit 天正插件 TR 的安装与常用功能记录。"
pubDate: 2025-07-31
tags: ["土木", "BIM"]
---

✏️ `本文创建于2025-6-24`

## 天正建筑 选项卡

这个选项卡下的功能可以替代revit用于基本建筑建模的所有功能，是天正插件的核心内容。

### 标高

`天正建筑` 选项卡 - `楼层标高`

[![height.webp](https://s2.loli.net/2025/06/24/b5yqC4Z1LgSPNvf.webp)](https://s2.loli.net/2025/06/24/b5yqC4Z1LgSPNvf.webp)

### 轴网

`天正建筑` 选项卡 - `绘制轴网`

> **inline end "绘制轴网"**
>
> [![3.webp](https://s2.loli.net/2025/06/24/gebMASFTL8x3BcQ.webp)](https://s2.loli.net/2025/06/24/gebMASFTL8x3BcQ.webp)

绘制轴网时不需要设置 `轴网标注` ，绘制轴网时如果连续出现多个间距相同的可以使用 `n*l`的方式同时绘制多条轴线，n是等距数量，l是轴网间距，二者顺序不能弄反了，不同间距使用空格进行分隔

> **inline end "轴网标注"**
>
> [![4.webp](https://s2.loli.net/2025/06/24/AdHr1pfs5yiojXh.webp)](https://s2.loli.net/2025/06/24/AdHr1pfs5yiojXh.webp)

`轴网标注` 如果绘制轴网时没有自动生成轴网编号，可以使用revit内置的编辑类型添加轴网编号，再使用天正插件的轴网尺寸，轴号重排功能进行尺寸标注，以及设置正确的轴号

这些功能全都只要点击最左和最右侧的轴线（最下或最上方的轴线）即可设置成功

> **warning**
>
> 轴网尺寸的顺序是从下往上，从左到右

### 绘制墙体

> **inline end "绘制墙体"**
>
> [![2.webp](https://s2.loli.net/2025/06/29/qCu1UvEchFVLHkJ.webp)](https://s2.loli.net/2025/06/29/qCu1UvEchFVLHkJ.webp)

绘制墙体功能中有很多常用的墙的样式，并且可以快捷设置墙体的材料和尺寸，比revit原生的墙体功能更易于使用。

### 墙体编辑
- `墙体拆分` 将有多个层次的墙体按照层次拆分为多面墙体
- `墙体合并` 是`墙体拆分`的逆向操作
- `添加墙柱饰面` 快速为墙体添加装饰面，使用时使用 `点选` 或 `框选` 方式选择要添加装饰面的对象

### 墙体工具

> **inline end "墙体工具"**
>
> [![6.webp](https://s2.loli.net/2025/06/29/4GpkuKZjJeoFLdw.webp)](https://s2.loli.net/2025/06/29/4GpkuKZjJeoFLdw.webp)
- `墙倒角` 将通过直角连接的墙，改为通过圆弧连接，类似于AutoCAD中的倒角
- `墙体关系` 由于revit默认只要墙有连接部分，就会自动变成一面墙，这就造成了移动墙或删除墙的不便，通过墙体关系，点选中的墙会取消与其连接的墙的连接关系
- `单墙切墙` 分别点击相交的两面墙，墙会沿着两面墙的交点切开
- `柱切墙` 通过框选或点选某个柱，点击选项卡下面的 `完成` 可以将一个墙体以柱为断点切开成两端

### 柱

> **inline end "柱"**
>
> [![5.webp](https://s2.loli.net/2025/06/29/CvpYNyTRur1GFg9.webp)](https://s2.loli.net/2025/06/29/CvpYNyTRur1GFg9.webp)

除了点选方式之外，其他方式都是在轴线和轴线的交点处插入柱子，默认通过柱的中心点插入柱。

快速放置柱，可以沿着某条轴线放置大量的柱，也可以框选一片区域，在被框选区域轴线的交点放置柱

角柱：在墙面的转角处框选到这个转角，可以放置角柱

### 门/窗

> **inline end "门"**
>
> [![7.webp](https://s2.loli.net/2025/06/29/4poR7HxnfezrwLb.webp)](https://s2.loli.net/2025/06/29/4poR7HxnfezrwLb.webp)

点击门的图片可以选取门的样式。根据需要可以自行设置门的编号

门和窗的操作完全相同

---

### 门窗工具

> **门窗表**
>
> [![8.webp](https://s2.loli.net/2025/06/29/NYy5U23m9goSZhI.webp)](https://s2.loli.net/2025/06/29/NYy5U23m9goSZhI.webp)
- `门窗工具` - `门窗编号` 设置后框选，被框选到的门窗编号会全部修改为设置的门窗编号
- `门窗工具` - `门窗表` 可以快速生成 `门窗表`，大多数情况使用默认设置即可
- `门窗工具` - `门窗表刷新` 如果已经生成了门窗表之后有对模型中的门窗进行的修改，直接点击`门窗表刷新`就可以生成新的门窗表

### 楼梯

> **inline end "双跑楼梯"**
>
> [![9.webp](https://s2.loli.net/2025/06/30/6sUfq9u2rV8DhaA.webp)](https://s2.loli.net/2025/06/30/6sUfq9u2rV8DhaA.webp)

选择想要放置的楼梯类型之后，将 `楼梯高度` 改为 `当前层高`，点击 `梯间宽` 到楼层平面去分别点选楼梯间两面互相平行的墙，根据实际需要选择 `插入点`

### 电梯

> **电梯**
>
> [![10.webp](https://s2.loli.net/2025/06/30/TAF2D8bX7JRWQhq.webp)](https://s2.loli.net/2025/06/30/TAF2D8bX7JRWQhq.webp)

只有在四面都是墙的房间中才可以放置电梯，这个房间不能有门和窗，必须四面是墙。第一次点选这个四面是墙的房间的一面墙作为电梯门的放置位置，第二次点选房间中的任意一点，这样电梯就会放置在这个房间中。即电梯必须要独占一个房间的所有空间。

### 栏杆扶手

与revit原生操作类似。

### 阳台/绘制台阶/绘制散水

> **阳台**
>
> [![11.webp](https://s2.loli.net/2025/06/30/Vn9jTsYm8hI7lGE.webp)](https://s2.loli.net/2025/06/30/Vn9jTsYm8hI7lGE.webp)

这三个操作都比较简单。

阳台和绘制台阶都只需要分别点选两个点即可绘制，绘制散水只需选择 `自动搜索生成`，然后框选整个楼层平面即可自动绘制

> **inline end "详图线"**
>
> [![13.webp](https://s2.loli.net/2025/06/30/mjzaoipBklOtrHC.webp)](https://s2.loli.net/2025/06/30/mjzaoipBklOtrHC.webp)

> **inline end "绘制台阶"**
>
> [![12.webp](https://s2.loli.net/2025/06/30/sQ2gD7mJNywq1zk.webp)](https://s2.loli.net/2025/06/30/sQ2gD7mJNywq1zk.webp)

通过详图线绘制台阶：
1. 使用 `注释` - `详图线`，绘制一个闭合的曲线
2. `绘制台阶` 选择 `已有路径绘制`
3. 框选前面绘制的闭合曲线，将会沿着这个闭合曲线绘制台阶

### 房间楼板

> **房间楼板**
>
> [![14.webp](https://s2.loli.net/2025/06/30/g8BkNiHFS5w4Vhf.webp)](https://s2.loli.net/2025/06/30/g8BkNiHFS5w4Vhf.webp)

实际上是两个功能，标记“房间”和房间面积，放置房间楼板
- 标记“房间”和房间面积 勾选 `显示房间名称` 和 `标注面积` 两个复选框，框选一片区域，点击 `完成`，被框选到的房间将自动计算并分别标出这片区域所有房间的面积，以及“房间”
- 放置房间楼板 同样使用框选选中一片区域，点击 `完成` ，这片区域的房间将放置楼板

### 入门坡道

> **inline end "入门坡道"**
>
> [![15.webp](https://s2.loli.net/2025/06/30/rJ3ck1APFBGDd74.webp)](https://s2.loli.net/2025/06/30/rJ3ck1APFBGDd74.webp)

根据需要设置坡道相关参数，然后点选一个向外开的门。（必须是向外开的门）

### 无障碍坡道/无障碍坡道编辑

> **无障碍坡道**
>
> [![16.webp](https://s2.loli.net/2025/06/30/A8SCZuogJO3xMkj.webp)](https://s2.loli.net/2025/06/30/A8SCZuogJO3xMkj.webp)

按照需求修改相关参数，点击楼层视图上面的点就可以插入无障碍坡道。

### 汽车坡道/汽车坡道编辑

> **汽车坡道**
>
> [![17.webp](https://s2.loli.net/2025/06/30/68ktJdCHWuNIQ2M.webp)](https://s2.loli.net/2025/06/30/68ktJdCHWuNIQ2M.webp)
1. 通过 `注释` - `详图线` 绘制一段折线
2. `天正建筑` - `汽车坡道` ，框选这段折线，点击`完成`
3. 设置汽车坡道相关参数

### 汽车坡道展开图

> **汽车坡道展开图**
>
> [![17.webp](https://s2.loli.net/2025/06/30/68ktJdCHWuNIQ2M.webp)](https://s2.loli.net/2025/06/30/68ktJdCHWuNIQ2M.webp)
1. `天正建筑` - `汽车坡道展开图`
2. 点选一个汽车坡道
3. 设置相关的参数
4. 在新视图中随便点击一下，即可完成汽车坡道展开图的绘制

### 方向箭头

这个操作非常简单，在结构平面上放置方向箭头。

### 车位布置

> **车位布置**
>
> [![19.webp](https://s2.loli.net/2025/06/30/NA6FQdIkwVEHOMZ.webp)](https://s2.loli.net/2025/06/30/NA6FQdIkwVEHOMZ.webp)

放置停车位。

## 标注出图 选项卡

### 尺寸标注

> **尺寸标注**
>
> [![20.webp](https://s2.loli.net/2025/06/30/d1cDLeQ69v2RwJx.webp)](https://s2.loli.net/2025/06/30/d1cDLeQ69v2RwJx.webp)

所有尺寸标注用法大同小异。

`门窗标注` `墙厚标注` `内门标注` 都是画一条穿过门/墙/窗的线，然后自动添加尺寸标注

`楼梯标注` 是先点击某个楼梯

`层间标注` 需要切换到立面视图，然后框选标高线

`立面门窗标注` 点击之后自动为立面图的门窗添加尺寸标注

### 符号标注标注

> **做法标注**
>
> [![21.webp](https://s2.loli.net/2025/06/30/hl4Ps5koZqf3LFH.webp)](https://s2.loli.net/2025/06/30/hl4Ps5koZqf3LFH.webp)
- `标高标注` 操作非常简单，用来放置标高
- `箭头引注` 绘制之后，点击鼠标右键，点击 `取消` 即可绘制完成
- `引出标注` 操作简单，效果和箭头引注类似
- `做法标注` 直接到词库中选取某些构建的详细做法，非常方便
- `索引符号` `索引图名` 与前面的操作类似
- `图名标注` 快速标注图名，非常方便

### 卫生间详图/楼梯间详图

> **inline end "详图索引"**
>
> [![22.webp](https://s2.loli.net/2025/06/30/NJTYWZvIysbmoRz.webp)](https://s2.loli.net/2025/06/30/NJTYWZvIysbmoRz.webp)

> **楼梯间详图**
>
> [![23.webp](https://s2.loli.net/2025/06/30/zYQeOEImHCyiGwP.webp)](https://s2.loli.net/2025/06/30/zYQeOEImHCyiGwP.webp)

二者操作方法类似，以楼梯间详图为例进行说明：
1. `视图` - `详图索引`，在需要详图索引的区域绘制一个详图索引框
2. `标注出图` - `楼梯间详图` - `点选`，点选刚刚绘制的详图框，即可生成楼梯间详图

### 门窗图例

自动生成这个项目中所有门窗的图例

## 天正工具 选项卡

### 楼层复制/批量复制

用于快速复制楼层，先框选某个楼层的所有，然后点击 `楼层复制` 根据需要选择需要复制到的楼层。比revit原生的 `筛选器` 和 `与选定标高对齐` 方便

### 链接多文件

用于合并多个revit模型

### 图纸创建/插入图框

> **图纸创建**
>
> [![24.webp](https://s2.loli.net/2025/06/30/RDSHAfQ3Fqhngjy.webp)](https://s2.loli.net/2025/06/30/RDSHAfQ3Fqhngjy.webp)

必须先 `图纸创建` 才能 `插入图框`

进行 `图纸创建` 之后，可在 `项目浏览器` 的 `图纸` 中切换到图纸视图

在图纸视图中可以 `插入图框`

## 打开天正菜单侧边工具栏

> **inline end "天正菜单"**
>
> [![1.webp](https://s2.loli.net/2025/06/29/HQcMt1mCkDPT86N.webp)](https://s2.loli.net/2025/06/29/HQcMt1mCkDPT86N.webp)

`天正工具` - `关于` - `开关菜单`

### 三维浏览

> **inline end "三维浏览"**
>
> [![3.webp](https://s2.loli.net/2025/06/29/Lk1XmfABNrRMalj.webp)](https://s2.loli.net/2025/06/29/Lk1XmfABNrRMalj.webp)

`天正工具` - `三维浏览`
- `三维浏览` revit原生的三维视图
- `楼层三维` 某一个楼层的三维视图
- `局部三维` 某一片区域的三维视图。在楼层平面中框选需要查看三维视图的一片区域，框选之后要点击选项卡下方的 `完成` 才会显示这片区域的三维视图，实际上是使用revit原生的剖面框来实现的，因此局部三维视图也可以拉伸剖面框的边界来显示更多或更少的内容

> **局部三维**
>
> [![4.webp](https://s2.loli.net/2025/06/29/9VCJhKYG2rTzDPW.webp)](https://s2.loli.net/2025/06/29/9VCJhKYG2rTzDPW.webp)

### 图例布置

操作非常简单，用于放置马桶、床、桌子等家具

### 视图联动

相当于分屏，同时显示多个视图，适合大屏幕的设备使用

### 导出为tgl

`天正工具` - `数据中心` - `BIM导出`

## PDF 出图

1.

切换到图纸视图

2.

在图纸视图中调整

???+ success "在图纸视图中调整"

[![25.webp](https://s2.loli.net/2025/06/30/HFfLqJThX6iEAmp.webp)](https://s2.loli.net/2025/06/30/HFfLqJThX6iEAmp.webp)

3.

`文件` - `打印`

4.

打印设置

???+ success "打印设置"

[![26.webp](https://s2.loli.net/2025/06/30/GR5ifkxZ31IXoun.webp)](https://s2.loli.net/2025/06/30/GR5ifkxZ31IXoun.webp)

```
![27.webp](https://s2.loli.net/2025/06/30/sptjEbYZIFw41PD.webp)
```

打印之前先预览，再打印

## 使用天正AutoCAD插件T20打开TGL文件

T20插件全都位于AutoCAD侧栏

### BIM导入

> **inline end "BIM导入"**
>
> [![28.webp](https://s2.loli.net/2025/07/01/m4RDXyLriguWElz.webp)](https://s2.loli.net/2025/07/01/m4RDXyLriguWElz.webp)

> **inline end "整图导出"**
>
> [![29.webp](https://s2.loli.net/2025/07/01/kumYEqyFQgSvK2P.webp)](https://s2.loli.net/2025/07/01/kumYEqyFQgSvK2P.webp)
1. `数据中心` - `BIM导入`，选择从Revit中导出的 `.tgl` 文件
2. `文件布图` - `整图导出`，选择保存为较新版本的 T20 支持的 `.dwg` 文件

> **note**
>
> - 请注意Revit模型构建的连接关系，不要出现重合的柱，否则通过 `.tgl` 文件导入到AutoCAD时，将无法操作，导致软件卡死
>
> - `.tgl` 文件实际上是将Revit模型文件转换为AutoCAD图形文件的中间文件
