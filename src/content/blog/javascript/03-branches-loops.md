---
title: "分支与循环语句"
description: "JavaScript 学习笔记：变量、类型、数组、函数、对象与作用域。（JavaScript 学习笔记 · 第 3 篇）"
pubDate: 2026-10-08
tags: ["前端", "JavaScript"]
seriesId: "javascript"
seriesOrder: 3
---

### 5.1 if语句

**单分支**

```js
if (条件) {
    条件成立时执行的代码
}
```

**双分支**

```js
if (条件) {
    条件成立时执行的代码
} else {
    条件不成立时执行的代码
}
```

> **Tip**
>
> 三目运算符
>
> 三目运算符可以替代简单的if双分支语句。
>
> 语法：
>
> `条件? true时执行的代码: false时执行的代码`

**多分支**

```js
if (条件) {
    代码
} else if (条件) {
    代码
} else {
    代码
}
```

### 5.2 switch语句

```js
switch (变量名) {
    case 值1:
        代码
        break
    case 值2:
        代码
        break
    default:
        代码
        break
}
```

> **note**
>
> - 找到跟小括号里数据全等的case值，并执行里面对应的代码。若没有全等 === 的则执行default里的代码
>
> - switch case语句一般用于等值判断，不适合于区间判断（if语句）
>
> - switch case一般需要配合break关键字使用 没有break会造成case穿透

## 循环语句

### 6.1 while循环

```js
while (循环终止条件) {
    循环体
    使循环终止的代码（一般是自增自减运算）
}
```

> **循环语句三要素**
>
> - 变量起始值
>
> - 循环终止条件：当条件为true时才执行循环中的代码
>
> - 使循环终止的代码：常用自增自减运算

### 6.2 for循环

```js
for (变量起始值; 循环终止条件; 使循环终止的代码) {
    循环体
}
```

### 6.3 退出循环

`break` 语句，退出本次循环

`continue` 语句，退出整个循环语句
