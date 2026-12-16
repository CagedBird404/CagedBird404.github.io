---
title: "软件安装与环境配置"
published: 2026-12-16
category: Linux
description: "装好了工具，为什么换个终端就找不到命令了？"
---

[返回 Linux 专题](/posts/linux-index/) · [命令速查](/posts/linux-keywords/)

装好了工具，为什么换个终端就找不到命令了？

我先确认软件装在哪里，再检查 PATH 是否只在上一个终端生效。下面的包管理命令适用 Ubuntu 和 Debian，安装与移除会修改系统，按需选用。

## 命令总览

| 命令格式 | 作用 |
| --- | --- |
| `sudo apt 操作 [包名]` | 刷新软件清单、查看详情并安装工具 |
| `sudo apt-get 操作 [包名]` | 适合在脚本中使用 |
| `env [变量=值] [命令]` | 无参数列出进程环境 |
| `export 名称=值` | 让之后启动的子进程继承变量 |
| `alias 简称='命令'` | 给交互式 Bash 里的常用命令取短名 |
| `source 文件` | 在当前 Shell 中执行自己检查过的配置文件 |

## apt

刷新软件清单、查看详情并安装工具。update 只更新清单。

~~~bash
sudo apt update
apt show tree
sudo apt install tree
~~~

## apt-get

适合在脚本中使用。-s 先模拟移除，确认影响后才考虑实际删除。

~~~bash
sudo apt-get update
sudo apt-get install build-essential gdb vim
apt-get -s remove tree
~~~

## env

无参数列出进程环境，可能含密钥，不要直接分享全部输出。

~~~bash
env | grep '^HOME='
env COURSE=linux bash -c 'echo "$COURSE"'
~~~

## export

让之后启动的子进程继承变量。

~~~bash
export COURSE=linux
bash -c 'echo "$COURSE"'  # linux
export PATH="$HOME/bin:$PATH"  # 保留原来的搜索路径
~~~

## alias

给交互式 Bash 里的常用命令取短名。

~~~bash
alias ll='ls -lah'
ll
~~~

## source

在当前 Shell 中执行自己检查过的配置文件。

~~~bash
vim ~/.bashrc  # 写入上面的 alias 并保存
source ~/.bashrc
type ll
~~~

## 确认要卸载时怎么办？

先看模拟结果，确认没有要保留的依赖再执行。下面两种写法任选一种。

~~~bash
sudo apt remove tree
# 或者
sudo apt-get remove tree
~~~

## 为什么重新打开终端后别名没了？

直接输入的别名只留在当前 Shell。交互式非登录 Bash 通常读 ~/.bashrc。/etc/profile 是系统范围的登录配置，普通用户登录也可能读取。自己练习优先改个人文件。

## 关键词

[`apt`](/posts/linux-keywords/#cmd-apt) · [`apt-get`](/posts/linux-keywords/#cmd-apt-get) · [`env`](/posts/linux-keywords/#cmd-env) · [`export`](/posts/linux-keywords/#cmd-export) · [`alias`](/posts/linux-keywords/#cmd-alias) · [`source`](/posts/linux-keywords/#cmd-source)

[10 网络管理与诊断](/posts/linux-network/) · [12 常用系统命令与帮助](/posts/linux-help/)
