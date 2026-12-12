---
title: "数组 Array"
description: "使用let声明一个数组的两种方式： let myArr [元素1, 元素2, 元素3]"
pubDate: 2026-10-08
tags: ["前端", "JavaScript"]
seriesId: "javascript"
seriesOrder: 4
---

使用let声明一个数组的两种方式：
- `let myArr = [元素1, 元素2, 元素3]`
- `let myArr = new Array(元素1, 元素2, 元素3)`

和python中的列表类似，不过下标索引只支持正向索引。通过数组的 `length` 属性，可以获取数组的长度。

使用for循环遍历数组

```js
// let arr = new Array('js', 'html', 'css')
let arr = ['js', 'html', 'css']
for (let i = 0; i < arr.length; i++) {
    alert(arr[i])
}
```

> **算法——寻找数组中的最大值和最小值**
>
> 寻找数组[2, 6, 1, 77, 52, 25, 7]中的最大值和最小值。
>
> ```js
> let arr = [2, 6, 1, 77, 52, 25, 7]
> // 第一步：假设下标为0的元素就是最大值，也是最小值
> let max = arr[0]
> let min = arr[0]
> // 第二步：for循环遍历，让假定的最值依次和其他元素比较
> for (let i = 1; i < arr.length; i++) {
>     // 第三步：如果找到比假定的最大值还要大的数，将这个数假定为最大值
>     if (arr[i] > max) {
>         max = arr[i]
>     }
>     // 第三步：如果找到比假定的最小值还要小的数，将这个数假定为最小值
>     if (arr[i] < min) {
>         min = arr[i]
>     }
> }
> console.log(max) // 77
> console.log(min) // 1
> ```

操作数组：
- 重新赋值 arr[i] = 新值
- 在末尾追加元素 `arr.push('元素1', '元素2', '元素3')` 方法，在数组末尾追加一个或多个元素
- 在开头插入元素 `arr.unshift('元素1', '元素2', '元素3')` 方法，在数组开头插入一个或多个元素，返回新数组长度
- 删除元素
    - arr.pop() 删除最后一个元素，返回这个被删除的元素
    - arr.shift() 删除第一个元素，返回这个被删除的元素
    - arr.splice(start, deleteCount) 其中start参数表示开始删除位置的下标，可选参数deleteCount表示删除元素的个数，此方法从start下标开始，删除deleteCount个元素，未传入deleteCount时，删除之后的所有元素
- 排序 arr.sort() 数组元素从小到大排序，此操作会改变原数组

```js
// 默认，从小到大排序
arr.sort(function(a, b) {
    return a - b
})
// 从大到小排序
arr.sort(function(a, b) {
    return b - a
})
```

> **算法——冒泡排序**
>
> 将数组[5, 4, 3, 2, 1]中的元素按照从小到大排序：
>
> 冒泡排序依次将最大的书往右边移动，每执行一趟，就会有一个数移动到最右侧。<mark>|</mark> 右侧是已经排好了的数字。
>
> **分析：**
>
> - 原顺序 ++5++ ++4++ ++3++ ++2++ ++1++
>
> - 第0趟（需要比较4次）:
>
>     - 第0次比较 ++4++ ++5++ ++3++ ++2++ ++1++ <mark>|</mark>
>
>     - 第1次比较 ++4++ ++3++ ++5++ ++2++ ++1++ <mark>|</mark>
>
>     - 第2次比较 ++4++ ++3++ ++2++ ++5++ ++1++ <mark>|</mark>
>
>     - 第3次比较 ++4++ ++3++ ++2++ ++1++ ++5++ <mark>|</mark>
>
> - 第1趟（需要比较3次）：
>
>     - 第0次比较 ++3++ ++4++ ++2++ ++1++ <mark>|</mark> ++5++
>
>     - 第1次比较 ++3++ ++2++ ++4++ ++1++ <mark>|</mark> ++5++
>
>     - 第2次比较 ++3++ ++2++ ++1++ ++4++ <mark>|</mark> ++5++
>
> - 第2趟（需要比较2次）：
>
>     - 第0次比较 ++2++ ++3++ ++1++ <mark>|</mark> ++4++ ++5++
>
>     - 第1次比较 ++2++ ++1++ ++3++ <mark>|</mark> ++4++ ++5++
>
> - 第3趟（需要比较1次）：
>
>     - 第0次比较 ++1++ ++2++ <mark>|</mark> ++3++ ++4++ ++5++
>
> 第一步：外层for循环（趟数是4趟，需要循环4次）数组总长度arr.length是5，因此循环终止条件是arr.length-1
>
> ```
> for (let i = 0; i < arr.length-1; i++) {
>     内层for循环
> }
> ```
>
> 第二步：内层for循环（每趟需要比较的次数，需要比较 arr.length-1-趟序号 次）
>
> ```
> for (let j = 0; j < arr.length-i-1; j++) {
>     相邻两数，如果左大于右，交换两数的值
> }
> ```
>
> 第三步：交换两个数的值
>
> ```
> if (arr[j] > arr[j + 1]) {
>     let t = arr[j]
>     arr[j] = arr[j + 1]
>     arr[j + 1] = t
> }
> ```
>
> ```js
> let arr = [5, 4, 3, 2, 1]
> console.log(arr) // [5, 4, 3, 2, 1]
>
> // 将此数组元素从小到大排序
> for (let i=0; i < arr.length-1; i++) {
>     for (let j = 0; j < arr.length-i-1; j++) {
>         if (arr[j] > arr[j+1]) {
>             let t = arr[j]
>             arr[j] = arr[j+1]
>             arr[j+1] = t
>         }
>     }
> }
> console.log(arr) // [1, 2, 3, 4, 5]
> ```

> **map方法(常用)**
>
> 数组的 `.map(function (item, index) {})` 方法, 类似于python列表推导式,可以用于产生新数组. 也类似于python列表遍历的 `enumerate()` 函数,可以同时遍历数组的元素和下标(但是这种遍历方法不推荐使用,因为 `.map()` 方法是用来产生新元组的).
>
> 语法:
>
> ```js
> const arr = ['py', 'js', 'html', 'css']
> const newArr = arr.map(function (item, index) {
>     console.log(item, index) // 遍历数组,依次输出数组元素和下标
>     return item + '语言'
> })
> console.log(newArr) // ['py语言', 'js语言', 'html语言', 'css语言']
> ```

> **.join()方法**
>
> 数组的 `.join()`  可以用来将数组中的元素拼接为一个字符串, 类似于python中的 `','.join(list)` 方法,只不过js中的 `.join()` 不传参时,相当于传入了默认值 `','`
>
> ```js
> const arr = ['py', 'js', 'html', 'css']
> const newArr1 = arr.join()
> console.log(newArr1) // py,js,html,css
> const newArr2 = arr.join('')
> console.log(newArr2) // pyjshtmlcss
> ```

> **.forEach()方法**
>
> `.forEach()` 方法用于调用数组的每个元素，并将元素传递给回调函数. 这个方法没有返回值,它的作用就是遍历数组, 类似于python的`enumerate()`函数
>
> 语法:
>
> ```js
> arr.forEach(function(item, index) {
>     // 函数体
> })
>
> // 或
> arr.forEach(function(item) {
>     // 函数体
> })
> ```
>
> **Python**
>
> ```python
> mylist = ['py', 'c', 'js', 'css']
> for index, item in enumerate(mylist):
>     print(index) # 遍历下标
>     print(item) # 遍历列表
> ```
>
> **JavaScript**
>
> ```js
> const arr = ['py', 'c', 'js', 'css']
>
> // forEach可以同时遍历数组元素和下标
> arr.forEach(function(item, index) {
>     console.log(item) // 遍历数组
>     console.log(index) // 遍历下标
> })
> ```

> **.filter()方法**
>
> `.filter()` 方法创建一个新的数组，新数组中的元素是通过检查指定数组中符合条件的所有元素. 用于筛选数组符合条件的元素，并返回筛选之后元素的新数组
>
> 语法:
>
> ```js
> arr.filter(function(item, index){
>     return 筛选条件
> })
>
> // 或
> arr.filter(function(item){
>     return 筛选条件
> })
> ```
>
> 返回值：返回数组，包含了符合条件的所有元素。如果没有符合条件的元素则返回空数组. 因为返回新数组，所以不会影响原数组
>
> ```js
> const arr = [51, 2, 7, 15, 37, 20]
>
> const newArr = arr.filter(function(item, index){
>     return item > 20
> })
> console.log(newArr) // [51, 37]
> ```
