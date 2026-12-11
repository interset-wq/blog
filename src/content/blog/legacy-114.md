---
title: "Scrapy 学习笔记"
description: "Scrapy 爬虫框架：Spider、Item、Pipeline 与中间件。"
pubDate: 2026-10-05
tags: ["Python", "爬虫"]
---

## scrapy

[文档](docs.scrapy.org)

## 安装

```bash
uv add scrapy
```

## 初始化项目

```bash
scrapy startproject <project-name>
```

```bash
uv run scrapy startproject tutorial
cd tutorial
```

通过脚手架得到以下文件：

```
tutorial/                 # 项目目录
    scrapy.cfg            # deploy configuration file

    tutorial/             # project's Python module, you'll import your code from here
        __init__.py
        items.py          # project items definition file
        middlewares.py    # project middlewares file
        pipelines.py      # project pipelines file
        settings.py       # project settings file

        spiders/          # 爬虫目录
            __init__.py
```

## 新建爬虫脚本

```python
from pathlib import Path
import scrapy

class QuotesSpider(scrapy.Spider):
    name = "quotes" # 唯一标识，用于通过cli启动爬虫

    # async def start(self):
    #     urls = [
    #         "https://quotes.toscrape.com/page/1/",
    #         "https://quotes.toscrape.com/page/2/",
    #     ]
    #     for url in urls:
    #         yield scrapy.Request(url=url, callback=self.parse)

    # 可简写为
    start_urls = [
        "https://quotes.toscrape.com/page/1/",
        "https://quotes.toscrape.com/page/2/",
    ]

    def parse(self, response):
        page = response.url.split("/")[-2]
        filename = f"quotes-{page}.html"
        Path(filename).write_bytes(response.body)
        self.log(f"Saved file {filename}")
```

## 启动爬虫

```bash
scrapy crawl quotes
```
