---
title: "函数：从基础到作用域"
description: "定义函数时，参数可以为空，如果有多个参数，用逗号分隔 如果定义函数时，没有设置默认值，那么此参数的默认值是undefined"
pubDate: 2026-10-08
tags: ["前端", "JavaScript"]
seriesId: "javascript"
seriesOrder: 5
---

### 8.1 具名函数

```js
function 函数名(参数) {
    函数体
    return 返回值
}
```
- 定义函数时，参数可以为空，如果有多个参数，用逗号分隔
- 如果定义函数时，没有设置默认值，那么此参数的默认值是undefined
- 函数可以不设置返回值，无返回值的函数的返回值是undefined
- 函数内部使用let声明的变量只在函数内部生效（作用域是函数内部），如果函数内外有同名的变量，先访问局部变量再访问全局变量（就近原则）

> **逻辑中断**
>
> 另一种设置函数默认值的方式：
>
> ```js
> function getSum(a, b) {
>     a = a || 0
>     b = b || 0
>     return a + b
> }
> // 相当于
> function getSum(a=0, b=0) {
>     return a + b
> }
> ```
>
> 使用且&&、或||，当满足一定条件时只让左边执行，而右边不执行。无论 && 还是 || ，运算结果都是最后被执行的表达式值，一般用在变量赋值
>
> - `&&` 左边为false就短路
>
> - `||` 左边为true就短路

> **函数命名规范**
>
> - 小驼峰命名法
>
> - 以动词开头，以下为常用动词及其含义：
>
> | 动词 | 含义 |
> | --- | --- |
> | can | 判断是否可以执行某个操作 |
> | has | 判断是否包含某个值 |
> | is | 判断是否为某个值 |
> | get | 获取某个值 |
> | set | 设置某个值 |
> | load | 加载某些数据 |

### 8.2 匿名函数

两种匿名函数：
1. 函数表达式：将匿名函数赋值给一个变量，并且通过变量名称进行调用 我们将这个称为函数表达式

```js
// 定义匿名函数
let 变量名 = function () {
    函数体
}

// 调用匿名函数
变量名()
```
2. 立即执行函数：不需要调用就能直接执行的匿名函数。多个立即执行函数之间使用分号隔开

```js
// 写法一
(function () { 函数体 })();

// 写法二
(function () { 函数体 }());
```

## 函数进阶

### 2.1 函数提升

函数提升与变量提升比较类似，是指函数在声明之前即可被调用(Python函数只能先声明再调用)。

总结：
- 函数提升能够使函数的声明调用更灵活
- 函数表达式不存在提升的现象
- 函数提升出现在相同作用域当中

```js
// JS 可以先调用函数,再声明函数
fn() // 输出结果 Hello world!

function fn() {
    console.log('Hello world!')
}
```

```js
// 函数表达式没有函数提升
// fun() // 报错 Uncaught TypeError: fun is not a function
var fun = function () {
    console.log('Hello world!')
}

fun() // 输出结果 Hello world!

// 以上代码相当于
// var fun
// // fun() // Uncaught TypeError: fun is not a function
// fun = function () {
//     console.log('Hello world!')
// }
// fun() // 输出结果 Hello world!
```

### 2.2 动态参数和剩余参数

JS 中的动态参数和剩余参数相当于 Python 中的不定长参数 `*args`

**动态参数:**

arguments 是函数内部内置的伪数组变量，它包含了调用函数时传入的所有实参

```js
function print_sum() {
    // console.log(arguments) // 返回传入实参的伪数组
    let sum = 0
    for (let i=0; i < arguments.length; i++) {
        sum += arguments[i]
    }
    console.log(sum)
}

print_sum(1, 2) // 输出结果 3
```

> **note**
>
> - `arguments` 是一个伪数组，只存在于函数中
>
> - `arguments` 的作用是动态获取函数的实参
>
> - 可以通过for循环依次得到传递过来的实参

**剩余参数:**

剩余参数允许我们将一个不定数量的参数表示为一个数组, 用法与 Python 不定长参数几乎完全相同

```js
function print_args(...other) {
    console.log(other)
}

print_args(1, 5, 6) // 输出传入实参的数组(并不是伪数组)
```

> **note**
>
> - `...` 是语法符号，置于最末函数形参之前，用于获取多余的实参, 和python中的 `*` 类似
>
> - 借助 `...` 获取的剩余实参，是个真数组
>
> - 开发中，在可以使用动态参数和剩余参数时优先使用 **剩余参数JS**

```js
let nums = [1, 2, 3]
console.log(...nums) // 输出结果 1 2 3
```

**Python**

```python
nums = [1, 2, 3]
print(*nums) # 输出结果 1 2 3
```

> **展开运算符...**
>

展开运算符(…),将一个数组进行展开, 不会修改原数组. 典型运用场景： 求数组最大值(最小值)、合并数组等

剩余参数：函数参数使用，得到真数组. 展开运算符：数组中使用，数组展开

**求数组最值**

```js
let arr = [8, 4, 6, 9, 1]
let max = Math.max(...arr)
let min = Math.min(...arr)
console.log(`数组最大值为${max}`) // 数组最大值为9
console.log(`数组最小值为${min}`) // 数组最大值为1
```

**合并数组**

```js
let arr1 = ['py', 'c', 'cpp']
let arr2 = ['html', 'css', 'js']
let arr = [...arr1, ...arr2]
console.log(arr) // ['py', 'c', 'cpp', 'html', 'css', 'js']
```

### 2.3 箭头函数

引入箭头函数的目的是更简短的函数写法并且不绑定this，箭头函数的语法比函数表达式更简洁. 使用场景：箭头函数更适用于那些本来需要匿名函数的地方

#### 2.3.1 箭头函数基本语法

**基本写法**

```js
// 普通函数
// function fn() {
//     console.log('Hello world!')
// }

// 箭头函数
const fn = () => {
    console.log('Hello world!')
}
fn() // 输出结果 Hello world!
```

**省略小括号**

只有一个参数可以省略小括号

```js
//  普通函数
// function fn(x) {
//     return x + x
// }

// 箭头函数
// const fn = (x) => {
//     return x + x
// }

// 箭头函数(只有一个参数时可以省略括号)
const fn = x => {
    return x + x
}

const result = fn(5)
console.log(result) // 输出结果 10
```

**省略return**

如果函数体只有一行代码(return语句)，可以写到一行上，并且无需写 return 直接返回值

```js
// 普通函数
// function fn(x, y) {
//     return x + y
// }

// 箭头函数
// const fn = (x, y) => {
//     return x + y
// }

// 箭头函数(函数体只用return语句时,可以省略花括号和return)
const fn = (x, y) => x + y

const result = fn(4, 7)
console.log(result) // 输出结果 11
```

**返回对象的箭头函数**

```js
// 箭头函数(返回值是对象数据类型时,要使用小括号包裹对象的花括号,用以区分函数体的花括号)
const fn = uname => ({ name: uname })

const result = fn('wq')
console.log(result) // 输出结果 {name: 'wq'}
```

> **note**
>
> - 箭头函数属于表达式函数，因此不存在函数提升
>
> - 箭头函数只有一个参数时可以省略圆括号 ()
>
> - 箭头函数函数体只有一行代码时可以省略花括号 {}，并自动做为返回值被返回
>
> - 加括号的函数体返回对象字面量表达式

#### 2.3.2 箭头函数参数

普通函数有 `arguments` 动态参数, 但是箭头函数没有 `arguments` 动态参数，有 剩余参数 `..args`

```js
// 普通函数使用动态参数
// function get_sum() {
//     let sum = 0
//     for (let i=0; i < arguments.length; i++) {
//         sum += arguments[i]
//     }
//     return sum
// }

// 普通函数使用剩余参数
// function get_sum(...args) {
//     let sum = 0
//     for (let i=0; i < args.length; i++) {
//         sum += args[i]
//     }
//     return sum
// }

// 箭头函数使用剩余参数
const get_sum = (...args) => {
    let sum = 0
    for (let i=0; i < args.length; i++) {
        sum += args[i]
    }
    return sum
}

const result = get_sum(1, 5, 9, 3)
console.log(result) // 输出结果 18
```

#### 2.3.3 箭头函数this

在箭头函数出现之前，每一个新函数根据它是被如何调用的来定义这个函数的this值， 非常令人讨厌。箭头函数不会创建自己的this,它只会从自己的作用域链的上一层沿用this

```
<button>submit</button>
<script>
    console.log(this) // 此处this指向window对象

    const fn = function() {
        console.log(this)
    }
    fn() // 普通函数this指向调用者, 此处指向window对象

    const btn = document.querySelector('button')
    btn.addEventListener('click', function() {
        console.log(this) // 事件监听,this指向DOM对象,此处指向btn对象
    })
</script>
```

```js
<button>submit</button>
<script>
    const fn = () => {
        console.log(this) // this指向window对象
    }
    fn()

    const btn = document.querySelector('button')
    btn.addEventListener('click', () => {
        console.log(this) // this指向window对象, 不指向btn对象,因此时间监听不建议使用箭头函数
    })

    const user = {
        name: 'wq',
        fn: () => {
            console.log(this) // 指向window对象
        }
    }
    user.fn()

    const superuser = {
        name: 'WQ',
        fn: function () {
            console.log(this) // 普通函数的this指向调用者,此处指向superuser对象
            const fun = () => {
                console.log(this) // 此处this指向普通函数fn()的调用者superuser对象
            }
            fun()
        }
    }
    superuser.fn()
```

在开发中使用箭头函数前需要考虑函数中 this 的值，事件回调函数使用箭头函数时，this 为全局的 window，因此DOM事件回调函数为了简便，不推荐使用箭头函数
