---
title: "第五章 基本极限定理"
description: "abstract 频率的稳定性, 用频率代替概率的科学性． 用来阐明大量随机现象平均结果的稳定性的一系列定理称为大数定律．"
pubDate: 2026-10-07
tags: ["数学", "概率统计"]
seriesId: "probability"
seriesOrder: 5
---

### 5.1 切比雪夫不等式与大数定律

> **abstract**
>
> - 频率的稳定性,  用频率代替概率的科学性．
>
> - 用来阐明大量随机现象平均结果的稳定性的一系列定理称为大数定律．

#### 5.1.1 切比雪夫不等式

设 $X$ 的数学期望 $E(X ) = \mu$ ,  方差 $D(X ) = \sigma ^2 < \infty$ ,  则 $\forall \varepsilon > 0$ ,  有
- $P{| \space X - \mu \space | \ge \varepsilon } \le \frac{\sigma ^2}{\varepsilon ^2}$
- $P{| \space X - \mu \space | < \varepsilon } \ge 1- \frac{\sigma ^2}{\varepsilon ^2}$

> 切比雪夫不等式常用来在 $E(X )$ 和 $D(X )$ 已知时,   对事件 $P{| \space X - E(X) \space | < \varepsilon }$ 发生的概率进行估计．

> **切比雪夫不等式**
>
> 已知我校有1万盏电灯,  夜晚每一盏灯开灯的概率均为0.8,  且它们开关与否相互独立,  试用切比雪夫不等式估计夜晚同时开灯 7800-8200 盏之间的概率．
>
> **解** 设 X 表示夜晚开灯数,  则 $X \sim B(10000,  0.8)$,  则 $E(X ) = 8000,
>
> D(X ) = 1600$,  则由切比雪夫不等式知
>
> $P \set{7800 < X < 8200}= P \set{|X - 8000| < 200} \ge 1 - \frac{1600}{200^2} = 0.96 $
>
> > 这个概率说明只需供应8200盏灯的电力就能以相当大的概率保证这1万盏灯的正常使用

#### 5.1.2 切比雪夫大数定律

设相互独立的随机变量 $X_1 ,  X_2 ,  ...,  X_n ,  ...$ 具有有限的期望和方差,  若$\exists$ 常数 $C$ 使 $D(X_i ) \leq C$ ,  则 $\forall \varepsilon  > 0$,  有

$$
\lim_{n \to \infty} P{|\space \frac{1}{n} \sum_{i=1}^n X_i - E(\frac{1}{n} \sum _{i=1}^n X_i) \space | < \varepsilon } = 1
$$

即

$$
\frac{1}{n} \sum_{i=1}^n X_i \xrightarrow{p}  E(\frac{1}{n} \sum _{i=1}^n X_i) \space (n \to \infty)
$$

**推论** 设相互独立的随机变量 $X_1 ,  X_2 ,  ...,  X_n ,  ...$ 服从相同的分布,  且 $E(X ) = \mu ,  D(X ) = \sigma ^2,  i = 1,  2,  ...$,  则有

$$
\frac{1}{n} \sum_{i=1}^n X_i \xrightarrow{p}  \mu \space (n \to \infty)
$$

> **note**
>
> 该结论的实际意义在于,  为了减少测量的随机误差,  常常用测量的平均值来代替真实值,  即
>
> $$
>
> \frac{1}{n} \sum_{i=1}^n X_i \approx \mu
>
> $$

#### 5.1.3 伯努利大数定律 (切比雪夫大数定律推论的特殊形式)

设 $u_n$ 是 $n$ 重伯努利试验中事件$A$发生的次数,  且 $P(A) = p$ ,  则有

$$
\frac{u_n}{n} \xrightarrow{p}  p \space (n \to \infty) \\
\space \\
\frac{u_n}{n} = \frac{1}{n} \sum_{i=1}^n X_i \space ,  \space X_i \sim B(n,  p)
$$

> 该结论的实际意义在于,  当试验次数很大时,  便可以用事件发生的频率来代替其概率．

#### 5.1.4 辛钦大数定律

设相互独立的随机变量 $X_1 ,  X_2 ,  ...,  X_n ,  ...$ 服从相同的分布,  且 $E(X_i ) = \mu \space,  i = 1,  2,  ...$,  则有

$$
\frac{1}{n} \sum_{i=1}^n X_i \xrightarrow{p}  \mu \space (n \to \infty)
$$

> 辛钦大数定律要求同分布但并不要求方差存在．

### 5.2 中心极限定理

> **abstract**
>
> 若一个量受到大量独立的随机因素综合影响,  而每一因素在总影响中所起的作用并不大,  则这个量通常近似服从正态分布．

#### 5.2.1 独立同分布的中心极限定理

**Levy-Lindeberg中心极限定理** 设相互独立的随机变量 $X_1 ,  X_2 ,  ...,  X_n ,  ...$ 服从相同的分布,  且 $E(X ) = \mu ,  D(X ) = \sigma ^2 (\sigma  > 0)$,  则$\forall x \in \R$,  有

$$
\lim_{n \to \infty} P{ \frac{\sum _{i=1}^n X_i - n \mu}{\sqrt{n} \sigma} \le x } = \varPhi (x)
$$

即

$$
\frac{\sum _{i=1}^n X_i - n \mu}{\sqrt{n} \sigma} \sim  N(0,  1) \space (n \to \infty) \\
\\
\sum _{i=1}^n X_i \sim  N(n \mu,  n \sigma ^2) \space (n \to \infty)
$$

> **独立同分布的中心极限定理**
>
> 设某食品用机器装袋,  每袋净重的期望为100g,  标准差为4g, 一箱装100袋,  求一箱净重大于10100g的概率．
>
> **解** 设$ X_i$ 表示第 i 袋食品的净重,  则 $X_1 ,  X_2 ,  ...,  X_{100}$ 独立同分布,  且 $E(X_i ) = 100,  D(X_i ) = 16$,  而一箱净重 $X = \sum _{i=1} ^{100} X_i$
>
> 由独立同分布的中心极限定理可知：$\frac{X - 100 E(X_i)}{\sqrt{100}D(X_i)} \sim N(0, 1)$,  即 $\frac{X - 10000}{40} \sim N(0, 1)$
>
> 所以 $P{X > 10100}  = 1- P{X \leq 10100}  = 1- P \set{\frac{X - 10000}{40} \leq  \frac{10100 - 10000}{40}} = 1-\varPhi (2.5) = 0.0062$
>
> > 需要查表

#### 5.2.2 独立同分布的中心极限定理的特殊形式

**棣莫弗-拉普拉斯中心极限定理** 设 $u_n$ 是$n$重伯努利试验中事件$A$发生的次数,  且 $P(A) = p$,  则有

$$
\frac{u_n -np}{\sqrt{np(1-p)}} \sim N(0,  1) \space (n \to \infty)
$$

> **推论**
>
> 设 $X \sim B(n,  p)$,  当$n$比较大时,  对 $\forall a < b$ 有
>
> $$
>
> P{a < X \le b} \approx \varPhi (\frac{b -np}{\sqrt{np(1-p)}}) - \varPhi (\frac{a -np}{\sqrt{np(1-p)}})
>
> $$

> **拉普拉斯中心极限定理**
>
> 保险公司多年统计资料表明,  因被盗理赔的用户占20%,  以 X 表示100个理赔用户中因被盗理赔的个数,  试写出X 的概率分布,  并利用拉普拉斯中心极限定理,  求被盗理赔用户大于14且不多于30户的概率近似值．
>
> **解** 易知 $X \sim B(100,  0.2)$,   则 X 的分布律为
>
> $P{X = k}  = C _{100} ^k 0.2^k 0.8^{100-k} ,   k = 0,  1,  ...,  100$
>
> 已知 $n = 100,  p = 0.2, np = 20$,  由拉普拉斯中心极限定理得
>
> $P{14 < X \le 30 } \approx \varPhi (\frac{30 -20}{\sqrt{20(1-0.2)}}) - \varPhi (\frac{14 -20}{\sqrt{20(1-0.2)}}) = \varPhi(2.5) - \varPhi(-1.5) = 0.927$
>
> > 需要查表

> **拉普拉斯中心极限定理**
>
> 已知甲乙两地有A、B两种交通工具,  每天有1000人要从甲地去往乙地,  这1000人等概率的随机选择 A、B 两种工具中的其中一个,  问A、B两种交通工具上至少各准备多少个座位,  才能有99%的可能不会出现座位不够．
>
> **解** 设每种交通工具需准备 x个座位,  每天有 X 个人乘坐A交通工具
>
> 易知 $X \sim B(1000,  0.5)$,  则 $n = 1000, p = 0.5, np = 500, 1 - p = 0.5$
>
> $P{X \leq x}  = P \set{\frac{X - 500}{\sqrt{500 \times 0.5}} \le \frac{x - 500}{\sqrt{500 \times 0.5}}} = \varPhi(\frac{x - 500}{\sqrt{500 \times 0.5}}) \ge 0.99$
>
> 查表得 $\frac{x - 500}{\sqrt{500 \times 0.5}} \ge 2.33,  x \ge 536.8$,  每种交通工具需准备537个座位．
