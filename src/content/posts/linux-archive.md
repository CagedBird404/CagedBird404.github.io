---
title: "压缩与解压"
published: 2026-12-16
category: Linux
description: "拿到一个 tar.gz，怎么先看里面有什么，再解到指定目录？"
---

[返回 Linux 专题](/posts/linux-index/) · [命令速查](/posts/linux-keywords/)

拿到一个 tar.gz，怎么先看里面有什么，再解到指定目录？

打包把多个文件放进一个归档，压缩减少体积。下面只用自己生成的包，在新的空目录逐组练习。压缩工具可能需要另装。

## 命令总览

| 命令格式 | 作用 |
| --- | --- |
| `mkdir 目录…` | 准备素材和互不干扰的解压位置 |
| `zip -r 包名.zip 目录` | 递归压缩目录 |
| `unzip 包名.zip -d 目录` | 先列清单再解压 |
| `rar a -r 包名.rar 目录` | 创建 RAR |
| `rar x 包名.rar 目录/` | 保留内部路径解压 |
| `tar -操作选项 包名 [文件]` | c 创建 |
| `gzip [-dk] 文件` | 单文件压缩 |

## mkdir

准备素材和互不干扰的解压位置。

~~~bash
mkdir src out-zip out-rar out-tar out-gz
echo hello > src/a.txt
~~~

## zip

递归压缩目录。

~~~bash
zip -r code.zip src
~~~

## unzip

先列清单再解压。

~~~bash
unzip -l code.zip
unzip code.zip -d out-zip
~~~

## rar

创建 RAR，Ubuntu 上可能要单独安装 rar。

~~~bash
rar a -r code.rar src
~~~

## rar x

保留内部路径解压。

~~~bash
rar x code.rar out-rar/
~~~

## tar

c 创建，t 列清单，x 提取，f 后接归档名，z 使用 gzip，v 显示过程。

~~~bash
tar -cvf code.tar src
tar -xvf code.tar -C out-tar
tar -czvf code.tar.gz src
tar -tzf code.tar.gz
tar -xzvf code.tar.gz -C out-gz
cat out-gz/src/a.txt  # hello
~~~

## gzip

单文件压缩。-d 解压，-k 保留输入。

~~~bash
gzip -k src/a.txt
gzip -dc src/a.txt.gz  # 解压到终端
~~~

## 为什么多出一层 src？

打包时存进去的是 src/a.txt。-C 指定提取位置，内部路径仍保留。要解压一定用 x，用 c 可能重写已有归档。

## 关键词

[`mkdir`](/posts/linux-keywords/#cmd-mkdir) · [`zip`](/posts/linux-keywords/#cmd-zip) · [`unzip`](/posts/linux-keywords/#cmd-unzip) · [`rar`](/posts/linux-keywords/#cmd-rar) · [`rar x`](/posts/linux-keywords/#cmd-rar-x) · [`tar`](/posts/linux-keywords/#cmd-tar) · [`gzip`](/posts/linux-keywords/#cmd-gzip)

[08 磁盘与存储管理](/posts/linux-storage/) · [10 网络管理与诊断](/posts/linux-network/)
