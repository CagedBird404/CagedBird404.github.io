---
title: "Linux 基础概念与 Shell"
published: 2026-12-16
category: Linux
description: "输入一条命令后，Bash 怎么知道要执行谁？"
---

[返回 Linux 专题](/posts/linux-index/) · [命令速查](/posts/linux-keywords/)

输入一条命令后，Bash 怎么知道要执行谁？

同一台机器可以同时跑 Bash 和 Zsh。终端是输入输出的窗口，Shell 负责解释命令。普通用户的家目录常在 /home 下，root 的家目录通常是 /root。Linux 把很多资源抽象为文件，例如终端设备也可以通过路径访问。

## 命令总览

| 命令格式 | 作用 |
| --- | --- |
| `type [-a] 名称` | 看 Bash 如何解释一个名字 |
| `echo "内容"` | 输出一行 |
| `bash -c '命令'` | 启动子 Shell 执行一段命令 |

## type

看 Bash 如何解释一个名字，-a 列出多种来源。

~~~bash
type cd  # Bash 内置命令
type -a echo  # 可能同时列出内置命令和外部程序
~~~

## echo

输出一行。双引号里会展开变量，单引号保留字面值。

~~~bash
echo "$HOME"
echo '$HOME'  # 输出 $HOME
echo "$PATH"  # 各目录用冒号分隔
~~~

## bash

启动子 Shell 执行一段命令。

~~~bash
bash -c 'cd / && pwd'  # 输出 /
pwd  # 父 Shell 的位置没变
~~~

## 为什么有时要写 ./demo？

别名在解析时展开。普通命令名由 Bash 查找函数、内置命令，再按 PATH 找外部程序。当前目录未必在 PATH 里，写 ./demo 就明确指定了路径。空格分隔参数，带空格的文件名要加引号。

## 关键词

[`type`](/posts/linux-keywords/#cmd-type) · [`echo`](/posts/linux-keywords/#cmd-echo) · [`bash`](/posts/linux-keywords/#cmd-bash)

[02 目录与文件管理](/posts/linux-files/)
