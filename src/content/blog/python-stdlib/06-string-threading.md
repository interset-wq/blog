---
title: "string 与 threading"
description: "Python 标准库常用模块：文件、参数、时间、正则与并发。（Python 标准库 · 第 6 篇）"
pubDate: 2026-10-08
tags: ["Python", "标准库"]
seriesId: "python-stdlib"
seriesOrder: 6
---

[string官方文档](https://docs.python.org/zh-cn/3.13/library/string.html#module-string)

> **abstract**
>
> string模块中的绝大多数方法已成为str数据类型的方法，使用时已没有必要导入string

-

`string.ascii_lowercase` 小写字母 'abcdefghijklmnopqrstuvwxyz'

-

`string.ascii_uppercase` 大写字母 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

-

`string.ascii_letters` 英文大小写字母 `ascii_lowercase` 和 `ascii_uppercase` 常量的拼连

-

`string.digits` 阿拉伯数字 '0123456789'

-

`string.hexdigits` 十六进制字符 '0123456789abcdefABCDEF'

-

`string.octdigits` 八进制字符 '01234567'

-

`string.whitespace` 空白字符 其中包括空格、制表、换行、回车、进纸和纵向制表符。

-

`string.punctuation` 标点符号字符，特殊符号字符

!"#$%&'()*+,-./:;<=>?@[]^_`{|}~

-

`string.printable` 可打印字符 这是 digits, ascii_letters, punctuation 和 whitespace 的总和

[threading官方文档](https://docs.python.org/zh-cn/3/library/threading.html)

## 导入threading

```
from threading import Thread
```

## 第一步：创建thread对象

Thread类：

`Thread(group, target, name, args, kwargs, daemon)`

创建thread对象时必须使用关键字参数传参，禁止使用位置参数。各参数说明如下：
- group 必须为 None或者不传入这个参数，这是一个预留的参数
- target 传入新线程需要调用的函数的函数名
- name 是线程名称。 在默认情况下，会以 "Thread-N" 的形式构造唯一名称，其中 N 为一个较小的十进制数值，或是 "Thread-N (target)" 的形式，其中 "target" 为 `target.__name__`，如果指定了 target 参数的话。
- args 传入元组，给target参数调用的函数传入位置参数
- kwargs 传入字典，给target参数调用的函数传入关键字参数
- daemon 守护线程。如果不是 None，daemon 参数将显式地设置该线程是否为守护模式。 如果是 None (默认值)，线程将继承当前线程的守护模式属性。

## 第二步：对thread对象进行操作

thread对象的属性和方法：
- `start()` 方法 开启线程，使用了此方法，thread创建的线程才会执行
- `join()` 方法 等待
