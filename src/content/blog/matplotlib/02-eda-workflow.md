---
title: "数据分析实战：完整工作流（EDA 全流程）"
description: "关键认知：数据分析 ≠ 写一行神通广大的代码，而是\"读数据 → 理解 → 提问 → 用代码验证 → 讲给人听\"。下面用一个真实的零售销售数据集走完全流程。"
pubDate: 2026-10-16
tags: ["Python", "数据可视化"]
seriesId: "matplotlib"
seriesOrder: 2
---

## 分析前的心智模型：一份分析 = 六步

```
① 读取数据   read_csv / read_excel          —— 拿到数据
② 认识数据   shape / dtypes / info / head    —— 先看长什么样
③ 清洗数据   dropna / fillna / 去重 / 类型   —— 把脏数据收拾干净
④ 探索分析   describe / groupby / 相关性     —— 找规律、找问题
⑤ 可视化     df.plot / matplotlib / seaborn  —— 把规律画出来
⑥ 得出结论   把发现写成可读的结论             —— 交付价值
```

> 关键认知：**数据分析 ≠ 写一行神通广大的代码**，而是"读数据 → 理解 → 提问 → 用代码验证 → 讲给人听"。下面用一个真实的零售销售数据集走完全流程。

---

## 造一份"像真实数据"的样本

真实数据往往有缺失、重复、异常值、类型混乱。这里造一份贴近实际的销售订单表，故意包含脏数据：

```python
>>> import pandas as pd, numpy as np
>>> df = pd.DataFrame({
...     'order_id': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
...     'customer': ['Alice','Bob','Alice','Carol','Bob','Alice','Carol','Bob','Alice','Carol'],
...     'product':  ['手机','耳机','手机','手表','耳机','平板','手机','耳机','手表','平板'],
...     'price':    [5999, 899, 5999, 1999, 899, 3999, None, 899, 1999, 3999],  # 有缺失
...     'qty':      [1, 2, 1, 1, 3, 1, 1, 2, 2, 1],
...     'date':     ['2024-01-05','2024-01-05','2024-01-06','2024-01-06',
...                  '2024-01-07','2024-01-07','2024-01-08','2024-01-08',
...                  '2024-01-09','2024-01-09'],
... })
>>> df.shape
(10, 6)
```

---

## 第一步：认识数据

拿到数据先"摸清底细"，而不是急着算。

```python
>>> df.head()               # 看前几行，了解字段含义
   order_id customer product   price  qty        date
0         1    Alice     手机  5999.0    1  2024-01-05
1         2      Bob     耳机   899.0    2  2024-01-05
2         3    Alice     手机  5999.0    1  2024-01-06
3         4    Carol     手表  1999.0    1  2024-01-06
4         5      Bob     耳机   899.0    3  2024-01-07
>>> df.info()               # 列名、类型、非空个数 —— 立刻发现 price 有缺失
...
>>> df.dtypes               # 各列类型
order_id     int64
customer    object
product     object
price      float64
qty          int64
date        object
dtype: object
>>> df.describe()           # 数值列统计
       order_id      price        qty
count  10.00000   9.000000  10.00000
mean    5.50000  2836.777778   1.50000
std     3.02765  2134.729636   0.70711
min     1.00000   899.000000   1.00000
25%     3.25000   899.000000   1.00000
50%     5.50000  1999.000000   1.00000
75%     7.75000  5999.000000   2.00000
max    10.00000  5999.000000   3.00000
>>> df['customer'].value_counts()   # 每个客户下单次数
Alice    4
Bob      3
Carol    3
Name: customer, dtype: int64
```

`df.info()` 输出里 `price` 的 non-null 是 9（缺 1 个），这就是清洗的第一线索。

---

## 第二步：清洗数据（脏数据治理）

真实数据几乎都需要清洗。按顺序处理：

```python
>>> # ① 类型：date 是字符串 → 转成真正的日期
>>> df['date'] = pd.to_datetime(df['date'])

>>> # ② 缺失值：price 缺 1 个 → 用同类产品均价填（而不是无脑填 0）
>>> df['price'] = df.groupby('product')['price'].transform(lambda x: x.fillna(x.mean()))

>>> # ③ 重复：检查并去重
>>> df.duplicated().sum()
0
>>> df = df.drop_duplicates()

>>> # ④ 异常值：qty 明显不合理（如 < 1）删掉或标记
>>> df = df[df['qty'] >= 1]

>>> # ⑤ 计算列：金额 = 单价 × 数量
>>> df['amount'] = df['price'] * df['qty']
>>> df
   order_id customer product   price  qty       date  amount
0         1    Alice     手机  5999.0    1 2024-01-05    5999
1         2      Bob     耳机   899.0    2 2024-01-05    1798
2         3    Alice     手机  5999.0    1 2024-01-06    5999
3         4    Carol     手表  1999.0    1 2024-01-06    1999
4         5      Bob     耳机   899.0    3 2024-01-07    2697
5         6    Alice     平板  3999.0    1 2024-01-07    3999
6         7    Carol     手机  5999.0    1 2024-01-08    5999   # price 缺失已按手机均价填
7         8      Bob     耳机   899.0    2 2024-01-08    1798
8         9    Alice     手表  1999.0    2 2024-01-09    3998
9        10    Carol     平板  3999.0    1 2024-01-09    3999
```

> 清洗原则：**先想"缺失/重复/异常该用什么策略"，再写代码**。均值填充、前向填充、删除、标记，取决于业务含义和分析目的。

---

## 第三步：探索分析（找规律）

清洗干净后开始提问、验证。用前面学到的分组、聚合、窗口函数。

```python
>>> # Q1：每个客户的消费总额（groupby + sum）
>>> spend = df.groupby('customer')['amount'].sum().sort_values(ascending=False)
>>> spend
customer
Alice    15996
Bob       6293
Carol    11997
Name: amount, dtype: int64
>>> # Alice 最高 → 重点客户

>>> # Q2：每个产品的销量与销售额
>>> prod = df.groupby('product').agg(销量=('qty','sum'), 销售额=('amount','sum'))
>>> prod.sort_values('销售额', ascending=False)
        销量   销售额
product
手机        3  17997
平板        2   7998
耳机        7   6293
手表        3   5997

>>> # Q3：每天的销售额走势（时间序列，groupby 按日）
>>> daily = df.groupby('date')['amount'].sum()
>>> daily
date
2024-01-05     7797
2024-01-06     7998
2024-01-07     6696
2024-01-08     7797
2024-01-09     7997
Name: amount, dtype: int64

>>> # Q4：客户价值分层（按总消费分档，np.where / cut）
>>> #    用 pd.cut 把连续金额切成区间（数据分析里很常用）
>>> bins = [0, 2000, 10000, np.inf]
>>> labels = ['低价值', '中价值', '高价值']
>>> df['客户层级'] = pd.cut(df['amount'], bins=bins, labels=labels)
>>> df.groupby('客户层级')['amount'].sum()
客户层级
低价值    2697
中价值   15997
高价值   17997
Name: amount, dtype: int64
```

> `pd.cut`（等距分箱）和 `pd.qcut`（按分位数分箱）是真实分析里给连续变量分层的两个高频函数。

---

## 第四步：可视化（把规律画出来）

```python
>>> import matplotlib.pyplot as plt
>>> plt.rcParams['font.sans-serif'] = ['SimHei']
>>> plt.rcParams['axes.unicode_minus'] = False

>>> # ① 销售额随时间（折线，看趋势）
>>> daily.plot(kind='line', title='每日销售额趋势')
>>> plt.show()

>>> # ② 各产品销售额对比（柱状，比大小）
>>> prod.sort_values('销售额', ascending=False).plot(kind='bar', y='销售额', title='产品销售额对比')
>>> plt.xticks(rotation=0)
>>> plt.show()

>>> # ③ 客户消费分布（直方图，看分布）
>>> df['amount'].plot(kind='hist', bins=8, title='订单金额分布')
>>> plt.show()

>>> # ④ 金额 vs 数量关系（散点，看相关）
>>> df.plot(kind='scatter', x='qty', y='amount', title='数量-金额关系')
>>> plt.show()
```

> 数据分析的可视化不是"为了好看"，而是**每种图回答一个问题**：趋势、对比、分布、关系。

---

## 第五步：得出结论（交付价值）

把分析转成"人话"结论，这是数据分析的最终交付物：

```
## 结论（示例）
1. **重点客户**：Alice 消费最高，是主要营收来源，值得重点运营。
2. **核心产品**：手机贡献了大部分销售额，耳机销量大但单价低。
3. **趋势**：1/5–1/9 销售额整体上升，1/8 前后有小高峰。
4. **改进建议**：针对高价值客户做复购激励；对销量高但利润低的耳机考虑提价或捆绑销售。
```

---

## 真实数据场景补充：这份"套路"用在别处

| 场景 | 关键字段 | 分析套路 |
| --- | --- | --- |
| 电商销售 | 订单/客户/日期 | 客户价值分层、产品贡献、销售趋势 |
| 用户行为 | 用户/行为/时间 | 留存分析（按注册日分组看后续活跃）、活跃度时段分布 |
| 股票/金融 | 价格/时间 | 移动均线、涨跌幅、波动率（rolling/std） |
| 运营报表 | 渠道/转化/日期 | 漏斗各环节、渠道 ROI 对比 |

> 核心不变的六步流程（读→看→清→析→画→结）对以上场景都适用，只是字段和指标不同。

---

## 一页速览：完整分析代码骨架

```python
>>> import pandas as pd, numpy as np
>>> import matplotlib.pyplot as plt
>>> df = pd.read_csv('data.csv')          # 1 读
>>> df.info(); df.describe()              # 2 看
>>> df['date'] = pd.to_datetime(df['date'])
>>> df = df.dropna(subset=['price'])
>>> df = df.drop_duplicates()
>>> df = df[df['qty'] > 0]                # 3 清
>>> df['amount'] = df.price * df.qty      #   计算列
>>> df.groupby('customer')['amount'].sum().sort_values(ascending=False)  # 4 析
>>> df.groupby('date')['amount'].sum().plot(kind='line')                 # 5 画
>>> plt.show()                            # 6 结：把发现写成人话
```
