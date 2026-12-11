---
title: "KaTex数学公式"
description: "在网页与 Markdown 中书写 KaTeX 数学公式的语法笔记。"
pubDate: 2025-07-31
tags: ["工具", "Markdown", "数学"]
---

✏️ `本文创建于2025-4-29`

[Katex文档](https://katex.org/docs/supported)

## 一、字母

希腊字母

| 字母 | 大写 | 小写 |
| --- | --- | --- |
| $\Alpha \alpha$ | `\Alpha` | `\alpha` |
| $\Beta \beta$ | `\Beta` | `\beta` |
| $\Gamma \varGamma \gamma \digamma$ | `\Gamma` `\varGamma` | `\gamma` `\digamma` |
| $\Delta \varDelta \delta$ | `\Delta` `\varDelta` | `\delta` |
| $\Epsilon \epsilon \varepsilon$ | `\Epsilon` | `\epsilon` `\varepsilon` |
| $\Zeta \zeta$ | `\Zeta` | `\zeta` |
| $\Eta \eta$ | `\Eta` | `\eta` |
| $\Theta \varTheta \theta \vartheta \thetasym$ | `\Theta` `\varTheta` | `\theta` `\vartheta` `\thetasym` |
| $\Iota \iota$ | `\Iota` | `\iota` |
| $\Kappa \kappa \varkappa$ | `\Kappa` | `\kappa` `\varkappa` |
| $\Lambda \varLambda \lambda$ | `\Lambda` `\varLambda` | `\lambda` |
| $\Mu \mu$ | `\Mu` | `\mu` |
| $\Nu \nu$ | `\Nu` | `\nu` |
| $\Xi \varXi \xi$ | `\Xi` `\varXi` | `\xi` |
| $\Omicron \omicron$ | `\Omicron` | `\omicron` |
| $\Pi \varPi \pi \varpi$ | `\Pi` `\varPi` | `\pi` `\varpi` |
| $\Rho \rho \varrho$ | `\Rho` | `\rho` `\varrho` |
| $\Sigma \varSigma \sigma \varsigma$ | `\Sigma` `\varSigma` | `\sigma` `\varsigma` |
| $\Tau \tau$ | `\Tau` | `\tau` |
| $\Upsilon \varUpsilon \upsilon$ | `\Upsilon` `\varUpsilon` | `\upsilon` |
| $\Phi \varPhi \phi \varphi$ | `\Phi` `\varPhi` | `\phi` `\varphi` |
| $\Chi \chi$ | `\Chi` | `\chi` |
| $\Psi \varPsi \psi$ | `\Psi` `\varPsi` | `\psi` |
| $\Omega \varOmega \omega$ | `\Omega` `\varOmega` | `\omega` |

> **其他字母**
>
> - $\imath$ `\imath`
>
> - $\jmath$ `\jmath`
>
> - $\aleph$ `\aleph`
>
> - $\alef$ `\alef`
>
> - $\alefsym$ `\alefsym`
>
> - $\beth$ `\beth`
>
> - $\gimel$ `\gimel`
>
> - $\daleth$ `\daleth`
>
> - $\eth$ `\eth`
>
> - $\nabla$ `\nabla`
>
> - $\partial$ `\partial`
>
> - $\Game$ `\Game`
>
> - $\Finv$ `\Finv`
>
> - $\cnums$ `\cnums`
>
> - $\Complex$ `\Complex`
>
> - $\ell$ `\ell`
>
> - $\hbar$ `\hbar`
>
> - $\hslash$ `\hslash`
>
> - $\Im$ `\Im`
>
> - $\image$ `\image`
>
> - $\Bbbk$ `\Bbbk`
>
> - $\N$ `\N`
>
> - $\natnums$ `\natnums`
>
> - $\R$ `\R`
>
> - $\Re$ `\Re`
>
> - $\real$ `\real`
>
> - $\reals$ `\reals`
>
> - $\Reals$ `\Reals`
>
> - $\wp$ `\wp`
>
> - $\weierp$ `\weierp`
>
> - $\Z$ `\Z`
>
> - $\text{\aa}$ `\text{\aa}`
>
> - $\text{\AA}$ `\text{\AA}`
>
> - $\text{\ae}$ `\text{\ae}`
>
> - $\text{\AE}$ `\text{\AE}`
>
> - $\text{\oe}$ `\text{\oe}`
>
> - $\text{\OE}$ `\text{\OE}`
>
> - $\text{\o}$ `\text{\o}`
>
> - $\text{\O}$ `\text{\O}`
>
> - $\text{\ss}$ `\text{\ss}`
>
> - $\text{\i}$ `\text{\i}`
>
> - $\text{\j}$ `\text{\j}`

## 二、逻辑和集合关系

| 含义 | 符号 | 代码 |
| --- | --- | --- |
| 任意 | $\forall$ | `\forall` |
| 存在 | $\exists$ | `\exists` 或 `\exist` |
| 不存在 | $\nexists$ | `\nexists` |
| 属于 | $\in$ | `\in` 或 `\isin` |
| 属于 | $\ni$ | `\ni` |
| 不属于 | $\notin$ | `\notin` |
| 不属于 | $\notni$ | `\notni` |
| 补集 | $\complement$ | `\complement` |
| 包含于 | $\subset$ | `\subset` |
| 包含 | $\supset$ | `\supset` |
|  | $\mid$ | `\mid` |
|  | $\land$ | `\land` |
|  | $\lor$ | `\lor` |
| 因为 | $\because$ | `\because` |
| 所以 | $\therefore$ | `\therefore` |
|  | $\mapsto$ | `\mapsto` |
| 趋于 | $\to$ | `\to` |
|  | $\gets$ | `\gets` |
|  | $\leftrightarrow$ | `\leftrightarrow` |
| 空集 | $\emptyset$ | `\emptyset` 或 `\empty` |
| 空集 | $\varnothing$ | `\varnothing` |
| 推出 | $\implies$ | `\implies` |
| 推出 | $\impliedby$ | `\impliedby` |
| 等价于 | $\iff$ | `\iff` |
| 非 | $\neg$ | `\neg` 或 `\lnot` |
| 交 | $\cap$ | `\cap` |
| 并 | $\cup$ | `\cup` |

集合

$\Set{x | x < 5}$ `\Set{x | x < 5}`

$\Set{x | x < \frac 1 2}$ `\Set{x | x < \frac{1}{2}}` 或 `\Set{x | x < \frac 1 2}`

## 三、运算符号

**大运算**

| 含义 | 符号 | 代码 |
| --- | --- | --- |
| 求和 | $\sum$ | `\sum` |
| 积 | $\prod$ | `\prod` |
|  | $\coprod$ | `\coprod` |
| 积分 | $\int$ | `\int` |
| 积分 | $\intop$ | `\intop` |
| 积分 | $\smallint$ | `\smallint` |
| 二重积分 | $\iint$ | `\iint` |
| 三重积分 | $\iiint$ | `\iiint` |
| 环路积分 | $\oint$ | `\oint` |
| 二重环路积分 | $\oiint$ | `\oiint` |
| 三重环路积分 | $\oiiint$ | `\oiiint` |
|  | $\bigotimes$ | `\bigotimes` |
|  | $\bigoplus$ | `\bigoplus` |
|  | $\bigodot$ | `\bigodot` |
|  | $\biguplus$ | `\biguplus` |
|  | $\bigvee$ | `\bigvee` |
|  | $\bigwedge$ | `\bigwedge` |
| 交 | $\bigcap$ | `\bigcap` |
| 并 | $\bigcup$ | `\bigcup` |
|  | $\bigsqcup$ | `\bigsqcup` |

**普通计算**

| 含义 | 符号 | 代码 |
| --- | --- | --- |
| 加 | + | 本身 |
| 减 | - | 本身 |
| 除 | $\div$ | `\div` |
| 除（斜杠） | / | 本身 |
| 叉乘 | $\times$ | `\times` |
| 点乘 | $\cdot$ 或 $\cdotp$ 或 $\centerdot$ | `\cdot` 或 `\cdotp` 或 `\centerdot` |
| 加减 | $\pm$ | `\pm` 或 `\plusmn` |
| 减加 | $\mp$ | `\mp` |

等价于 $\Longleftrightarrow$ `\Longleftrightarrow`

对立事件 $\overline{A}$ `\overline{A}`

大于等于 $\geq$ `\geq`

小于等于 $\leq$ `\leq`

不等于 $\neq$ `\neq`

无穷 $\infty$ `\infty`

服从 $\sim$ `\sim`

约等于 $\approx$ `\approx`

分布律

$$
\begin{array}{c|cccc}
X & x_1 & x_2 & \cdots & x_n \\
\hline
P & p_1 & p_2 & \cdots & p_n
\end{array}
$$

```
$$
\begin{array}{c|cccc}
X & x_1 & x_2 & \cdots & x_n \\
\hline
P & p_1 & p_2 & \cdots & p_n
\end{array}
$$
```

联合分布律

$$
\begin{array}{c|ccc}
X \backslash Y & y_1 & y_2 & \cdots & y_j & \cdots \\
\hline
x_1 & p_{11} & p_{12} & \cdots & p_{1j} & \cdots \\
x_2 & p_{21} & p_{22} & \cdots & p_{2j} & \cdots \\
\vdots & \vdots & \vdots & \vdots & \vdots & \vdots \\
x_i & p_{31} & p_{32} & \cdots & p_{3j} & \cdots \\
\vdots & \vdots & \vdots & \vdots & \vdots & \vdots \\
\end{array}
$$

```
$$
\begin{array}{c|ccc}
X \backslash Y & y_1 & y_2 & \cdots & y_j & \cdots \\
\hline
x_1 & p_{11} & p_{12} & \cdots & p_{1j} & \cdots \\
x_2 & p_{21} & p_{22} & \cdots & p_{2j} & \cdots \\
\vdots & \vdots & \vdots & \vdots & \vdots & \vdots \\
x_i & p_{31} & p_{32} & \cdots & p_{3j} & \cdots \\
\vdots & \vdots & \vdots & \vdots & \vdots & \vdots \\
\end{array}
$$
```

分段函数

$$
F(x) =
\begin{cases}
0 , \space x \le 0 \\
Ax^2 , \space0 < x \le 1 \\
1 , \space x > 1
\end{cases}
$$

```
$$
F(x) =
\begin{cases}
0 , \space x \le 0 \\
Ax^2 , \space0 < x \le 1 \\
1 , \space x > 1
\end{cases}
$$
```

$\xrightarrow{over}$

```
$\xrightarrow{over}$
```
