---
title: "磁盘与存储管理"
published: 2026-12-16
category: Linux
description: "提示空间不足时，先看磁盘还是内存？"
---

[返回 Linux 专题](/posts/linux-index/) · [命令速查](/posts/linux-keywords/)

提示空间不足时，先看磁盘还是内存？

保存文件失败先看所在文件系统，程序运行时内存紧张再看 RAM。挂载相当于把另一个文件系统接到一个目录，原目录里的内容在挂载期间会被遮住。

## 命令总览

| 命令格式 | 作用 |
| --- | --- |
| `df -h [路径]` | 看路径所在文件系统的总量和可用空间 |
| `du -sh 目录` | 汇总目录占用的磁盘空间 |
| `free -h` | 看内存和交换空间 |
| `lsblk -f` | 查看块设备、文件系统和挂载点 |
| `sudo fdisk -l` | 只列分区表 |
| `sudo mount [-o 选项] 来源 挂载点` | 练习用临时内存文件系统 |
| `sudo umount 挂载点` | 退出目录并关闭占用文件后卸载 |

## df

看路径所在文件系统的总量和可用空间。

~~~bash
df -h .
df -i .  # 还有多少 inode 可分配
~~~

## du

汇总目录占用的磁盘空间。

~~~bash
du -sh ~/linux-lab
~~~

## free

看内存和交换空间，available 估计还能给新程序多少内存。

~~~bash
free -h
~~~

## lsblk

查看块设备、文件系统和挂载点。

~~~bash
lsblk -f
~~~

## fdisk

只列分区表。

~~~bash
sudo fdisk -l
~~~

## mount

练习用临时内存文件系统，避免选错真实分区。选一个不存在的空目录名，mkdir 成功才挂载。

~~~bash
mkdir ~/lab-mount && sudo mount -t tmpfs -o size=16M tmpfs ~/lab-mount
df -h ~/lab-mount
~~~

## umount

退出目录并关闭占用文件后卸载，临时文件系统里的数据会消失。

~~~bash
cd ~
sudo umount ~/lab-mount
~~~

## 为什么 df 和 du 的结果不同？

df 看整个文件系统，du 统计能遍历到的文件。文件已删除但进程还开着它时，空间仍可能没有释放。

## 关键词

[`df`](/posts/linux-keywords/#cmd-df) · [`du`](/posts/linux-keywords/#cmd-du) · [`free`](/posts/linux-keywords/#cmd-free) · [`lsblk`](/posts/linux-keywords/#cmd-lsblk) · [`fdisk`](/posts/linux-keywords/#cmd-fdisk) · [`mount`](/posts/linux-keywords/#cmd-mount) · [`umount`](/posts/linux-keywords/#cmd-umount)

[07 进程与作业管理](/posts/linux-process/) · [09 压缩与解压](/posts/linux-archive/)
