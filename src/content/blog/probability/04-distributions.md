---
title: "第四章 几类重要的概率分布"
description: "abstract 两点分布(伯努利分布)是特殊的二项分布."
pubDate: 2026-10-07
tags: ["数学", "概率统计"]
seriesId: "probability"
seriesOrder: 4
---

### 4.1  二项分布 $X \sim B(n,  p)$

> **abstract**
>
> 两点分布(伯努利分布)是特殊的二项分布.

#### 4.1.1 两点分布(伯努利分布)

**伯努利试验** 只有两种可能结果的试验称为伯努利试验．通常把这两个结果 $A$ 和 $\bar{A}$ 称为“成功”和“失败”．

> 任一试验均可视为只有结果 $A$ 和 $\bar{A}$ 的伯努利试验．

**两点分布** 在一次伯努利试验中,  设 $P(A) = p \space (0 < p < 1)$,  记 $X$ 为 $A$ 发生的次数,  则 $X$ 的分布律为

$$
\begin{array}{c|cc}
X & 0 & 1 \\
\hline
P & 1-p & p
\end{array}
$$

称 $X$ 服从 **伯努利分布(Bernoulli Distribution)或两点分布**,  记为$X \sim B(1,  p)$．

#### 4.1.2 二项分布

**n重伯努利试验** 将伯努利试验独立重复地进行 n 次．

> **example**
>
> 连续抛掷两枚均匀的硬币100次,  令 $X$ 表示双正面出现的次数,  则 $P \set{ X = 30 } = C_{100} ^{30} (\frac{1}{4})^{30} (1- \frac{1}{4}) ^{100-30} $

**二项分布** 在 $n$ 重伯努利试验中,  设 $P(A) = p (0 < p < 1)$,  则事件 $A$ 恰好发生 $k$ 次的概率为 $P \set{X = k} = P_n (k) = C _n ^k p^k (1- p) ^{n-k} ,  k = 0,  1,  2,  ...,  n$ ,  称 $X$ 服从参数为 $n,  p$ 的二项分布,  记为 $X \sim B(n,  p)$．

> **二项分布的数字特征**
>
> 设 $X \sim B(n,  p)$．则
>
> - $E(X ) = np$
>
> - $D(X ) = np(1- p)$

> **二项分布-有放回的抽样**
>
> 若在 M 件产品中有 N 件次品,  现进行有放回的 n 次抽样检查,  问共取得 k 件次品的概率．
>
> **解** 由于是有放回的抽样,  因此过程是 n 重伯努利试验．记 A 为“抽到次品”,  则 $P(A) = \frac{N}{M}$ ,   令 $X$ 为 n 次抽样检查中抽到的次品数,  则 $X \sim B (n, \frac{N}{M})$,由二项分布得
>
> $P \set{X = k} = C _n ^k (\frac{N}{M})^k (1- \frac{N}{M}) ^{n-k}$

#### 4.1.3 几何分布

> **几何分布**
>
> 设某批产品的次品率为p,  对该批产品做有放回的抽样检查,  直到第一次抽到一只次品为止 (在此之前抽到的全是正品),  求所抽到的产品数 X 的分布律．
>
> **解** X 的所有可能取值为1,  2,  ...,  设 $A_i$ = {抽到的第 i 个产品是正品},  则
>
> $P \set{X = k} = (1 - p)^{k - 1}p, \space k = 1, 2, 3, \cdots$
>
> > 几何分布用来描述某试验“首次成功”的概率模型．

### 4.2  泊松分布 $X \sim P(\lambda)$

**定义** 设离散型随机变量 $X$ 的分布律为 $P {X = k } = \frac{\lambda ^k}{k!} e ^{- \lambda} ,   \lambda > 0,  k = 0,  1,  2,  ...$,  则称 $X$ 服从参数为 $\lambda$ 的 **泊松分布(Poisson Distribution)**,  记为 $X \sim P(\lambda)$ ．

> **泊松分布的数字特征**
>
> 设 $X \sim P(\lambda)$,   即 $P {X = k } = \frac{\lambda ^k}{k!} e ^{- \lambda} ,   \lambda > 0,  k = 0,  1,  2,  ...$,  则
>
> - $E(X ) = \lambda$
>
> - $D(X ) = \lambda$

> **tip**
>
> - “流量”问题 (电话接到的呼叫次数,  车站来到的乘客数,  热电子辐射数等) 大都服从泊松分布；
>
> - 作为大量试验中稀有事件 (不幸事件,  意外事故,  非常见病,  自然灾害等) 发生的概率模型．

<mark>二项分布的泊松逼近</mark>

**定理** 设 $X \sim B(n,  p)$,  则当 $n \to \infty$ 时,  $X$ 近似服从 $P(\lambda)$,   即有 $C _n ^k p^k (1- p) ^{n-k} \approx \frac{\lambda ^k}{k!} e ^{- \lambda} ,   \lambda > 0,  k = 0,  1,  2,  ...$．其中 $\lambda = np$

> 当 $n$ 很大且 $p$ 很小时,  才能使近似计算的误差较小．

> **二项分布的泊松逼近**
>
> 假设儿童在注射某疫苗产生不良反应的概率为0.001,  试确定2000个儿童中有3个以及2个以上产生不良反应的概率．
>
> **解** 设 $X$ 表示注射疫苗的儿童中产生不良反应的个数,  则 $X \sim B(2000,  0.001)$,  因 $n$ 很大且 $p$ 很小,  所以由二项分布的泊松逼近得 $X \sim P(2)$
>
> $P \set{X = k} = \frac{2^k}{k!} e^{-2},  k = 0,  1,  \cdots$
>
> 故 $P \set{X = 3} = \frac{2^3}{3!} e^{-2} = 0.18045$
>
> $ P \set{X > 2} = P \set{X \ge 3} \approx \sum _{k=3} ^{+\infty} \frac{3^k}{k!} e^{-2}  = 0.32332$
>
> > 需要查表

> **二项分布的泊松逼近**
>
> 设某保险公司为社会提供一项人寿保险,  已知参保人死亡概率为0.0020,  每年需交120元保险金,  死亡时家属可领取 2 万元保险金,  现有2500人参保,  求该保险公司亏本以及年赢利不少于10万元的概率?
>
> **解** 设 $X$ 为参保人员死亡的人数,  则 $X \sim B(2500,  0.002)$ ,  由二项分布的泊松逼近 可得 $X \sim P(5)$
>
> P{公司亏本} = $P \set{X > 15} = P \set{X \ge 16} \approx \sum _{k=16} ^{+\infty} \frac{5^k}{k!} e^{-2}  = 0.00007$
>
> P{赢利不少于10万} = $P \set{X \leq 10} = 1 - P \set{X > 10} = 1 - P \set{X \ge 11} \approx 1 - \sum _{k=11} ^{+\infty} \frac{5^k}{k!} e^{-2}  = 0.9863$
>
> > 计算过程省略了通过不等式求亏损和盈利的步骤, 需要查表

### 4.3  正态分布 $X \sim N(\mu,  \sigma ^2)$

#### 4.3.1 正态分布

**定义** 若随机变量 $X$ 的概率密度函数为

$$
f (x) = \frac{1}{\sqrt{2 \pi} \sigma} e ^{\frac{-(x- \mu) ^2}{2 \sigma ^2}},  \space - \infty < x < + \infty
$$

其中 $\mu,  \sigma \space (\sigma  > 0)$ 是常数,  则称 $X$ 服从参数为 $\mu,  \sigma ^2$ 的 **正态分布(Normal Distribution)或Gauss分布**,   记为 $X \sim N(\mu,  \sigma ^2)$．

特别地,  当 $\mu = 0,  \sigma  =1$ 时,  称 $X$ 服从标准正态分布,  记为 $X \sim N(0,  1)$,  其概率密度函数、分布函数记为 $\varphi (x)$ 和 $\varPhi (x)$．

概率密度函数 $f (x) = \frac{1}{\sqrt{2 \pi} \sigma} e ^{\frac{-(x- \mu) ^2}{2 \sigma ^2}}$ 的性质：

> **inline end**
>
> [![正态分布.png](https://s2.loli.net/2025/05/09/AaodmsVkIY45lg6.png)](https://s2.loli.net/2025/05/09/AaodmsVkIY45lg6.png)
- $f (x)$ 的各阶导数均存在
- 密度曲线以 $x$ 轴为渐近线；
- $f (x)$ 关于 $x = \mu$ 对称
- $f (x)$ 在 $x = \mu$ 取得最大值 $\frac{1}{\sqrt{2 \pi} \sigma}$

> **正态分布的数字特征**
>
> 设 $X \sim N(\mu,  \sigma ^2)$,  则
>
> - $E(X ) = \mu$
>
> - $D(X ) = \sigma ^2$

> **inline end**
>
> [![标准正态分布.png](https://s2.loli.net/2025/05/09/kXftWSj4A6pYFsd.png)](https://s2.loli.net/2025/05/09/kXftWSj4A6pYFsd.png)

> **标准正态分布的计算**
>
> $\forall x > 0,  \varPhi (-x) = 1- \varPhi (x)$ , 计算时查表即可．

> **example**
>
> 设 $X \sim N(0,  1)$,  则有
>
> - $P{X \leq 2.38}  =\varPhi (2.38)= 0.991344$
>
> - $P{X < -2.38}  =\varPhi (-2.38) = 1-\varPhi (2.38) = 0.008656$
>
> - $P{-2 < X < 0}  =\varPhi (0) -\varPhi (-2) = 0.5 -[1-\varPhi (2)] = 0.47725$

#### 4.3.2 非标准正态分布的计算

将非标准正态分布转换为标准正态分布进行计算.

若 $X \sim N(\mu,  \sigma ^2)$,  则有 $Y = \frac{X - \mu}{\sigma} \sim N(0,  1)$,  从而可得

$$
P{X \leq x}  = P{\frac{X - \mu}{\sigma} \leq \frac{x - \mu}{\sigma} } \\
= P{Y \leq \frac{x - \mu}{\sigma} }= \varPhi (\frac{x - \mu}{\sigma})
$$

> **example**
>
> 设 $X \sim N(2,  9)$,  则有 $P {1 \leq X < 5 } = P {\frac{1-2}{3} \leq \frac{X-2}{3} < \frac{5-2}{3} } =\varPhi (1) -\varPhi ( - \frac{1}{3}) = 0.47064$

> **正态分布的应用**
>
> 零件的尺寸、物种的生理特征、测量误差、某地区年降雨量等绝大多数随机现象都服从正态分布．

> **有关正态分布的结论**
>
> - 若 $X \sim N(\mu ,  \sigma ^2)$,  则对任意常数$a ,  b$ 有 $aX + b \sim N(a \mu + b ,  a ^2 \sigma ^2)$
>
> - 若 $X \sim N(\mu _1,  \sigma _1 ^2),  Y \sim N(\mu _2,  \sigma _2 ^2)$,  且 $X$ 与 $Y$ 独立,  则 $X \pm Y \sim N(\mu _1 \pm \mu _2 ,  \sigma _1 ^2 + \sigma _2 ^2)$
>
> > 一般地,  n 个相互独立且服从正态分布的随机变量的线性组合仍服从正态分布

> **$3 \sigma$ 法则**
>
> 若 $X \sim N(\mu ,  \sigma ^2)$,  则
>
> - $P {\mu - \sigma \leq X \leq \mu + \sigma } = P {-1 \leq \frac{X - \mu}{\sigma} \leq 1 } = \varPhi (1) - \varPhi (-1) = 2 \varPhi (1) - 1 = 0.6826$
>
> - $P {\mu - 2 \sigma \leq X \leq \mu + 2 \sigma } = P {-2 \leq \frac{X - \mu}{\sigma} \leq 2 } = \varPhi (2) - \varPhi (-2) = 2 \varPhi (2) - 1 = 0.9545$
>
> - $P {\mu - 3 \sigma \leq X \leq \mu + 3 \sigma } = P {-3 \leq \frac{X - \mu}{\sigma} \leq 3 } = \varPhi (3) - \varPhi (-3) = 2 \varPhi (3) - 1 = 0.9973$

> **正态分布**
>
> 设 $X \sim N(0,  1),  Y \sim N(1,  2)$,  且它们相互独立,  试求 $Z = 2X + Y -1$ 的概率密度函数．
>
> **解** 因 Z 也服从正态分布,  故只需确定 Z 的期望和方差即可求出 Z 的概率密度函数．
>
> - $E(Z) = 2E(X ) + E(Y ) -1 = 2 \times  0 +1-1 = 0$
>
> - $D(Z) = 2^2 D(X ) + D(Y ) = 2^2  \times 1+ 2 = 6$
>
> 所以 Z 的概率密度函数为
>
> $$
>
> f (x) = \frac{1}{\sqrt{2 \pi} \sqrt{6}} e ^{- \frac{x^2}{12}},  \space Z \in \R
>
> $$

> **正态分布**
>
> 公共汽车车门高度是按男子与车门顶碰头机率在0.01以下设计,  设男子身高 $X \sim N(170,  6^2)$ (单位cm),  试确定车门高度．
>
> **解** 设车门高度为 x cm,  则 $P{X > x}  < 0.01$ 即 $P{X \leq x}  > 0.99$
>
> $P \set{X \leq x} = P \set{\frac{X - 170}{6} \le \frac{x - 170}{6}} = \varPhi (\frac{x - 170}{6})  > 0.99$
>
> 查表得 $\varPhi (2.33) = 0.9901 > 0.99$ 则 $\frac{x - 170}{6} = 2.33$
>
> 解得 $x =183.98cm$

### 4.4  二维正态分布 $(X ,  Y ) \sim N(\mu _1 ,  \mu _2 ；\sigma _1 ^2,  \sigma _2 ^2；\rho)$

**定义** 若二维随机变量 $(X ,  Y )$的联合概率密度函数为

$$
f(x,  y) = \frac{1}{2 \pi \sigma _1 \sigma_2 \sqrt{1- \rho ^2}} \exp {(-\frac{1}{2(1-\rho^2)}[(\frac{x-\mu_1}{\sigma_1})^2 - 2\rho(\frac{x-\mu_1}{\sigma_1})(\frac{y-\mu_2}{\sigma_2}) + (\frac{y-\mu_2}{\sigma_2})^2] }
$$

> **inline end**
>
> [![n.webp](https://s2.loli.net/2025/06/08/gBpC8lHYcFJh4mn.webp)](https://s2.loli.net/2025/06/08/gBpC8lHYcFJh4mn.webp)

其中 $\mu ,  \mu ,  \sigma  ,  \sigma  ,  \rho$ 为常数,  并且有 $\sigma _1 > 0,  \sigma _2 > 0,  | \rho |<1$,  则称 $(X ,  Y )$ 服从二维正态分布,   记为 $(X ,  Y ) \sim N(\mu _1 ,  \mu _2 ；\sigma _1 ^2,  \sigma _2 ^2；\rho)$

**定理** 若 $(X ,  Y ) \sim N(\mu _1 ,  \mu _2 ；\sigma _1 ^2,  \sigma _2 ^2；\rho)$,  则有
- $E(X ) = \mu _1,  D(X ) = \sigma _1 ^2$
- $E(Y ) = \mu  _2,  D(Y ) = \sigma _2 ^2$
- $Cov(X ,  Y ) = \rho \sigma _1 \sigma _2 ,  \rho _{XY} = \rho$
- $X \sim N(\mu _1,  \sigma _1  ^2),  Y \sim N(\mu _2,  \sigma _2 ^2)$
- 如果 $X$ 与 $Y$ 相互独立 $\implies \rho = 0$

> $(X ,  Y )$服从二维正态分布的充要条件是 $X$ 与 $Y$ 的任一线性组合服从一维正态分布．

> **二维正态分布**
>
> 已知随机变量 $X$ 和 $Y$ 分别服从正态分布 $N(1,  3^2)$ 和 $N(0,  4^2)$ ,  且 $X$ 与 $Y$ 的相关系数 $\rho _{\tiny XY} = - \frac{1}{2}$ ,  设 $Z = \frac{1}{3} X + \frac{1}{2} Y$,  求： $Z$ 的数学期望 $E(Z)$ 和方差 $D(Z)$ ； $X$ 与 $Z$ 的相关系数 $\rho _{\tiny XZ}$
>
> **解** 由已知得 $E(X ) = 1,  D(X ) = 3^2 ,  E(Y ) = 0 ,  D(Y ) = 4^2 $
>
> $Cov(X ,  Y ) = \rho {\tiny XY} \sqrt{D(X )} \sqrt{D(Y )} = - \frac{1}{2} \times 3 \times  4 = -6$
>
> - $E(Z) = E(\frac{1}{3} X + \frac{1}{2}Y) = \frac{1}{3} E(X ) + \frac{1}{2} E(Y ) = \frac{1}{3} \times 1 + \frac{1}{2} \times 0 = \frac{1}{3}$
>
> - $D(Z) = D(\frac{1}{3} X + \frac{1}{2}Y) + 2 Cov(\frac{1}{3}X \cdot \frac{1}{2}Y) = \frac{1}{9} D(X ) + \frac{1}{4} D(Y ) + 2 \cdot \frac{1}{3} \cdot \frac{1}{2} Cov(X, Y) = \frac{1}{9} \times 9 + \frac{1}{4} \times 16 + 2 \cdot \frac{1}{3} \cdot \frac{1}{2} \cdot (-6) = 3$
>
> - $Cov(X ,  Z) = Cov (X ,  \frac{1}{3} X + \frac{1}{2}Y) = \frac{1}{3} Cov(X ,  X ) + \frac{1}{2}Cov(X ,  Y ) = \frac{1}{3} D(X ) + \frac{1}{2} Cov(X ,  Y ) = 0$
>
> $\therefore \rho _{\tiny XZ} = 0$

### 4.5 指数分布 $X \sim E(\lambda)$ 或 $X \sim Exp(\lambda)$

**定义** 若随机变量 $X$ 的概率密度函数为

$$
f(x) = \begin{cases}
\lambda e ^{- \lambda x},  \space  x \ge 0 \\
0,  \space x < 0
\end{cases}
\space , \lambda > 0
$$

则称 $X$ 为服从参数为 $\lambda$ 的指数分布,  记为 $X \sim E(\lambda)$

分布函数

$$
F(x) = \int _{- \infty} ^x \space f(t) dt = \begin{cases}
1- e ^{- \lambda x},  \space  x \ge 0 \\
0,  \space x < 0
\end{cases}
$$

> **指数分布的数字特征**
>
> 设 $X \sim E(\lambda)$,  则
>
> - $E(X ) = \frac{1}{\lambda}$
>
> - $D(X ) = \frac{1}{\lambda ^2}$

> **指数分布的应用**
>
> 电子元件的寿命,  随机服务系统中的服务时间等．

> **无记忆性 (永葆青春的分布)**
>
> 设 $X \sim E(\lambda)$,  则 $\forall t > 0,  s > 0$,  有条件概率
>
> $$
>
> P {X > s + t \space | \space X > t } = \frac{P {X > s + t }}{P {X > t }} \
>
> \space \
>
> = \frac{1 - P {X \leq s + t }}{1 - P {X \leq t }} \
>
> \space \
>
> = \frac{1 - [1 - e ^{- \lambda (s + t)}]}{1 - (1 - e ^{- \lambda t})} = e ^{- \lambda s}
>
> $$
>
> > 结果与 $t$ 没有关系,  即再活多少年的概率是一样的．

> **指数分布**
>
> 设打电话所用的时间 $X \sim E(\lambda)$ 的指数分布,  且打一次电话平均用时为5分钟,  求一次通话用时在5-10分钟的概率．
>
> **解** 因为 $X \sim E(\lambda)$,  而 $E(X ) = \frac{1}{\lambda} = 5$,  所以 $X \sim E(\frac{1}{5})$ ,  则 X 的密度函数为
>
> $$
>
> f(x) = \begin{cases}
>
> \frac{1}{5} e ^{- \frac{x}{5}},  \space  x \ge 0 \
>
> 0,  \space x < 0
>
> \end{cases}
>
> $$
>
> $P \set{5 \leq X \leq 10} = \int _5 ^{10} \frac{1}{5} e ^{- \frac{x}{5}} dx = 0.2326$

### 4.6 均匀分布 $X \sim U[a,  b]$

**定义** 若随机变量 $X$ 的概率密度函数为

$$
f (x) = \begin{cases}
\frac{1}{b - a},  \space a \leq x \leq b \\
0,  \space 其他
\end{cases}
\space , a < b
$$

则称 $X$ 在区间 $[a,  b]$ 上服从均匀分布,   记为 $X \sim U[a,  b]$．

> **均匀分布的数字特征**
>
> 设 $X \sim U[a,  b]$．则
>
> - $E(X ) = \frac{a + b}{2}$
>
> - $D(X ) = \frac{(b - a) ^2}{12}$

> **均匀分布应用**
>
> 四舍五入造成的误差,  计算机产生的随机数等．

> **均匀分布**
>
> 设随机变量 $X \sim  E(2)$ 的指数分布,  证明随机变量 $Y = 1- e^{-2X}$ 在区间 [0,  1] 上服从均匀分布．
>
> **解** X 的概率密度函数为
>
> $$
>
> f(x) = \begin{cases}
>
> 2 e ^{- 2x},  \space  x \ge 0 \
>
> 0,  \space x < 0
>
> \end{cases}
>
> $$
>
> $Y$ 的分布函数为
>
> $$
>
> F_Y ( y) = P \set{Y \leq y} = P \set{1- e^{-2X} \leq y} \
>
> \begin{cases}
>
> P(\empty) = 0,  \space  y < 0 \
>
> P \set{X \le - \frac{1}{2}ln(1-y)} = y,  \space  y \le 1 \
>
> P(\varOmega) = 1,  \space y > 1
>
> \end{cases}
>
> $$
>
> 求导得到概率密度函数,服从均匀分布

### 4.7  二维均匀分布

**定义** 设$D$是平面上的一个有界区域,  其面积为$A$,  若二维随机变量$(X ,  Y )$ 的联合概率密度函数为

$$
f (x,  y) = \begin{cases}
\frac{1}{A},  (x ,  y ) \in D \\
0,  (x ,  y ) \notin D
\end{cases}
$$

则称 $(X ,  Y )$在 $D$ 上服从二维均匀分布．

例如,  矩形区域上的均匀分布,  其概率密度函数为

$$
f (x,  y) = \begin{cases}
\frac{1}{(b-a)(d-c)},  a \le x \le b,  \space c \le y \le d \\
0,  其他
\end{cases}
$$

> **二维均匀分布**
>
> 设二维随机变量 $(X ,  Y )$ 在圆域 $x^2 + y^2 \leq r^2$ 上服从二维均匀分布, 求 X 与Y 的相关系数 $\rho _{\tiny XY}$ ；问 X 与Y 是否相互独立．
>
> **解** (X ,  Y )的联合概率密度函数为
>
> $$
>
> f (x,  y) = \begin{cases}
>
> \frac{1}{\pi r^2},  x^2 + y^2 \leq r^2 \
>
> 0,  其他
>
> \end{cases}
>
> $$
>
> 记 $D: \space x^2 + y^2 \leq r^2$
>
> - $E(X ) = \iint _D x \cdot \frac{1}{\pi r^2}  dxdy = 0$
>
> - $E(Y ) = \iint _D y \cdot \frac{1}{\pi r^2}  dxdy = 0$
>
> - $E(XY ) = \iint _D  xy \cdot \frac{1}{\pi r^2}  dxdy = 0$
>
> $\therefore Cov(X ,  Y ) = E(XY ) - E(X )E(Y ) = 0 \implies \rho _{\tiny XY} = 0$
>
> ---
>
> $f_X (x) = \int _{- \infty} ^{+ \infty} f (x,  y)dy$
>
> -
>
> 当 $|x| > r$ 时,  $f_X (x) = 0$
>
> -
>
> 当 $|x| \leq r$ 时,
>
> $$
>
> f_X (x) = \int _{- \sqrt{r^2 - x^2}} ^{+ \sqrt{r^2 - x^2}} \frac{1}{\pi r^2} dy = \frac{2}{\pi r^2} \sqrt{r^2 - x^2}
>
> $$
>
> $$
>
> \therefore
>
> f_X(x) =
>
> \begin{cases}
>
> \frac{2}{\pi r^2} \sqrt{r^2 - x^2} , \space |x| \le r \
>
> 0 , \space |x| > r
>
> \end{cases}
>
> $$
>
> 同理
>
> $$
>
> f_Y(y) =
>
> \begin{cases}
>
> \frac{2}{\pi r^2} \sqrt{r^2 - y^2} , \space |y| \le r \
>
> 0 , \space |y| > r
>
> \end{cases}
>
> $$
>
> $$
>
> f(x,y) =
>
> \begin{cases}
>
> \frac{1}{\pi r^2} , x^2 + y^2 \le r^2 \
>
> 0 , \space 其他
>
> \end{cases}
>
> $$
>
> $\therefore f(x,y) \not = f_X(x) f_Y(y)$
>
> $\therefore X$ 与 $Y$ 不相互独立
