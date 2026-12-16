---
title: "文件查找与内容检索"
published: 2026-12-16
category: Linux
description: "我记得文件名的一部分，和我只记得文件里的一句话，该怎么分别查？"
---

[返回 Linux 专题](/posts/linux-index/) · [命令速查](/posts/linux-keywords/)

我记得文件名的一部分，和我只记得文件里的一句话，该怎么分别查？

沿用上一篇的 demo.log。找文件看名字，找日志看内容，找命令还得看 Shell 实际会调用谁。

## 命令总览

| 命令格式 | 作用 |
| --- | --- |
| `find 起点 -type f -name '模式'` | 递归按文件名匹配 |
| `grep [选项] 模式 路径` | 按行匹配内容 |
| `which 命令名` | 在 PATH 里找外部程序 |
| `whereis 命令名` | 查常见位置的程序、源码和手册路径 |
| `type 名称` | 确认当前 Bash 对名字的解释 |

## find

递归按文件名匹配。星号匹配任意长度，问号匹配一个字符。

~~~bash
find . -type f -name '*.log'
find . -type f -name 'dem?.log'
~~~

## grep

按行匹配内容。-n 显示行号，-i 忽略大小写，-r 递归，-F 按字面量匹配。

~~~bash
grep -in error demo.log  # 第 2、3 行
grep -rinF --include='*.log' 'error' .
~~~

## which

在 PATH 里找外部程序。

~~~bash
which bash
~~~

## whereis

查常见位置的程序、源码和手册路径。

~~~bash
whereis bash
~~~

## type

确认当前 Bash 对名字的解释。

~~~bash
type cd  # 内置命令
~~~

## 为什么给星号加引号？

让 find 自己处理模式。如果先被 Shell 展开，传给 find 的可能已经是一串文件名。grep 默认用正则，找字面上的点号可用 -F。

## 关键词

[`find`](/posts/linux-keywords/#cmd-find) · [`grep`](/posts/linux-keywords/#cmd-grep) · [`which`](/posts/linux-keywords/#cmd-which) · [`whereis`](/posts/linux-keywords/#cmd-whereis) · [`type`](/posts/linux-keywords/#cmd-type)

[03 文件内容与文本处理](/posts/linux-text/) · [05 用户与用户组管理](/posts/linux-users/)
