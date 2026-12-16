---
title: "Linux"
published: 2026-12-16
category: Linux
description: "从文件管理、权限和进程，到用 GCC、GDB 和 Makefile 完成一个 C 项目。"
---

我用 Ubuntu 和 Bash 练习 Linux。第一次学按顺序读，复习时先试着回答每篇开头的问题，再对照命令和运行结果。

[命令速查](/posts/linux-keywords/) · [从文件操作开始](/posts/linux-files/) · [直接练习 C 项目](/posts/linux-vim/)

## 基础操作

- [01 Linux 基础概念与 Shell](/posts/linux-shell/)
- [02 目录与文件管理](/posts/linux-files/)
- [03 文件内容与文本处理](/posts/linux-text/)
- [04 文件查找与内容检索](/posts/linux-search/)

## 系统管理

- [05 用户与用户组管理](/posts/linux-users/)
- [06 文件权限管理](/posts/linux-permissions/)
- [07 进程与作业管理](/posts/linux-process/)
- [08 磁盘与存储管理](/posts/linux-storage/)
- [09 压缩与解压](/posts/linux-archive/)
- [10 网络管理与诊断](/posts/linux-network/)
- [11 软件安装与环境配置](/posts/linux-env/)
- [12 常用系统命令与帮助](/posts/linux-help/)

## C/C++ 开发

- [13 Vim 编辑器](/posts/linux-vim/)
- [14 GCC 编译与 GDB 调试](/posts/linux-debug/)
- [15 Makefile 自动化构建](/posts/linux-make/)

## 串起来练一次

1. 写三行日志，统计包含 error 的行数，忽略大小写。[对照日志示例](/posts/linux-text/)
2. 把文件权限改为 640，解释同组用户能做什么。[对照权限位](/posts/linux-permissions/)
3. 用 GDB 看加法的返回值，再改动头文件，预测 make 会重编哪些文件。[对照构建规则](/posts/linux-make/)

## 查手册

[Bash](https://www.gnu.org/software/bash/manual/bash.html) · [Coreutils](https://www.gnu.org/software/coreutils/manual/coreutils.html) · [GDB](https://sourceware.org/gdb/current/onlinedocs/gdb.html/) · [GNU Make](https://www.gnu.org/software/make/manual/make.html)
