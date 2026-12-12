---
title: "第六章 样本及抽样分布"
description: "abstract - 数理统计 研究如何合理的获得随机现象的数据资料, 建立有效的数学方法, 对所考察的问题作出推断或预测．"
pubDate: 2026-10-07
tags: ["数学", "概率统计"]
seriesId: "statistics"
seriesOrder: 1
---

> **abstract**
>
> -
>
> **数理统计** 研究如何合理的获得随机现象的数据资料,  建立有效的数学方法,  对所考察的问题作出推断或预测．
>
> -
>
> **研究方法** 部分 $\rightarrow$ 总体
>
> -
>
> **主要内容**
>
> ```mermaid
> flowchart TD
>     A[统计推断] -->  B[估计理论]
>     A --> C[假设检验]
>     B --> D[参数估计]
>     B --> E[非参数估计]
> ```

### 6.1 随机样本

#### 6.1.1 总体与个体
- **总体** 研究对象(数量指标)的全体．
- **个体** 总体中的每个元素．

> **example**
>
> - 某工厂生产的灯泡的寿命 $X$ 是一个总体,  每个灯泡的寿命是一个个体；
>
> - 全校所有同学的身高和体重 $(X ,  Y )$ 是一个二维总体,  每个同学的身高和体重是一个个体．

#### 6.1.2 样本与统计量
- **样本** 从某一总体 $X$ 中随机地、独立地抽取的 $n$ 个个体 $X _1,  X_2 ,  ...,  X_n$ 称为$X$ 的一个样本容量为 $n$ 的样本,  其对应的观测值 $X _1 ,  X_2 ,  ...,  X_n$ 称为样本值．
- **统计量** 不含任何未知参数的样本的函数 $\varphi (X_1 ,  X_2 ,  ...,  X _n)$ 称为统计量．

> **example**
>
> 设总体 $X \sim N(\mu,  \sigma ^2)$,  其中 $\mu$ 已知,  $\sigma ^2$ 未知,  则 $X_1 + X_2 + \mu$ 是统计量,  $\sum _{i=1} ^3 \frac{X_i ^2}{\sigma ^2}$ 不是统计量．

#### 6.1.3 样本的联合分布

设总体 $X$ 的分布函数为$F (x),  X_1 ,  X_2 ,  ...,  X_n$ 是来自总体的一个样本(独立同分布),  则 $X_1 ,  X_2 ,  ...,  X_n$ 的联合分布函数为

$$
F ^* (x_1 ,  x_2 ,  ...,  x_n) = \prod _{i=1} ^n F (x_i )
$$

若 $X$ 的密度函数为 $f (x)$,  则样本的联合概率密度函数为

$$
f ^* (x_1 ,  x_2 ,  ...,  x_n) = \prod _{i=1} ^n f (x_i )
$$

若 $X$ 的分布律为 $p(x)$,  则样本的联合分布律为

$$
p ^* (x_1 ,  x_2 ,  ...,  x_n) = \prod _{i=1} ^n p (x_i )
$$

> **样本的联合分布**
>
> 设总体 $X \sim N(12,  4)$ ,  从中抽取容量为5的样本 $(X_1,  X_2,  X_3,  X_4,  X_5)$,  求 $P{max(X_1,  X_2,  X_3,  X_4,  X_5) >15}$ ．
>
> **解** $P{max(X_1,  X_2,  X_3,  X_4,  X_5) > 15} = 1- P{max(X_1,  X_2,  X_3,  X_4,  X_5) \leq 15} = 1- P{X_1 \leq 15,  X_2 \leq 15,  ...,  X_5 \leq 15} = 1- P \set{X_1 \leq 15} P \set{X_2 \leq 15} \cdots P \set{X_5 \leq 15} = 1- \varPhi ^5 (\frac{15-12}{2}) = 1- \varPhi ^5 (1.5) \approx 0.2923$
>
> > 需要查表

### 6.2 样本的数字特征

#### 6.2.1 总体矩
- 称 $m_k = E(X ^k )$ (假设存在)为总体 $X$ 的 $k$ 阶原点矩
- 称 $\mu _k = E[X - E(X )] ^k$ 为 $X$ 的 $k$ 阶中心矩
- 特别地,  $m_1 = E(X ),  \mu _2 = D(X )$．

> 总体矩是一个常数．

#### 6.2.2 样本矩

设 $X_1 ,  X_2 ,  ...,  X_n$ 是总体 $X$ 的一样本,
- 称 $\bar{X} = \frac{1}{n} \sum _{i=1} ^n X_i$ 为样本均值,
- $S ^2 = \frac{1}{n-1} \sum _{i=1} ^n (X_i - \bar{X} ) ^2$ 为样本方差．
- 而称 $A_k = \frac{1}{n} \sum _{i=1} ^n X_i ^k$ 为样本 $k$ 阶原点矩,
- 称 $B_k = \frac{1}{n} \sum _{i=1} ^n (X_i - \bar{X} ) ^k$ 为样本 $k$ 阶中心矩．
- 特别地,  $A_1 = \bar{X},  B_2 = \frac{n-1}{n} S ^2$
- $B_2$ 由于和 $S ^2$ 很接近,  经常记为  $\tilde{S} ^2$

> **样本矩**
>
> 从某班数学期末考试成绩中,  随机抽取10名同学的成绩分别为100,  85,  70,  65,  90,  95,  63,  50,  77,  86．试写出总体,  样本,  样本容量,  样本值；写出样本的经验分布函数；
>
> 求样本均值,  样本方差及样本二阶中心矩的观测值．
>
> **解**
>
> - 总体：该班数学期末考试成绩 X
>
> - 样本：$X_1 ,  X_2 ,  ...,  X_{10} $
>
> - 样本容量：n = 10
>
> - 样本值：100,  85,  70,  65,  90,  95,  63,  50,  77,  86．
>
> ---
>
> 将样本观测值 $x_1 ,  x_2 ,  ...,  x_{10}$ 按照从小到大的顺序排列为 50,  63,  65,  70,  77,  85,  86,  90,  95,  100 则样本的经验分布函数为
>
> $$
>
> F_{10} (x) =
>
> \begin{cases}
>
> 0 , \space x < 50 \
>
> \frac{1}{10} , \space 50 \le x < 63 \
>
> \frac{2}{10} , \space 63 \le x < 65 \
>
> \vdots \
>
> 0 , \space 其他
>
> \end{cases}
>
> $$
>
> > 经验分布函数类似于直方图, 落在每一段的样本要均分
>
> ---
>
> - 样本均值 $\bar{x} = \frac{1}{n} \sum x_i = \frac{1}{10} (50 + 63 +...+100) = 78.1$
>
> - 样本方差 $S^2 = \frac{1}{n-1} \sum (x_i - \bar{x})^2 = \frac{1}{9} [(-28.1)^2 + \cdots + 21.9^2 ] = 252.54$
>
> - 样本二阶中心矩 $b_2 = \frac{1}{n} \sum(x_i - \bar(x))^2 = \frac{1}{10} [(-28.1)^2 + \cdots + 21.9^2 ] = 227.29．$

### 6.3 抽样分布

#### 6.3.1 正态分布 $U \sim N(0, 1)$

> **inline end**
>
> [![正态分布.png](https://s2.loli.net/2025/05/09/U91ThMJHEIWQ2be.png)](https://s2.loli.net/2025/05/09/U91ThMJHEIWQ2be.png)

$$
f (x) = \frac{1}{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}} \space ,  \space x \in \R
$$

-

设 $X_1 ,  X _2,  ...,  X_n$ 是来自总体 $N(\mu,  \sigma ^2)$ 的一个样本,  $\bar{X} = \frac{1}{n} \sum _{i=1} ^n X_i$ 为样本均值,  则 $\bar{X} \sim N(\mu,  \frac{\sigma ^2}{n})$ ,  从而可得统计量 $U = \frac{\bar{X} - \mu}{\sigma} \sqrt{n} \sim N(0, 1)$

-

设 $X_1 ,  X _2,  ...,  X_m$  和 $Y_1 ,  Y _2,  ...,  Y_n$  分别为来自正态总体 $N(\mu _1,  \sigma _1 ^2)$ 和 $N(\mu _2,  \sigma _2 ^2)$ 的两个样本,  且总体 $X,  Y$ 相互独立,  则

$$

U = \frac{(\bar{X} - \bar{Y}) - (\mu _1 - \mu _2)}{\sqrt{\frac{\sigma _1 ^2}{m} + \frac{\sigma _2 ^2}{n}}} \sim N(0, 1)

$$

其中 $\bar{X} = \frac{1}{m} \sum _{i=1} ^m X_i \space,  \bar{Y} = \frac{1}{n} \sum _{i=1} ^n Y_i$

#### 6.3.2 $\chi ^2$ 分布 $\chi ^2 \sim \chi ^2 (n)$

> **inline end**
>
> [![k.webp](https://s2.loli.net/2025/06/08/CbAQR8xnWoY2zpE.webp)](https://s2.loli.net/2025/06/08/CbAQR8xnWoY2zpE.webp)

**定义** 设 $X _1,  X _2,  ...,  X_n$ 相互独立且均服从 $N(0,  1)$,  则称统计量 $\chi ^2 = X _1 ^2 +...+ X_n ^2$ 服从自由度为 $n$ 的 $\chi ^2$ 分布,  记作 $\chi ^2 \sim \chi ^2 (n)$

> **$\chi ^2$ 分布的性质**
>
> - 若 $\chi ^2 \sim \chi ^2 (n)$,  则 $E( \chi ^2) = n$,   $D( \chi ^2) = 2n$
>
> - 设 $\chi _1 ^2 \sim \chi ^2(n_1 ),   \chi _2 ^2 \sim \chi ^2 (n_2)$,  且 $\chi _1 ^2,  \chi _2 ^2$ 相互独立,  则有 $\chi _1 ^2 + \chi _2 ^2 \sim \chi ^2(n_1 + n_2 )$． (可加性)

-

设 $X_1 ,  X _2,  ...,  X_n$ 是来自总体 $N(\mu,  \sigma ^2)$的一个样本,  则统计量

$$

\chi ^2 = \frac{1}{\sigma ^2} \sum _{i=1} ^n (X_i - \mu) ^2 \sim \chi ^2 (n)

$$

-

设 $X_1 ,  X _2,  ...,  X_n$ 是来自总体 $N(\mu,  \sigma ^2)$的一个样本,  则样本均值$\bar{X}$与样本方差 $S^2$ 相互独立,  且统计量

$$

\frac{(n-1) S^2}{\sigma ^2} = \frac{1}{\sigma ^2} \sum _{i=1} ^n (X_i - \mu) ^2 \sim \chi ^2 (n-1)

$$

#### 6.3.3 $t$ 分布 (学生 $t$ 分布) $T \sim t(n)$

> **inline end**
>
> [![t.webp](https://s2.loli.net/2025/06/08/dKYBvRqUOMwQDt6.webp)](https://s2.loli.net/2025/06/08/dKYBvRqUOMwQDt6.webp)

**定义** 设 $X \sim N(0,  1),  Y \sim \chi ^2 (n)$,  且 $X$ 与 $Y$ 相互独立,  则称统计量

$$
T = \frac{X}{\sqrt{\frac{Y}{n}}} = \frac{X}{\sqrt{Y}} \sqrt{n}
$$

服从自由度为 $n$ 的 $t$ 分布,  记作 $T \sim t(n)$．

> **$t$ 分布的性质**
>
> - $f_t (x)$ 关于 $y$ 轴对称
>
> - 当 $n \to \infty$ 时,  $t$ 分布 $\to N(0,  1)$

-

设 $X_1 ,  X _2,  ...,  X_n$ 是来自总体 $N(\mu,  \sigma ^2)$的一个样本,  则统计量

    -

$T = \frac{\bar{X} - \mu}{S} \sqrt{n} \sim t(n-1)$ 学生 $t$ 分布

> 其中 $S ^2 = \frac{1}{n-1} \sum _{i=1} ^n (X_i - \bar{X} ) ^2$

    -

$U = \frac{\bar{X} - \mu}{\sigma} \sqrt{n} \sim N(0, 1)$  正态分布

-

设 $X_1 ,  X _2,  ...,  X_n$  和 $Y_1 ,  Y _2,  ...,  Y_n$  分别为来自正态总体 $N(\mu _1,  \sigma ^2)$ 和 $N(\mu _2,  \sigma ^2)$ 的两个样本,  且总体 $X,  Y$ 相互独立,  则

$$

T = \frac{(\bar{X} - \bar{Y}) - (\mu _1 - \mu _2)}{\sqrt{\frac{S_w ^2}{m} + \frac{S_w ^2}{n}}} \sim t(m+n-2) \space \text{学生t分布} \

\space \

U = \frac{(\bar{X} - \bar{Y}) - (\mu _1 - \mu _2)}{\sqrt{\frac{\sigma _1 ^2}{m} + \frac{\sigma _2 ^2}{n}}} \sim N(0, 1) \space \text{正态分布}

$$

其中

$$

S_1 ^2 = \frac{1}{m-1} \sum _{i=1} ^m (X_i - \bar{X} ) ^2 \

\space \

S_2 ^2 = \frac{1}{n-1} \sum _{j=1} ^n (Y_j - \bar{Y} ) ^2 \

\space \

S_w ^2 = \frac{(m-1) S_1 ^2 + (n-1) S_2 ^2}{m+n-2} \space \text{复合样本方差}

$$

#### 6.3.4 $F$ 分布 $F \sim F(m,  n)$

> **inline end**
>
> [![f.webp](https://s2.loli.net/2025/06/08/d9khm8P2zreZXID.webp)](https://s2.loli.net/2025/06/08/d9khm8P2zreZXID.webp)

**定义** 设 $X \sim \chi ^2 (m)$,  $Y \sim \chi ^2 (n)$,  且 $X$ 与 $Y$ 相互独立,  则称统计量

$$
F = \frac{X/m}{Y/n}
$$

服从第一自由度为 $m$,  第二自由度为 $n$ 的 $F$ 分布,  记作 $F \sim F(m,  n)$

> **$F$ 分布的性质**
>
> - 若 $F \sim F(m,  n)$,  则$\frac{1}{F} \sim F(n,  m)$
>
> - 若 $T \sim t(n)$,  则 $T ^2 \sim F(1,  n)$

-

设 $X_1 ,  X _2,  ...,  X_n$  和 $Y_1 ,  Y _2,  ...,  Y_n$  分别为来自正态总体 $N(\mu _1,  \sigma _1^2)$ 和 $N(\mu _2,  \sigma _2^2)$ 的两个样本,  且总体 $X,  Y$ 相互独立,  则

$$

F = \frac{S_1 ^2 / S_2 ^2}{\sigma _1 ^2 / \sigma _2 ^2} \sim F(m-1,  n-1)

$$

-

统计量

$$

F = \frac{\bar{S}_1 ^2 / \bar{S}_2 ^2}{\sigma _1 ^2 / \sigma _2 ^2} \sim F(m,  n)

$$

其中

$$

\bar{S}_1 ^2 = \frac{1}{m} \sum _{i=1} ^m (X_i - \mu _1 ) ^2 \

\space \

\bar{S}_2 ^2 = \frac{1}{n} \sum _{j=1} ^n (Y_j - \mu _2 ) ^2

$$

#### 6.3.5 分位数

> **inline end "常用分布的分位数图示"**
>
> [![img1.png](https://s2.loli.net/2025/05/10/zWaw5cB2I1bUH4h.png)](https://s2.loli.net/2025/05/10/zWaw5cB2I1bUH4h.png)
>
> [![img2.png](https://s2.loli.net/2025/05/10/KyXGHahqdtTglW6.png)](https://s2.loli.net/2025/05/10/KyXGHahqdtTglW6.png)

**定义** 设 $X \sim F(x),  \alpha \in(0,  1)$为一常数,  若对于某一 实数 $x *{\alpha}$ 满足 $P{X \leq x*{\alpha} }  = F(x_{\alpha} ) = \alpha$ ,  则称 $x_{\alpha}$ 为 $X$ 的下侧 $\alpha$ 分位数．

**常用分布的分位数**

-

$N (0,  1)$的下侧 $\alpha$ 分位数 $u_{\alpha}$ 满足

$P {U \leq u_{\alpha} } = \int _{- \infty} ^{u _{\alpha}} \varphi(x)dx = \alpha$

> 由对称性 $-u_{\alpha} = u_{1 - \alpha}$

-

$\chi ^2(n)$的下侧 $\alpha$ 分位数 $\chi ^2_{\alpha} (n)$ 满足

$P { \chi ^2 \leq \chi ^2_{\alpha} (n) } = \alpha$

-

$t(n)$的下侧 $\alpha$ 分位数 $t_{\alpha} (n)$ 满足

$P { t \leq t_{\alpha} (n) } = \alpha$

> 由对称性 $-t_{\alpha} (n) = t_{1 - \alpha} (n)$

-

$F(m,  n)$的下侧 $\alpha$ 分位数 $F_{\alpha} (m, n)$ 满足
    - $P { F \leq F_{\alpha} (m, n) } = \alpha$
    - $F_{\alpha} (m, n) = \frac{1}{F_{1 - \alpha} (n, m)}$

> **分位数**
>
> 设 $X_1 ,  X_2 ,  ...,  X_{10}$ 是来自总体 $N(0,  0.3^2)$的样本,  求 $P \set{\sum _{i=1} ^{10} X_i ^2 > 1.44}$ ．
>
> **解** 因为 $\sum _{i=1} ^{10} (\frac{X_i - \mu}{\sigma})^2 = \sum _{i=1} ^{10} \frac{X_i ^2}{0.3^2} \sim \chi ^2(10)$,  所以
>
> $$
>
> P \set{\sum _{i=1} ^{10} X_i ^2 > 1.44} = P \set{\sum _{i=1} ^{10} \frac{X_i ^2}{0.3^2} > \frac{1.44}{0.3^2}} \
>
> = P \set{\chi ^2(10) > 16} = 1- P \set{\chi ^2(10) \leq 16} = 1- 0.9 = 0.1
>
> $$
>
> > 需要查表
