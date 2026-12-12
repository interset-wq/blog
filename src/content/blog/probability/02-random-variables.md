---
title: "第二章 随机变量及其概率分布"
description: "abstract 有些随机试验的结果是一个数值．例如：掷骰子试验、产品的次品率检验等．有些试验的结果不是数值, 但可转化为数值表示．例如：掷硬币试验, 可以用1表示正面, 0表示反…"
pubDate: 2026-10-07
tags: ["数学", "概率统计"]
seriesId: "probability"
seriesOrder: 2
---

### 2.1  随机变量的概念

> **abstract**
>
> 有些随机试验的结果是一个数值．例如：掷骰子试验、产品的次品率检验等．有些试验的结果不是数值,  但可转化为数值表示．例如：掷硬币试验,  可以用1表示正面,  0表示反面．综上所述,  <mark>所有随机试验的结果均可用数值表示</mark>．因此,  可以引入一个变量来表示随机试验的结果．

**定义** 设试验 $E$ 的样本空间为 $\varOmega$,  若对于每个样本点 $\omega \in \varOmega$ 均有一个实数 $X (\omega)$ 与之对应,  这样就得到一个定义在 $\varOmega$上的单值函数 $X = X (\omega)$,  称 $X$ 为随机变量．

> **warning**
>
> - 随机变量是一个定义在样本空间上的实函数,  它取值的随机性是由样本点的随机性引起的
>
> - 引入随机变量是为了将随机试验数量化,  这样就可以用微积分的理论对随机现象的规律性进行研究．

> **example**
>
> 若用 X 表示掷一枚骰子的试验中出现的点数,  则 ${X < 5 }$ 表示掷出点数小于 5 这一事件,  ${X = 3 }$ 表示掷出的点数为 3 点这一事件．

### 2.2  随机变量的概率分布

#### 2.2.1 随机变量的分布函数 $F(x)$

**定义** 设 $X$ 为一随机变量,   $x$ 为任意实数,  称函数 $F(x) = P {X \leq x }$ 为 $X$ 的分布函数．

> **warning**
>
> - $F(x)$ 是一普通函数,  其定义域为 $(- \infty,  + \infty)$
>
> - $F(x)$ 的值为事件 ${ X \leq x }$ 的概率
>
> - $F(x)$ 可以完全地描述随机变量取值的规律性．

> **example**
>
> $P{x_1 < X \leq x_2 } = P {X \leq x_2 }  - P {X \leq x_1 }  = F(x_2 ) - F(x_1 )$．

> **分布函数 $F(x)$ 的性质**
>
> -
>
> **单调不减性** 若 $x_1 < x_2$ ,  则 $F(x_1 ) \leq F(x_2 )$
>
> -
>
> **规范性**
>
> $$
>
> F(- \infty) = \lim _{x \to - \infty} F(x) = 0 \
>
> F(+ \infty) = \lim _{x \to + \infty} F(x) = 1
>
> $$
>
>     -
>
> **右连续性** $\forall x \in \R$,  有
>
> $$
>
> \lim _{x \to x_0 ^+} F(x) = F(x_0 )
>
> $$

> **note**
>
> 任一满足以上三个性质的函数,  都可以作为某随机变量的分布函数．

> **分布函数的性质**
>
> 设随机变量 X 的分布函数为 $F(x) = A + B arctan x ,  \space - \infty < x < +\infty$,  求 A 和 B 的值．
>
> **解** 由规范性知 $F(-\infty) = A - \frac{\pi}{2} \cdot  B = 0,  \space F(+\infty) = A + \frac{\pi}{2} \cdot B = 1$
>
> 解得 $A = \frac{1}{2},   B =\frac{1}{\pi}$

> **分布函数**
>
> 设某随机变量的分布函数为
>
> $$
>
> F(x) =
>
> \begin{cases}
>
> 0 ,  \space x \le 0 \
>
> Ax^2 ,  \space0 < x \le 1 \
>
> 1 ,  \space x > 1
>
> \end{cases}
>
> $$
>
> 求 A 及 $P {0.3 < X \leq 0.7 }$．
>
> **解** 利用右连续性知 $F(1^+) = F(1)$,  则 A = 1．
>
> $P{0.3 < X \leq 0.7}  = F(0.7) - F(0.3) = 0.72 - 0.32 = 0.4$

> **note**
>
> 设 $X \sim F(x),  \forall a,  b \in \R$,  且 $a < b$,   则有
>
> - $P { X \le b } = F(b)$
>
> - $P { X < b } = F(b ^-)$
>
> - $P { X = b } = P { X \le b } - P { X < b } = F(b) - F(b ^-)$
>
> - $P {X > a } = 1 - P {X \leq a } = 1 - F(a)$
>
> - $P {X \geq a } = 1 - P {X < a } = 1 - F(a ^-)$
>
> - $P {a < X < b } = P {X < b } - P {X \leq a } = F(b^-) - F(a)$

> **随机变量的分类**
>
> - **离散型随机变量** 取值为有限个或可列个．例如：一批产品中的次品数．
>
> - **连续型随机变量** 取值为某一区间上的值．例如：零件尺寸与规定尺寸的偏差．

#### 2.2.2 离散型随机变量的分布律

**定义** 设 $x_i (i = 1,  2,  ...)$为离散型随机变量 $X$ 的所有可能取值,  事件 ${X = x_i }$  的概率 $P{X = x_i }  = p_i ,  i = 1,  2,  ...$ 称为 $X$ 的分布律 (列),  常写成表格形式：

$$
\begin{array}{c|cccc}
X & x_1 & x_2 & \cdots & x_n \cdots \\
\hline
P & p_1 & p_2 & \cdots & p_n \cdots
\end{array}
$$

> **离散型随机变量分布律的性质**
>
> - **非负性** $p_i \geq 0$,   $i = 1,  2,  ...$
>
> - **规范性** $\sum p_i = 1$
>
> 任一满足这两条性质的数列,  都可作为某离散型随机变量的分布律．

> **离散型随机变量的分布律和分布函数**
>
> 袋中有编号为1-5的5个球,  从中任取3个球,  求取出球的最大号 X 的分布律和分布函数．
>
> **解** X 的可能取值为3,  4,  5
>
> $P{X = 3 }  = \frac{1}{C_5 ^3} = \frac{1}{10},  \space P{X = 4 } = \frac{C_3 ^2}{C_5 ^3} = \frac{3}{10},  \space P{X = 5}  = \frac{C_4 ^2}{C_5 ^3} = \frac{6}{10}$
>
> 所以 X 的分布律为
>
> $$
>
> \begin{array}{c|cccc}
>
> X & 3 & 4 & 5 \
>
> \hline
>
> P & \frac{1}{10} & \frac{3}{10} & \frac{6}{10}
>
> \end{array}
>
> $$
>
> > **inline end**
> >
> > [![fx.webp](https://s2.loli.net/2025/06/05/3udGmq9zTcoQ8fn.webp)](https://s2.loli.net/2025/06/05/3udGmq9zTcoQ8fn.webp)
>
> 则 X 的分布函数为
>
> $$
>
> F(x) = P {X \le x }
>
> \begin{cases}
>
> 0 ,  \space x < 3 \
>
> \frac{1}{10} ,  \space 3 \le x < 4 \
>
> \frac{4}{10} ,  \space 4 \le x < 5 \
>
> 1 ,  \space x \ge 5
>
> \end{cases}
>
> $$

#### 2.2.3 连续型随机变量的概率密度函数 $f(x)$

> **inline end "连续性随机变量概率密度函数几何意义"**
>
> [![概率密度函数.png](https://s2.loli.net/2025/05/07/GazSHucAJnjsomF.png)](https://s2.loli.net/2025/05/07/GazSHucAJnjsomF.png)

**定义** 设 $X \sim F(x)$,  若存在一个非负可积的函数 $f (x)$,  使 $\forall x \in \R$,  有

$$
F(x) = P { X \le x } = \int _ {-\infty} ^x f (t) dt
$$

则称 X 为连续型随机变量,  $f (x)$称为 X 的概率密度函数或分布密度函数．连续型随机变量的分布函数 $F(x)$ 是连续函数．

> **概率密度函数 $f (x)$ 的性质**
>
> -
>
> **非负性** $f (x) \geq 0$
>
> -
>
> **规范性** $F(+\infty) =  \int _ {-\infty} ^ {+\infty} f (x) dx = 1$
>
> > 任一满足以上两条性质的函数,  都可以作为某连续型随机变量的概率密度函数．
>
> -
>
> $P{a < X \leq b}  = F(b) - F(a) = \int _a ^b f(x) dx$
>
> -
>
> 若 $f (x)$ 在 $x$ 处连续,  则 $F' (x) = f (x)$．
>
> > 设 $X$ 为一连续型随机变量,   $a$ 为任意常数,  则有 $P{X = a}  = 0$ (概率为0的事件未必是不可能事件)
>
> **证明** $\because F(x)$ 是连续的 $\Rightarrow F(a^-) = F(a)$
>
> $\therefore P {X = a } = P {X \leq a } - P {X < a} = F(a) - F(a^-) = F(a) - F(a) = 0$
>
> $\therefore P {a < X \leq b } = P {a \leq X \leq b } = P {a < X < b }= P {a \leq X < b } = \int _a ^b f (x)dx$

> **概率为0的事件未必不可能发生**
>
> 已知 $P(A \cup B) = 0.8 ,  P(A) = 0.3,  P(B) = 0.5$,  则事件 A 与B 的关系为 ( D )．
>
> - [ ] (A) 事件 A 与B 相互独立
>
> - [ ] (B) 事件 A与 B 互不相容
>
> - [ ] (C) 事件 A与 B 对立
>
> - [x] (D) 事件 A 与B 有可能同时发生
>
> **解析** 由 $P(A \cup B) = P(A) + P(B) - P(AB)$,  易得 $P(AB) = 0$,  排除 (A)；互不相容的定义是事件不能同时发生,  由于概率为 0 的事件是有可能发生的事件,  因此本题答案为 (D)．

> **连续型随机变量**
>
> 设连续型随机变量 $X$ 的概率密度函数为
>
> $$
>
> f(x) =
>
> \begin{cases}
>
> kx(1-x) ,  \space 0 < x < 1 \
>
> 0 ,  \space 其他
>
> \end{cases}
>
> $$
>
> 求 $k$ 的值,  $P{X > 0.3}$ 及分布函数 $F(x)$．
>
> **解** 利用规范性得 $1 = \int _{- \infty} ^{+ \infty} f (x)dx = \int _{- \infty} ^0  f (x)dx + \int _0 ^1 f (x)dx + \int _0 ^{+ \infty} f (x)dx$
>
> 即 $\int _0 ^1 kx(1- x)dx = 1 \implies k = 6$
>
> $P {X > 0.3 } = \int _{0.3} ^{+ \infty} f (x)dx = \int _{0.3} ^1 6x(1- x)dx = 0.784$
>
> $$
>
> F(x) = \int _{- \infty} ^x f(t) dt
>
> \begin{cases}
>
> 0 ,  \space x \le 0 \
>
> 3x^2 - 2x^3 ,  \space 0 < x < 1 \
>
> 1 ,  \space x \ge 1
>
> \end{cases}
>
> $$

### 2.3  随机变量函数的分布

#### 2.3.1 离散型随机变量函数的分布

> **离散型随机变量函数的分布**
>
> 设离散型随机变量 X 的分布律为：
>
> $$
>
> \begin{array}{c|cccc}
>
> X & -1 & 0 & 1 & 2 \
>
> \hline
>
> P & 0.2 & 0.3 & 0.1 & 0.4
>
> \end{array}
>
> $$
>
> 则 $Y = X^2 +1$ 的分布律为：
>
> $$
>
> \begin{array}{c|cccc}
>
> Y & 1 & 2 & 5 \
>
> \hline
>
> P & 0.3 & 0.3 & 0.4
>
> \end{array}
>
> $$

#### 2.3.2 连续型随机变量函数的分布

**定理** 设连续型随机变量 $X$ 的概率密度函数为 $f_X (x)$,  又设 $y = g(x)$ 是处处可导的单调函数,  则 $Y = g(X )$ 是连续型随机变量,  且 Y 的概率密度函数为：

$$
f_Y(y) =
\begin{cases}
f_X [h(y)] \cdot | h'(y) |,  & \alpha < y < \beta \\
0,  & \text{其他 }
\end{cases}
$$

其中 $x = h(y)$ 是 $y = g(x)$ 的反函数,  $\alpha$ 是 $y = g(x)$ 的最小值,  $\beta$ 是 $y = g(x)$ 的最大值.

### 2.4 二维随机变量及其分布

#### 2.4.1 二维随机变量

**定义** 设 $X,  Y$ 是两个随机变量,  则由它们构成的二维向量 $(X ,  Y )$ 称为二维随机变量．

**联合分布函数** 设 $(X ,  Y )$是二维随机变量,  $\forall x ,  y \in \R$,  称二元函数 $F(x,  y) = P{X \leq x,  Y \leq y}$ 为$(X ,  Y )$ 的联合分布函数．

> **inline end "几何意义"**
>
> [![几何意义.png](https://s2.loli.net/2025/05/07/dsQHW8p4kBMDfKZ.png)](https://s2.loli.net/2025/05/07/dsQHW8p4kBMDfKZ.png)

> **note**
>
> - **几何意义：** $(X ,  Y )$落在点 $(x,  y)$ 的左下方无穷矩形域内的概率．
>
> - $P{x_1 < X \leq x_2 ,  y_1 < Y \leq y_2 } = F(x_2 ,  y_2 ) - F(x_1 ,  y_2 ) - F(x_2 ,  y_1) + F(x_1 ,  y_1 )$．
>
> > 此处事件中的逗号表示 "且"

> **性质**
>
> - $F(x,  y)$ 关于 $x,  y$ 具有单调不减性；
>
> - $F(+ \infty,  + \infty) = 1,  F(-\infty,  - \infty) = 0,  F(x,  - \infty) = 0,  F(-\infty,  y) = 0$
>
> - $F(x,  y)$ 关于 $x,  y$ 具有右连续性；
>
> - 对$\forall x_1 < x_2 ,  y_1 < y_2$均有 $F(x_2 ,  y_2 ) - F(x_1 ,  y_2 ) - F(x_2 ,  y_1 ) + F(x_1 ,  y_1 ) \ge 0$

**边缘分布函数**
- $F_X (x) = P{X \leq x} = F(x,  + \infty)$
- $F_Y (y) = F(+\infty,  y)$

#### 2.4.2 二维离散型随机变量

**定义** 若 $(X ,  Y )$ 的全部可能取值只有有限多对或可列多对,  则称$(X ,  Y )$ 是二维离散型随机变量,  而称 $P {X = x_i ,  Y = y_j } = p_{ij} (i,  j = 1,  2,  ...)$ 为二维离散型随机变量 $(X ,  Y )$ 的联合分布律．

**性质**
- $p \ge 0,   i,  j = 1,  2,  ...$
- $\sum _i \sum *j p*{ij} = 1$

**边缘分布律**
- $P{X = x_i }  = \sum *j p*{ij} = p_i$
- $P{Y = y_j }  = \sum *i p*{ij} = p_j$

$(X ,  Y )$的联合分布律通常用如下表格给出：

$$
\begin{array}{c|ccccc}
X \backslash Y & y_1 & y_2 & \cdots & y_j & \cdots \\
\hline
x_1 & p_{11} & p_{12} & \cdots & p_{1j} & \cdots \\
x_2 & p_{21} & p_{22} & \cdots & p_{2j} & \cdots \\
\vdots & \vdots & \vdots & \vdots & \vdots & \vdots \\
x_i & p_{31} & p_{32} & \cdots & p_{3j} & \cdots \\
\vdots & \vdots & \vdots & \vdots & \vdots & \vdots \\
\end{array}
$$

联合分布律的行或列相加即得边缘分布律：

$$
\begin{array}{c|ccccc|c}
X \backslash Y & y_1 & y_2 & \cdots & y_j & \cdots & P {X= x_i } = p_{i \cdot} \\
\hline
x_1 & p_{11} & p_{12} & \cdots & p_{1j} & \cdots & p_{1 \cdot} \\
x_2 & p_{21} & p_{22} & \cdots & p_{2j} & \cdots & p_{2 \cdot} \\
\vdots & \vdots & \vdots & \vdots & \vdots & \vdots & \vdots \\
x_i & p_{31} & p_{32} & \cdots & p_{3j} & \cdots & p_{i \cdot} \\
\vdots & \vdots & \vdots & \vdots & \vdots & \vdots & \vdots \\
\hline
P {Y= y_j } = p_{\cdot j} & p_{\cdot 1} & p_{\cdot 2} & \cdots & p_{\cdot j} & \cdots & 1 \\
\end{array}
$$

#### 2.4.3 二维连续型随机变量

**定义** 设 $(X ,  Y ) \sim F(x,  y)$,  若存在一个非负可积的函数 $f (x,  y)$,  使 $\forall (x,  y) \in \R^2$,  有 $F(x,  y) = \int _{- \infty} ^x \int _{- \infty} ^y f (u,  v)dvdu$,  则称 $(X ,  Y )$为二维连续型随机变量,   $f (x,  y)$ 称为 $(X ,  Y )$ 的联合概率密度函数．

$f (x,  y)$ 的性质:
- 非负性 $f (x,  y) \ge 0$
- 规范性 $\int _{- \infty} ^{+ \infty} \int _{- \infty} ^{+ \infty} f (x,  y)dxdy = 1$
- 若 $f (x,  y)$在点 $(x,  y)$ 连续,  则 $\frac{\partial ^2 F(x, y)}{\partial x \partial y} = f (x,  y)$
- $P {(X, Y) \in D } = \iint _D f(x, y) dx dy$

边缘密度函数:
- $F_X (x) = \int _{- \infty} ^{+ \infty} f (x, y) dy$
- $F_Y (y) = \int _{- \infty} ^{+ \infty} f (x, y) dx$

> **二维连续型随机变量**
>
> 设 $(X ,  Y )$ 的联合概率密度函数为
>
> $$
>
> f(x) =
>
> \begin{cases}
>
> Ce^{-2(x+y)} ,  \space x > 0,  y > 0 \
>
> 0 ,  \space 其他
>
> \end{cases}
>
> $$
>
> > 1. 求常数$C,  F(x,  y),  f_X (x),  f_Y (y)$
> >
> > 2. 求 $P{(X ,  Y )\in D}$ ,  D由 $x = 0,  y = 0,  x + y = 1$ 围成．
>
> **解** 由规范性 $1= \int _{- \infty} ^{+ \infty} \int _{- \infty} ^{+ \infty} f (x,  y)dxdy = \int _0 ^{+ \infty} \int _0 ^{+ \infty} Ce^{-2(x+y)} dxdy = \frac{C}{4} \implies C = 4$
>
> $$
>
> F(x,  y) = \int _{- \infty} ^x \int _{- \infty} ^y f (u,  v)dvdu \ =
>
> \begin{cases}
>
> \int _0 ^{+ \infty} \int _0 ^{+ \infty} 4e^{-2(x+y)} dvdu,  \space x > 0,  y>0 \
>
> 0 ,  \space 其他
>
> \end{cases}
>
> \ =
>
> \begin{cases}
>
> (1-e^{-2x})(1-e^{-2y}),  \space x > 0,  y>0 \
>
> 0 ,  \space 其他
>
> \end{cases}
>
> $$
>
> $$
>
> f_X(x) = \int _{- \infty} ^{+ \infty} f(x, y) dy \ =
>
> \begin{cases}
>
> \int _0 ^{+ \infty} 4e^{-2(x+y)} dy ,  \space x > 0 \
>
> 0 ,  \space 其他
>
> \end{cases}
>
> \ =
>
> \begin{cases}
>
> 2e^{-2x} ,  \space x > 0 \
>
> 0 ,  \space 其他
>
> \end{cases}
>
> $$
>
> > **inline end**
> >
> > [![pro.webp](https://s2.loli.net/2025/06/06/S9RzymEOuPVphnA.webp)](https://s2.loli.net/2025/06/06/S9RzymEOuPVphnA.webp)
>
> 同理
>
> $$
>
> f_Y(y) = \int _{- \infty} ^{+ \infty} f(x, y) dx \ =
>
> \begin{cases}
>
> 2e^{-2y} ,  \space y > 0 \
>
> 0 ,  \space 其他
>
> \end{cases}
>
> $$
>
> ---
>
> $P {(X, Y) \in D } = \iint _D f(x, y) dx dy = \int _0 ^1 dx \int _0 ^{1-x} 4e^{-2(x+y)}dy = 1 - 3e^{-2}$

### 2.5 随机变量的相互独立性

**定义** 设 $(X ,  Y )$ 是二维随机变量,  若 $\forall (x,  y) \in \R ^2$,  有 $P{X \leq x,  Y \leq y }  = P{X \leq x} P{Y \leq y}$ ,  即 $F(x,  y) = F_X (x)F_Y ( y)$,  则称 $X$ 与 $Y$ 相互独立．

特别地,
- 对离散型随机变量：$X$ 与 $Y$ 相互独立 $\Longleftrightarrow p_{ij} = p_i p_j,  \forall i,  j$
- 对连续型随机变量：$X$ 与 $Y$ 相互独立 $\Longleftrightarrow f (x,  y) = f_X (x) f_Y ( y)$

> **note**
>
> - 独立性的概念可推广到$n$个随机变量的情形,  且若 $X_1 ,  X_2 ,  ...,  X_n$是相互独立的随机变量,  则随机变量的函数 $f_1 (X_1 ),  f_2 (X_2 ),  ...,  f_n (X_n )$也是相互独立的
>
> - 随机变量的相互独立性是事件独立性的扩充,  常可由试验的独立性来判定随机变量的独立性

<mark>两个随机变量的函数分布</mark>
