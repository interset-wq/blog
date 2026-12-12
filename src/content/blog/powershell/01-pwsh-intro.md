---
title: "PWSH简介"
description: "用户图形化界面（GUI）是Windows的最大特点 64位操作系统 x64 32位操作系统 x86"
pubDate: 2026-10-08
tags: ["Windows", "脚本", "工具"]
seriesId: "powershell"
seriesOrder: 1
---

用户图形化界面（GUI）是Windows的最大特点
- 64位操作系统 x64
- 32位操作系统 x86
- 图形化powershell集成脚本环境，即ISE

## 查看powershell版本

```powershell
PowerShell 7.6.6
PS C:\Users\d111k> $PSVersionTable

Name                           Value
----                           -----
PSVersion                      7.6.6
PSEdition                      Core
GitCommitId                    7.6.6
OS                             Microsoft Windows 10.0.26200
Platform                       Win32NT
PSCompatibleVersions           {1.0, 2.0, 3.0, 4.0…}
PSRemotingProtocolVersion      2.4
SerializationVersion           1.1.0.1
WSManStackVersion              3.0
```

## PowerShell的两个组件
- 终端命令行 powershell.exe
- 带有UI的集成脚本环境Integrated Scripting Environment(ISE) powershell_ise.exe
