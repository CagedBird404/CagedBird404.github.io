---
title: "常用系统命令与帮助"
published: 2026-12-16
category: Linux
description: "忘了一个参数，怎样直接在终端里查？"
---

[返回 Linux 专题](/posts/linux-index/) · [命令速查](/posts/linux-keywords/)

忘了一个参数，怎样直接在终端里查？

先判断是 Shell 内置命令还是外部程序。手册里的方括号通常表示可选项，实际输入时去掉括号。

## 命令总览

| 命令格式 | 作用 |
| --- | --- |
| `man [章节] 名称` | 查手册 |
| `help 内置命令` | 查看 Bash 内置命令的用法 |
| `date [+格式]` | 输出当前日期和时间 |
| `clear` | 清理终端显示 |

## man

查手册。1 是用户命令，2 是系统调用，3 是库函数。按 / 输入关键词回车，n 找下一个，q 退出。

~~~bash
man 1 printf
man 2 open
man 3 printf  # 开发手册可能需另装 manpages-dev
~~~

## help

查看 Bash 内置命令的用法。

~~~bash
help cd
help export
~~~

## date

输出当前日期和时间。

~~~bash
date
date '+%Y-%m-%d %H:%M:%S'
~~~

## clear

清理终端显示，不会删除 Shell 命令历史。

~~~bash
clear
~~~

## 终端快捷键都通用吗？

Ubuntu 桌面常用 Ctrl+Alt+T 开终端，具体取决于桌面设置。Bash 默认 Emacs 键位下，Ctrl+A 回行首，Ctrl+E 去行尾，Ctrl+R 搜历史，Ctrl+L 重绘屏幕，Tab 补全。

## 关键词

[`man`](/posts/linux-keywords/#cmd-man) · [`help`](/posts/linux-keywords/#cmd-help) · [`date`](/posts/linux-keywords/#cmd-date) · [`clear`](/posts/linux-keywords/#cmd-clear)

[11 软件安装与环境配置](/posts/linux-env/) · [13 Vim 编辑器](/posts/linux-vim/)
