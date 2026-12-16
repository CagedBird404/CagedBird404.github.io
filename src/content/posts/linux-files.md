---
title: "目录与文件管理"
published: 2026-12-16
category: Linux
description: "想整理一份代码，怎样确认自己在哪、文件去了哪？"
---

[返回 Linux 专题](/posts/linux-index/) · [命令速查](/posts/linux-keywords/)

想整理一份代码，怎样确认自己在哪、文件去了哪？

我把 / 记作根目录，. 是当前目录，.. 是上一级，~ 通常展开为自己的家目录。以 `/` 开头的是绝对路径，普通相对路径从当前位置算起。只要权限允许，就能操作其他目录。下面在家目录下用一个全新的 linux-lab 做练习，若已存在先换名。

## 命令总览

| 命令格式 | 作用 |
| --- | --- |
| `pwd` | 打印当前工作目录 |
| `mkdir [-p] 目录…` | 创建目录 |
| `cd [目录]` | 改变当前 Shell 的工作目录 |
| `touch 文件…` | 文件不存在就创建空文件 |
| `ls [选项] [路径]` | 列出目录内容 |
| `tree [-a] [目录]` | 按层级显示目录 |
| `cp [-ir] 源 目标` | 复制文件 |
| `mv [-i] 源 目标` | 移动文件或改名 |
| `rmdir 空目录` | 只删空目录 |
| `rm [-ir] 路径` | 删除文件 |

## pwd

打印当前工作目录。

~~~bash
pwd
~~~

## mkdir

创建目录，-p 一并创建缺少的父目录。

~~~bash
mkdir ~/linux-lab
mkdir -p ~/linux-lab/src ~/linux-lab/backup
~~~

## cd

改变当前 Shell 的工作目录。

~~~bash
cd ~/linux-lab/src
cd ..  # 回到 linux-lab
~~~

## touch

文件不存在就创建空文件，已存在则更新时间戳。

~~~bash
touch src/main.c .note "my notes.txt"
~~~

## ls

列出目录内容。-a 含隐藏项，-l 看详情，-h 换算大小，-t 按修改时间排序，-R 递归。

~~~bash
ls -laht .
ls -R src
~~~

## tree

按层级显示目录，可能需要另装。

~~~bash
tree -a .
~~~

## cp

复制文件，-r 递归复制目录，-i 覆盖前询问。

~~~bash
cp -i src/main.c backup/
cp -ri src backup/
~~~

## mv

目标是目录时移入，否则可用于改名。

~~~bash
mv -i "my notes.txt" notes.txt
mv -i notes.txt backup/
~~~

## rmdir

只删空目录。

~~~bash
mkdir empty
rmdir empty
~~~

## rm

删除文件，-r 递归，-i 逐项确认。-f 会抑制询问，别拿重要目录试。

~~~bash
rm -i backup/main.c
rm -ri backup/src
~~~

## 怎样读 ls -l？

例如 `-rw-r--r-- 1 alice dev 256 Dec 16 10:21 main.c` 依次是类型和权限、硬链接数、所有者、组、字节数、修改时间、名称。目录自身的大小不等于里面所有文件之和。两个普通文件执行 mv a b 时，可能被覆盖的是 b。

## 关键词

[`pwd`](/posts/linux-keywords/#cmd-pwd) · [`mkdir`](/posts/linux-keywords/#cmd-mkdir) · [`cd`](/posts/linux-keywords/#cmd-cd) · [`touch`](/posts/linux-keywords/#cmd-touch) · [`ls`](/posts/linux-keywords/#cmd-ls) · [`tree`](/posts/linux-keywords/#cmd-tree) · [`cp`](/posts/linux-keywords/#cmd-cp) · [`mv`](/posts/linux-keywords/#cmd-mv) · [`rmdir`](/posts/linux-keywords/#cmd-rmdir) · [`rm`](/posts/linux-keywords/#cmd-rm)

[01 Linux 基础概念与 Shell](/posts/linux-shell/) · [03 文件内容与文本处理](/posts/linux-text/)
