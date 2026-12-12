---
title: "第三章 随机变量的数字特征"
description: "abstract 通常把刻划随机变量的某些特征的确定的数值称为数字特征．"
pubDate: 2026-10-07
tags: ["数学", "概率统计"]
seriesId: "probability"
seriesOrder: 3
---

> **abstract**
>
> 通常把刻划随机变量的某些特征的确定的数值称为数字特征．
>
> - 反映随机变量取值的集中位置——数学期望
>
> - 反映随机变量取值的分散程度——方差
>
> - 反映两个随机变量的线性关联程度——相关系数

### 3.1  数学期望

#### 3.1.1 随机变量的数学期望

**离散型随机变量的数学期望** 设离散型随机变量 $X$ 的分布律为 $P {X = x_i } = p_i$ ,  若级数 $\sum _i x_i p_i$ 绝对收敛,  则称该级数和为 $X$ 的数学期望,   记为 $E(X ) = \sum _i x_i \cdot p_i$

**连续型随机变量的数学期望** 设连续型随机变量 $X$ 的概率密度函数为 $f(x)$ ,  若积分 $\int _{- \infty} ^{+ \infty} xf(x)dx$ 绝对收敛,  则称积分值为 $X$ 的数学期望,   记为 $E(X ) = \int _{- \infty} ^{+ \infty} xf(x)dx$

> **数学期望**
>
> 设随机变量 $X$ 的概率密度函数为
>
> $$
>
> f (x) =
>
> \begin{cases}
>
> x ,  \space 0 \le x \le 1 \
>
> 2 - x ,  \space 1 < x \le 2 \
>
> 0 ,  \space 其他
>
> \end{cases}
>
> $$
>
> 求 $X$ 的数学期望 $E(X )$
>
> **解** 由定义可知 $E(X ) = \int _{- \infty} ^{+ \infty} xf(x)dx = \int _0 ^1 x \cdot xdx + \int _1 ^2 x \cdot (2-x)dx = 1$

#### 3.1.2 随机变量函数的数学期望

**定理** 设 $Y = g(X )$ ($g$为连续函数),
- 若 $X \sim P{X = x_i }  = p_i ,  i = 1,  2,  ...$,  则 $E(Y ) = E[g(X )] = \sum _i g(x_i ) p_i$
- 若 $X \sim f (x)$,  则 $E(Y ) = E[g(X )] = \int _{- \infty} ^{+ \infty} g(x) f (x)dx$

> **数学期望**
>
> 对圆的半径作近似测量,  假设其值 $X$ 均匀的分布在 $[a,  b]$ 内,  即
>
> $$
>
> F(x) =
>
> \begin{cases}
>
> \frac{1}{b-a} ,  \space a \le x \le b \
>
> 0 ,  \space 其他
>
> \end{cases}
>
> $$
>
> 求圆的面积的数学期望．
>
> **解** 设 $Y$ 表示圆的面积,  则 $Y = \pi X ^2$
>
> $E(Y ) = E(\pi X^2) = \int _{- \infty} ^{+ \infty} \pi x^2 f (x)dx = \int _a ^b  \pi x^2 \frac{1}{b-a} dx  = \frac{\pi (a^2 + ab + b^2)}{3}$

> **warning**
>
> - 定理的意义在于不用求$Y$的分布,  只需用 $X$ 的分布,  就可算出$E(Y)$
>
> - 定理可推广到二维随机变量函数的情形：设 $Z = g(X ,  Y )$ ($g$为连续函数),
>
>     - 若 $(X ,  Y ) \sim P {X = x_i ,  Y = y_i } = p _{ij},  (i,  j = 1,  2,  ...)$,  则 $E(Z) = E[g(X ,  Y )] = \sum _i \sum *j g(x_i,  y_j ) p*{ij}$
>
>     - 若 $(X ,  Y ) \sim f (x,  y)$,  则 $E(Z) = E[g(X ,  Y )] = \int _{- \infty} ^{+ \infty} \int _{- \infty} ^{+ \infty} g(x,  y) f (x,  y)dxdy$

> **数学期望**
>
> $$
>
> (X ,  Y ) \sim f (x,  y) =
>
> \begin{cases}
>
> x+y ,  \space 0 \le x \le 1,  0 \le y \le 1 \
>
> 0 ,  \space 其他
>
> \end{cases}
>
> $$
>
> 求 $E(X + Y )$
>
> **解** $E(X + Y ) = \int _{- \infty} ^{+ \infty} \int _{- \infty} ^{+ \infty} (x + y) f (x,  y)dxdy = \int _0 ^1 \int _0 ^1 (x + y) \cdot (x+y)dxdy = \frac{7}{6}$

#### 3.1.3 数学期望的性质
1. 若 $a \leq X \leq b$ ,  则 $a \leq E(X ) \leq b$．特别 $E(c) = c$．
2. **线性性质** $E(aX + bY + c)= aE(X ) + bE(Y ) + c$．
3. 若 $X$ 与 $Y$ 相互独立,  则 $E(XY )= E(X )E(Y )$．(反之不成立)

> **note**
>
> 性质2,  3可推广到 $n$ 个随机变量的情形．

### 3.2  方差

方差反映的是 $X$ 的取值与其期望值的偏离程度．

**定义** 设 $X$ 是一随机变量,  若 $E[X - E(X )]^2$ 存在,  则称其为 $X$ 的方差,  记为 $Var(X ) = D(X ) = E[X - E(X )]^2 $．而称 $\sigma (X ) = \sqrt{D(X )}$ 为 $X$ 的标准差(或均方差)．

#### 3.2.1 方差的计算

-

方差是随机变量函数 $g(X ) = [X - E(X )]^2$ 的期望
    - 设 $X \sim P {X = x _i} = p_i ,  i =1,  2,  ...$, 则 $D(X ) = \sum _i [x - E(X )] ^2 p_i$
    - 设 $X \sim f (x)$,  则 $D(X ) = \int _{- \infty} ^{+ \infty} [x - E(X )] ^2 f (x)dx$

-

$D(X ) = E(X ^2) - E^2 (X )$

> **证** $D(X ) = E[X - E(X )]^2 = E[X ^2 - 2X \cdot E(X ) + E^2(X )] = E(X ^2) - 2E(X ) \cdot E(X ) + E^2(X )= E(X ^2) - E^2(X )$

#### 3.2.2 方差的性质
- $D(C) = 0$
- $D(aX + b) = a ^2 D(X )$
- 若 $X ,  Y$ 相互独立,  则 $D(X \pm Y ) = D(X ) + D(Y )$

    -

**推论** 设 $X_1 ,  X_2 ,  ...,  X_n$ 相互独立,  则

$$

D (\sum _{i=0} ^n X_i) = \sum _{i=0} ^n D(X_i )

$$

> **方差**
>
> 设 $X$ 的期望 $E(X ) = \mu$ ,  方差 $D(X ) = \sigma ^2 \not = 0$,  求标准化随机变量 $X^* = \frac{X - \mu}{\sigma}$ 的期望和方差.
>
> **解** $E(X *) = E(\frac{X - \mu}{\sigma}) = \frac{1}{\sigma} E(X - \mu) = \frac{1}{\sigma} [E(X ) - \mu] = 0$
>
> $D(X *) = D(\frac{X - \mu}{\sigma})  = D(\frac{X}{\sigma} - \frac{\mu}{\sigma}) = (\frac{1}{\sigma})^2 D(x) = 1$

### 3.3 协方差与相关系数

#### 3.3.1 相关系数的定义和计算

**定义** 称 $Cov(X ,  Y ) = E \Big[ \big(X - E(X ) \big) \cdot \big(Y - E(Y ) \big) \Big]$ 为 $X$ 与 $Y$ 的协方差,  称标准化随机变量的协方差.

$$
\rho _{\tiny XY} = \frac{Cov(X ,  Y )}{\sqrt{D(X )} \sqrt{D(Y )}}
$$

为 $X$ 与 $Y$ 的相关系数．

> **note**
>
> - $\rho _{\tiny XY},  \space | \rho _{\tiny XY} | \leq 1$ 是随机变量间线性关系的量度
>
> - 当 $\rho = 0$ 时,  称 $X$ 与 $Y$ 不相关．

> **协方差的性质**
>
> -
>
> $Cov(X ,  Y ) = E(XY ) - E(X )E(Y )$,  特别的,  $Cov(X ,  X ) = D(X )$
>
> > **证** $Cov(X ,  Y ) = E \Big[ \big(X - E(X ) \big) \cdot \big(Y - E(Y ) \big) \Big] = E [ XY - XE(Y) - YE(X) + E(X)E(Y) ] = E(XY) - E(X)E(Y) - E(Y)E(X) + E(X)E(Y) = E(XY ) - E(X )E(Y )$
>
> -
>
> $Cov(aX ,  bY ) = ab \cdot Cov(X ,  Y )$
>
> -
>
> $Cov(X_1 + X _2,  Y ) = Cov(X_1 ,  Y ) + Cov(X_2 ,  Y )$
>
> -
>
> $D(X \pm Y ) = D(X ) + D(Y ) \pm 2Cov(X ,  Y )$

> **协方差**
>
> 设 $D(X ) = 36,  D(Y ) = 25,  \rho _{\tiny XY} = 0.4$,  求 $D(X \pm Y )$．
>
> **解**
>
> $$
>
> \rho _{\tiny XY} = \frac{Cov(X ,  Y )}{\sqrt{D(X )} \sqrt{D(Y )}} = \frac{Cov(X ,  Y )}{6 \times 5} = 0.4 \
>
> \implies Cov(X ,  Y ) = 12
>
> $$
>
> - $D(X + Y ) = D(X ) + D(Y ) + 2Cov(X ,  Y ) = 36 + 25 + 24 = 85$
>
> - $D(X -Y ) = D(X ) + D(Y ) - 2Cov(X ,  Y )= 36 + 25 - 24 = 37$

#### 3.3.2 协方差与相关系数的性质

**定理** 对于随机变量 X 与 Y ,  下列命题等价：
- $E(XY ) = E(X )E(Y )$
- $D(X \pm Y ) = D(X ) + D(Y )$
- $Cov(X ,  Y ) = 0$
- $\rho _{\tiny XY} = 0$

> **warning**
>
> - 独立性表示不存在任何直接关系,  而不相关表示不存在线性关系,  但不排除有其它的关系
>
> - 所有数字特征的计算都归结为期望的计算
>
> - X与Y独立可以推出上面四个结论, 但上面四个结论无法推出X与Y独立

> **example**
>
> 设 $(X ,  Y )$ 的联合概率密度函数为
>
> $$
>
> f(x, y) =
>
> \begin{cases}
>
> \frac{1}{\pi} ,  x^2 + y^2 \le 1 \
>
> 0 ,  \space 其他
>
> \end{cases}
>
> $$
>
> 试求 $E(X ),  E(Y ),  E(XY ),  D(X ),  D(Y ),  Cov(X ,  Y ),  \rho _{\tiny XY}$
>
> > 注意观察函数的构造, 使用对称性和奇偶性简化计算
>
> **解** 记 $D：x^2 + y^2 \leq 1,  E(X ) = \iint _{\R ^2} xf(x, y)  dxdy = \iint _D xf(x, y)  dxdy = \iint _D x \cdot \frac{1}{\pi} dxdy = 0$ (奇偶性)
>
> 同理：$E(Y ) = 0$
>
> $E(XY ) = \iint _{\R ^2} xy \cdot f(x, y)  dxdy = \iint _D xy \cdot f(x, y)  dxdy = 0$
>
> $D(X) = E(X^2) - E^2 (X) = E(X^2) = \iint _{\R ^2} x^2 \cdot f(x, y)  dxdy = \iint _D x^2 \cdot f(x, y)  dxdy = \iint _D x^2 \cdot \frac{1}{\pi} dxdy = \frac{1}{4}$
>
> 同理 $D(Y ) = \frac{1}{4} ,  Cov(XY ) = E(XY ) - E(X )E(Y ) = 0,  \rho _{\tiny XY} = 0$
