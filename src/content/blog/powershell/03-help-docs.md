---
title: "使用帮助文档"
description: "命令行接口，即CLIs(command-line interfaces)"
pubDate: 2026-10-08
tags: ["Windows", "脚本", "工具"]
seriesId: "powershell"
seriesOrder: 3
---

命令行接口，即CLIs(command-line interfaces)

RTFM(Read The Friendly Manual)帮助文档

Cmdlet，即powershell独有的概念，绝大多数powershell命令都可以看作是cmdlet

## 通过help查看某条命令的帮助文档

```powershell
PS C:\Users\d111k> help Get-Service

名称
    Get-Service

语法
    Get-Service [[-Name] <string[]>] [<CommonParameters>]

    Get-Service [<CommonParameters>]

    Get-Service [<CommonParameters>]
...
```

## 更新帮助文档

```powershell
PS C:\Users\86183> Update-Help
```

此命令会联网下载最新的powershell官方文档

## 将帮助文档保存到本地

```powershell
PS C:\Users\86183> Save-Help C:\Desktop\new
```

将帮助文档下载到桌面上的new目录中，必须确保目标目录存在。

## 获取帮助

使用cmdlet命令 `Get-Help` 可以获取帮助。使用 `Help` 或 `Man` 也可以获取帮助，它们二者都是对cmdlet命令封装后的函数。只不过 `Get-Help` 是一次性显示，`Help` 和 `Man` 是分页显示，使用空格键翻页，`Man` 是 `Help` 的别名。在控制台中CTRL+C组合键是返回，并不是复制
- Help分页显示帮助文档 `Help Get-Content`
- Get-Help一次性显示帮助文档 `Get-Help Get-Content`
- Get-Help也可以使用分页显示模式，例如 `Get-Help Get-Content | More`

## 查找命令

`Get-Help` 的 `-Name` 参数可以用来查找命令，这个参数是一个位置参数，使用时用需要查找的命令替换 Name，支持使用通配符

```powershell
PS C:\Users\d111k> Get-Help -Name content
                                                                                                                           ]
Name                              Category  Module                    Synopsis                                             ]
----                              --------  ------                    --------                                             ]
Add-Content                       Cmdlet    Microsoft.PowerShell.Man… …                                                    ]
Clear-Content                     Cmdlet    Microsoft.PowerShell.Man… …                                                    ]
Get-Content                       Cmdlet    Microsoft.PowerShell.Man… …                                                    ]
Set-Content                       Cmdlet    Microsoft.PowerShell.Man… …                                                    ]
Get-WindowsImageContent           Cmdlet    Dism                      Get-WindowsImageContent…                             ]
Get-OsConfigurationDocumentConte… Cmdlet    OsConfiguration           Get-OsConfigurationDocumentContent…                  ]
                                                                                                                           ]
PS C:\Users\d111k> Help *content*
                                                                                                                           ]
Name                              Category  Module                    Synopsis
----                              --------  ------                    --------
Add-Content                       Cmdlet    Microsoft.PowerShell.Man… …
Clear-Content                     Cmdlet    Microsoft.PowerShell.Man… …
Get-Content                       Cmdlet    Microsoft.PowerShell.Man… …
Set-Content                       Cmdlet    Microsoft.PowerShell.Man… …
Get-WindowsImageContent           Cmdlet    Dism                      Get-WindowsImageContent…
Get-OsConfigurationDocumentConte… Cmdlet    OsConfiguration           Get-OsConfigurationDocumentContent…
```

`Help` 本质上是搜索帮助主题，并不是搜索cmdlet命令，因为每个cmdlet都有一个帮助文件，这就使 `Help` 可以实现查找命令。

可以直接使用 `Get-Command` 来查找cmdlet命令，它的别名是 `Gcm`，用法与 `Help` 类似。
- `Get-Command -Noun *event*` 返回一个关于event命令的列表
- `Get-Command -Verb Get` 返回一个具有Get的命令列表
- `Get-Command *log* -Type Cmdlet` 返回一个所有Cmdlet命令名称包含log的列表

## 帮助详解

```powershell
PS C:\Users\86183> Get-Help Get-EventLog

名称
    Get-EventLog

语法
    Get-EventLog [-LogName] <string> [[-InstanceId] <long[]>]  [<CommonParameters>]

    Get-EventLog  [<CommonParameters>]
```
- 通用参数 `[<CommonParameters>]` 每个cmdlet命令的参数结尾都有 `[<CommonParameters>]`，反之每个cmdlet命令都是使用的一组包含8个参数的集合
- 可选参数 用方括号包裹的参数是可选的，这种情况才是可选参数，例如 `[<CommonParameters>]`是可选参数， `[[-InstanceId] <long[]>]`是可选位置参数
- 位置参数 只有参数名被方括号包裹的参数，例如 `[-LogName] <string>` 这是个位置参数，必选参数。因为它的参数名 `[-LogName]` 被方括号包裹，参数值类型 `<string>` 不被方括号包裹

### 查看更详细的帮助文档

`Help` 的 `-full` 选项可以更详细的显示帮助文档

```powershell
Help Get-Event -full
```

在PWSH命名中，圆括号 `()` 的作用与数学运算类似，可以提高命令执行的优先级，被圆括号包裹的命令先执行

### 查看帮助文档用法举例

如果本地的pwsh文档没有示例，只会显示普通的帮助

```powershell
Help Get-Event -examples
```

### 在线帮助文档

```powershell
Help Get-Event -online
```
