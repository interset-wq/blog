---
title: "文件、异常与测试"
description: "打开文件 读写文件 关闭文件"
pubDate: 2026-10-08
tags: ["Python", "编程语言"]
seriesId: "python-basics"
seriesOrder: 4
---

## 七、文件操作

### 7.1 文件操作基本流程
1. 打开文件
2. 读写文件
3. 关闭文件

### 7.2 通过open函数操作文件

1.

打开文件
    - `open(file, mode, encoding)` 函数，返回文件对象，用于打开文件或创建文件
    - file参数 文件路径字符串
    - mode参数 文件访问模式
    - encoding参数 编码方式，推荐使用utf-8

mode参数的可选值
    - 'r' 只读模式（默认）
    - 'w' 覆写模式，覆盖文件原有内容，写入新内容。文件不存在时，自动创建文件
    - 'a' 追加模式，在原文件末尾写入内容。文件不存在时，自动创建文件
    - 'rb' 使用只读模式打开二进制文件（图片等）
    - 'wb' 使用覆写模式写入二进制文件
    - `+` 配合以上方法使用，在原有功能上增加同时读写功能

2.

读写文件
    - `read()`方法 读取文件内容，默认读取全部内容。传入数字可指定读取的字节长度
    - `readlines()`方法 按行读取，返回列表，如果返回的列表需要遍历，则直接遍历文件对象也可以实现这个功能，并且更高效
    - `readline()`方法 一次读取一行，此方法和 for i in open()相同，一次读取一行内容，大多数行末尾会有一个换行符
    - `write()`方法 将内容写入文件
    - `flush()`方法 刷新内容，使write()函数的内容成功写入文件
    - `write()`函数将文件内容写到缓冲区，返回写入的字符数，需要使用flush()方法或者close()方法才可以完全写入文件
    - `writelines()`方法 传入字符串列表，将此列表写入文件
    - `seek()`方法 传入数字，改变当前文件操作指针的位置，英语占一个字节，GBK编码中文占2个字节，UTF-8编码中文占3个字节

3.

关闭文件 `close()`方法

快捷操作 `with open() as f` 使用with open语句对文件操作结束后，会自动关闭文件

### 7.3 通过pathlib操作文件

1.

导入标准库 `pathlib`

```
from pathlib import Path
```

2.

创建 `Path` 对象

```
path = Path() # 传入文件路径
```

3.

对 `Path` 对象进行操作

`Path` 对象的常用方法：
    - `read_text()` 方法 读取path对象路径文件的所有内容，可选参数encoding指定读取文件使用的编码，常用utf-8
    - `write_text()` 方法 将字符串写入文件，如果指定路径的文件不存在，则会创建它，使用此方法写入时会删除文件原有内容
    - `exists()` 方法 判断文件是否存在
    - path对象可以通过str()函数转换为路径字符串

常和字符串的 `splitlines()` 方法一起使用，按行分割字符串，返回列表

## 八、异常

Python 使用称为异常（exception）的特殊对象来管理程序执行期间发生的错误。

`try except else finally`语句
- `try` 语句 可能引发异常的代码
- `except` 语句 出现异常时，不出现traceback终止程序
    - 捕获一种异常 `except NameError as e:`
    - 捕获多种异常 `except (NameError, ZeroDivisionError):`
    - 捕获所有异常 `except Exception as e:`
- `else` 语句（可选） 不出现异常继续执行的代码
- `finally` 语句（可选） 无论是否异常都要执行的代码

## 十、测试unittest/pytest

可以使用 *标准库unittest* 或 *第三方库pytest* 进行单元测试。一种最简单的测试是单元测试（unit test），用于核实函数的某个方面没有问题。测试用例（test case）是一组单元测试，这些单元测试一道核实函数在各种情况下的行为都符合要求。良好的测试用例考虑到了函数可能收到的各种输入，包含针对所有这些情况的测试。全覆盖（full coverage）测试用例包含一整套单元测试，涵盖了各种可能的函数使用方式。

使用 pytest 进行测试，会让单元测试编写起来非常简单。我们将编写一个测试函数，它会调用要测试的函数，并做出有关返回值的断言 （`assert` 语句）。如果断言正确，表示测试通过；如果断言不正确，表示测试未通过。

测试函数和测试文件必须以 `test_` 开头

几种常用的断言（类似于if语句的条件判断）：

| unittest断言 | pytest断言 | 用途 |
| --- | --- | --- |
| assertEqual(a, b) | assert a == b | 断言两个值相等 |
| assertNotEqual(a, b) | assert a != b | 断言两个值不等 |
| assertTrue(a) | assert a | 断言 a 的布尔求值为 True |
| assertFalse(a) | assert not a | 断言 a 的布尔求值为 False |
| assertIn(element, list) | assert element in list | 断言元素在列表中 |
| assertNotIn(element, list) | assert element not in list | 断言元素不在列表中 |

### 10.1 对函数进行单元测试pytest

测试文件和被测试文件要放在同一个目录下，此处都放置在 `code/08-pytest` 目录下。

#### 需要被测试的函数

`name_func.py`

```python
def get_format_name(first: str, last: str) -> str:
    """返回完整格式的姓名"""
    return first + ' ' + last
```

#### 测试函数

`test_name_func.py`

#### 运行测试

Pycharm运行测试非常简单，测试函数旁边会出现运行按钮，点击即可运行测试

通用方法：终端使用cd将当前工作目录切换到 `code/08-pytest`，输入`pytest`，回车

### 10.1 对函数进行单元测试unittest

测试文件和被测试文件要放在同一个目录下，此处都放置在 `code/08-unittest` 目录下。

#### 需要被测试的函数

`name_func.py`

#### 测试函数

`test_name_func.py`

#### 运行测试

直接运行 `test_name_func.py`

---

如果我们修改被测试函数，使它能够处理有中间名的姓名：

```python
def get_format_name(first, middle, last):
    """返回完整格式的姓名"""
    return first + ' ' + middle + ' ' + last
```

此时运行测试，测试将不会通过

测试不通过，说明我们编写的用于获取全名的函数 `name_func()` 并没有完成我们预期的行为：将只有姓和名的名字合成为全名，以及将有姓、名以及中间名的名字合成为全名。这种情况下我们应该修改 `name_func()` 这个函数，而不是修改测试。

修改后的 `name_func.py`

```python
def get_format_name(first, last, middle=''):
    """返回完整格式的姓名"""
    if middle:
        return first + ' ' + middle + ' ' + last
    else:
        return first + ' ' + last
```

此时运行测试，测试将通过。但是我们编写的测试函数只会测试只有姓和名的情况，并不会测试有中间名的情况，因此我们要添加一个用于测试含有中间名名字的测试。

### 10.2 对类进行单元测试

1.

一个需要被测试的类 `survey.py`

2.

编写测试函数 `test_survey.py`

在测试中，夹具（fixture）可帮助我们搭建测试环境。这通常意味着创建供多个测试使用的资源。在 pytest 中，要创建夹具，可编写一个使用装饰器 [@pytest](https://github.com/pytest).fixture装饰的函数。装饰器（decorator）是放在函数定义前面的指令。在运行函数前，Python将该指令应用于函数，以修改函数代码的行为。

3.

运行测试
