---
title: "Linux 命令速查"
published: 2026-12-16
category: Linux
description: "按字母查命令，回到对应笔记看参数和练习。"
---

[返回 Linux 专题](/posts/linux-index/)

按名称查用法。示例是记忆提示，路径和账号沿用对应笔记。涉及删除、挂载和权限修改的命令请先看上下文。

[Vim 按键](/posts/linux-vim/) · [GDB 调试指令](/posts/linux-debug/) · [Makefile 规则](/posts/linux-make/)

<a id="cmd-alias"></a>

### alias

`alias 简称='命令'` · [软件安装与环境配置](/posts/linux-env/)

给交互式 Bash 里的常用命令取短名。

~~~bash
alias ll='ls -lah'
~~~

<a id="cmd-apt"></a>

### apt

`sudo apt 操作 [包名]` · [软件安装与环境配置](/posts/linux-env/)

刷新软件清单、查看详情并安装工具。update 只更新清单。

~~~bash
sudo apt update
~~~

<a id="cmd-apt-get"></a>

### apt-get

`sudo apt-get 操作 [包名]` · [软件安装与环境配置](/posts/linux-env/)

适合在脚本中使用。-s 先模拟移除，确认影响后才考虑实际删除。

~~~bash
sudo apt-get update
~~~

<a id="cmd-bash"></a>

### bash

`bash -c '命令'` · [Linux 基础概念与 Shell](/posts/linux-shell/)

启动子 Shell 执行一段命令。

~~~bash
bash -c 'cd / && pwd'
~~~

<a id="cmd-bg"></a>

### bg

`bg %编号` · [进程与作业管理](/posts/linux-process/)

让暂停的作业在后台继续。

~~~bash
bg %1
~~~

<a id="cmd-cat"></a>

### cat

`cat 文件…` · [文件内容与文本处理](/posts/linux-text/)

顺序输出文件内容。

~~~bash
cat demo.log
~~~

<a id="cmd-cd"></a>

### cd

`cd [目录]` · [目录与文件管理](/posts/linux-files/)

改变当前 Shell 的工作目录。

~~~bash
cd ~/linux-lab/src
~~~

<a id="cmd-chgrp"></a>

### chgrp

`chgrp 组 文件` · [文件权限管理](/posts/linux-permissions/)

改所属组，通常只能改到自己加入的组。

~~~bash
chgrp "$(id -gn)" review.txt
~~~

<a id="cmd-chmod"></a>

### chmod

`chmod 权限 文件` · [文件权限管理](/posts/linux-permissions/)

修改访问权限。r=4、w=2、x=1，各组独立相加。

~~~bash
chmod 640 review.txt
~~~

<a id="cmd-chown"></a>

### chown

`sudo chown 用户:组 文件` · [文件权限管理](/posts/linux-permissions/)

同时指定所有者和组，这里设为当前用户和主组。

~~~bash
# sudo chown "$(id -un):$(id -gn)" review.txt
~~~

<a id="cmd-clear"></a>

### clear

`clear` · [常用系统命令与帮助](/posts/linux-help/)

清理终端显示，不会删除 Shell 命令历史。

~~~bash
clear
~~~

<a id="cmd-cp"></a>

### cp

`cp [-ir] 源 目标` · [目录与文件管理](/posts/linux-files/)

复制文件，-r 递归复制目录，-i 覆盖前询问。

~~~bash
cp -i src/main.c backup/
~~~

<a id="cmd-date"></a>

### date

`date [+格式]` · [常用系统命令与帮助](/posts/linux-help/)

输出当前日期和时间。

~~~bash
date
~~~

<a id="cmd-df"></a>

### df

`df -h [路径]` · [磁盘与存储管理](/posts/linux-storage/)

看路径所在文件系统的总量和可用空间。

~~~bash
df -h .
~~~

<a id="cmd-du"></a>

### du

`du -sh 目录` · [磁盘与存储管理](/posts/linux-storage/)

汇总目录占用的磁盘空间。

~~~bash
du -sh ~/linux-lab
~~~

<a id="cmd-echo"></a>

### echo

`echo "内容"` · [Linux 基础概念与 Shell](/posts/linux-shell/)

输出一行。双引号里会展开变量，单引号保留字面值。

~~~bash
echo "$HOME"
~~~

<a id="cmd-env"></a>

### env

`env [变量=值] [命令]` · [软件安装与环境配置](/posts/linux-env/)

无参数列出进程环境，可能含密钥，不要直接分享全部输出。

~~~bash
env | grep '^HOME='
~~~

<a id="cmd-export"></a>

### export

`export 名称=值` · [软件安装与环境配置](/posts/linux-env/)

让之后启动的子进程继承变量。

~~~bash
export COURSE=linux
~~~

<a id="cmd-fdisk"></a>

### fdisk

`sudo fdisk -l` · [磁盘与存储管理](/posts/linux-storage/)

只列分区表。

~~~bash
sudo fdisk -l
~~~

<a id="cmd-fg"></a>

### fg

`fg %编号` · [进程与作业管理](/posts/linux-process/)

把作业带回前台。

~~~bash
fg %1
~~~

<a id="cmd-find"></a>

### find

`find 起点 -type f -name '模式'` · [文件查找与内容检索](/posts/linux-search/)

递归按文件名匹配。星号匹配任意长度，问号匹配一个字符。

~~~bash
find . -type f -name '*.log'
~~~

<a id="cmd-finger"></a>

### finger

`finger [用户名]` · [用户与用户组管理](/posts/linux-users/)

查看本机账户信息，许多发行版没有预装。

~~~bash
finger "$(whoami)"
~~~

<a id="cmd-free"></a>

### free

`free -h` · [磁盘与存储管理](/posts/linux-storage/)

看内存和交换空间，available 估计还能给新程序多少内存。

~~~bash
free -h
~~~

<a id="cmd-gcc"></a>

### gcc

`gcc [选项] 源文件… -o 输出名` · [GCC 编译与 GDB 调试](/posts/linux-debug/)

先独立编译只有 add 函数的文件，再构建整个项目。-c 不链接，-Wall 开启一组常用警告，-g 加调试信息，-O0 方便逐行观察，-I. 加入当前头文件目录，-D 定义宏。

~~~bash
gcc -Wall -g -O0 -c add.c -o add.o
~~~

<a id="cmd-gdb"></a>

### gdb

`gdb 可执行文件` · [GCC 编译与 GDB 调试](/posts/linux-debug/)

加载带调试信息的程序，下面的调试指令都在 GDB 提示符里输入。

~~~bash
gdb ./demo
~~~

<a id="cmd-grep"></a>

### grep

`grep -i 模式 文件` · [文件内容与文本处理](/posts/linux-text/)

忽略大小写筛选，再交给 wc 数行。

~~~bash
grep -i error demo.log | wc -l
~~~

<a id="cmd-gzip"></a>

### gzip

`gzip [-dk] 文件` · [压缩与解压](/posts/linux-archive/)

单文件压缩。-d 解压，-k 保留输入。

~~~bash
gzip -k src/a.txt
~~~

<a id="cmd-head"></a>

### head

`head -n 行数 文件` · [文件内容与文本处理](/posts/linux-text/)

只读开头几行。

~~~bash
head -n 2 demo.log
~~~

<a id="cmd-help"></a>

### help

`help 内置命令` · [常用系统命令与帮助](/posts/linux-help/)

查看 Bash 内置命令的用法。

~~~bash
help cd
~~~

<a id="cmd-id"></a>

### id

`id [用户名]` · [用户与用户组管理](/posts/linux-users/)

查看 UID、GID 和组列表。

~~~bash
id
~~~

<a id="cmd-ifconfig"></a>

### ifconfig

`ifconfig [接口]` · [网络管理与诊断](/posts/linux-network/)

看传统接口信息。

~~~bash
ifconfig lo
~~~

<a id="cmd-ip"></a>

### ip

`ip 子命令` · [网络管理与诊断](/posts/linux-network/)

看接口地址和路由表。

~~~bash
ip -br addr
~~~

<a id="cmd-jobs"></a>

### jobs

`jobs -l` · [进程与作业管理](/posts/linux-process/)

列出本 Shell 的作业和 PID。

~~~bash
jobs -l
~~~

<a id="cmd-kill"></a>

### kill

`kill -信号 PID` · [进程与作业管理](/posts/linux-process/)

发送信号。先看列表，再向自己刚启动的后台任务发终止请求。

~~~bash
# kill -l
~~~

<a id="cmd-ls"></a>

### ls

`ls [选项] [路径]` · [目录与文件管理](/posts/linux-files/)

列出目录内容。-a 含隐藏项，-l 看详情，-h 换算大小，-t 按修改时间排序，-R 递归。

~~~bash
ls -laht .
~~~

<a id="cmd-lsblk"></a>

### lsblk

`lsblk -f` · [磁盘与存储管理](/posts/linux-storage/)

查看块设备、文件系统和挂载点。

~~~bash
lsblk -f
~~~

<a id="cmd-make"></a>

### make

`make [-f 文件] [目标]` · [Makefile 自动化构建](/posts/linux-make/)

默认构建第一个普通目标。先预览，再实际构建，最后模拟 add.c 更新。

~~~bash
make -n
~~~

<a id="cmd-man"></a>

### man

`man [章节] 名称` · [常用系统命令与帮助](/posts/linux-help/)

查手册。1 是用户命令，2 是系统调用，3 是库函数。按 / 输入关键词回车，n 找下一个，q 退出。

~~~bash
man 1 printf
~~~

<a id="cmd-mkdir"></a>

### mkdir

`mkdir [-p] 目录…` · [目录与文件管理](/posts/linux-files/)

创建目录，-p 一并创建缺少的父目录。

~~~bash
mkdir ~/linux-lab
~~~

<a id="cmd-mount"></a>

### mount

`sudo mount [-o 选项] 来源 挂载点` · [磁盘与存储管理](/posts/linux-storage/)

练习用临时内存文件系统，避免选错真实分区。选一个不存在的空目录名，mkdir 成功才挂载。

~~~bash
# mkdir ~/lab-mount && sudo mount -t tmpfs -o size=16M tmpfs ~/lab-mount
~~~

<a id="cmd-mv"></a>

### mv

`mv [-i] 源 目标` · [目录与文件管理](/posts/linux-files/)

目标是目录时移入，否则可用于改名。

~~~bash
mv -i "my notes.txt" notes.txt
~~~

<a id="cmd-netstat"></a>

### netstat

`netstat -lnt` · [网络管理与诊断](/posts/linux-network/)

用旧工具看同类监听信息。

~~~bash
netstat -lnt
~~~

<a id="cmd-nslookup"></a>

### nslookup

`nslookup 域名或地址` · [网络管理与诊断](/posts/linux-network/)

查询 DNS，反查依赖 PTR 记录。

~~~bash
nslookup example.com
~~~

<a id="cmd-passwd"></a>

### passwd

`sudo passwd 用户` · [用户与用户组管理](/posts/linux-users/)

交互式设置密码，输入时通常不回显。

~~~bash
# sudo passwd labreview
~~~

<a id="cmd-ping"></a>

### ping

`ping -c 次数 主机` · [网络管理与诊断](/posts/linux-network/)

发送 ICMP 回显请求，观察响应时间和丢包。

~~~bash
ping -c 3 127.0.0.1
~~~

<a id="cmd-ps"></a>

### ps

`ps aux` · [进程与作业管理](/posts/linux-process/)

查看进程快照。a 放宽用户限制，x 包含无控制终端的进程，u 选择面向用户的列。

~~~bash
ps aux | head -n 5
~~~

<a id="cmd-pwd"></a>

### pwd

`pwd` · [目录与文件管理](/posts/linux-files/)

打印当前工作目录。

~~~bash
pwd
~~~

<a id="cmd-rar"></a>

### rar

`rar a -r 包名.rar 目录` · [压缩与解压](/posts/linux-archive/)

创建 RAR，Ubuntu 上可能要单独安装 rar。

~~~bash
rar a -r code.rar src
~~~

<a id="cmd-rar-x"></a>

### rar x

`rar x 包名.rar 目录/` · [压缩与解压](/posts/linux-archive/)

保留内部路径解压。

~~~bash
rar x code.rar out-rar/
~~~

<a id="cmd-rm"></a>

### rm

`rm [-ir] 路径` · [目录与文件管理](/posts/linux-files/)

删除文件，-r 递归，-i 逐项确认。-f 会抑制询问，别拿重要目录试。

~~~bash
# rm -i backup/main.c
~~~

<a id="cmd-rmdir"></a>

### rmdir

`rmdir 空目录` · [目录与文件管理](/posts/linux-files/)

只删空目录。

~~~bash
# mkdir empty
~~~

<a id="cmd-sleep"></a>

### sleep

`sleep 秒数` · [进程与作业管理](/posts/linux-process/)

用等待命令模拟耗时任务。

~~~bash
sleep 300
~~~

<a id="cmd-source"></a>

### source

`source 文件` · [软件安装与环境配置](/posts/linux-env/)

在当前 Shell 中执行自己检查过的配置文件。

~~~bash
vim ~/.bashrc
~~~

<a id="cmd-ss"></a>

### ss

`ss -lnt` · [网络管理与诊断](/posts/linux-network/)

查看本机监听中的 TCP 套接字，-n 直接显示数字端口。

~~~bash
ss -lnt
~~~

<a id="cmd-su"></a>

### su

`su - 用户` · [用户与用户组管理](/posts/linux-users/)

进入目标用户的登录环境，退出后返回。

~~~bash
su - labreview
~~~

<a id="cmd-sudo"></a>

### sudo

`sudo [-u 用户] 命令` · [用户与用户组管理](/posts/linux-users/)

按授权临时以目标身份执行一条命令，默认通常是 root。

~~~bash
# sudo whoami
~~~

<a id="cmd-tail"></a>

### tail

`tail -n 行数 文件` · [文件内容与文本处理](/posts/linux-text/)

看末尾，-f 持续跟踪新增内容，用 Ctrl+C 结束跟踪。

~~~bash
tail -n 1 demo.log
~~~

<a id="cmd-tar"></a>

### tar

`tar -操作选项 包名 [文件]` · [压缩与解压](/posts/linux-archive/)

c 创建，t 列清单，x 提取，f 后接归档名，z 使用 gzip，v 显示过程。

~~~bash
tar -cvf code.tar src
~~~

<a id="cmd-top"></a>

### top

`top` · [进程与作业管理](/posts/linux-process/)

动态看 CPU 和内存，按 q 退出。

~~~bash
top
~~~

<a id="cmd-touch"></a>

### touch

`touch 文件…` · [目录与文件管理](/posts/linux-files/)

文件不存在就创建空文件，已存在则更新时间戳。

~~~bash
touch src/main.c .note "my notes.txt"
~~~

<a id="cmd-tree"></a>

### tree

`tree [-a] [目录]` · [目录与文件管理](/posts/linux-files/)

按层级显示目录，可能需要另装。

~~~bash
tree -a .
~~~

<a id="cmd-type"></a>

### type

`type [-a] 名称` · [Linux 基础概念与 Shell](/posts/linux-shell/)

看 Bash 如何解释一个名字，-a 列出多种来源。

~~~bash
type cd
~~~

<a id="cmd-umask"></a>

### umask

`umask [掩码]` · [文件权限管理](/posts/linux-permissions/)

查看或设置新建时要去掉的权限位。括号限制影响范围，示例名称要未被占用。

~~~bash
(umask 022; touch mask.txt; mkdir mask-dir; ls -ld mask.txt mask-dir)
~~~

<a id="cmd-umount"></a>

### umount

`sudo umount 挂载点` · [磁盘与存储管理](/posts/linux-storage/)

退出目录并关闭占用文件后卸载，临时文件系统里的数据会消失。

~~~bash
# cd ~
~~~

<a id="cmd-unzip"></a>

### unzip

`unzip 包名.zip -d 目录` · [压缩与解压](/posts/linux-archive/)

先列清单再解压。

~~~bash
unzip -l code.zip
~~~

<a id="cmd-useradd"></a>

### useradd

`sudo useradd -m -d 家目录 -s Shell -g 主组 用户` · [用户与用户组管理](/posts/linux-users/)

建账号。-m 创建家目录，-g 需要已有的组，示例假定存在 users 组。

~~~bash
# sudo useradd -m -d /home/labreview -s /bin/bash -g users labreview
~~~

<a id="cmd-userdel"></a>

### userdel

`sudo userdel [-r] 用户` · [用户与用户组管理](/posts/linux-users/)

删除账号。-r 还会删家目录和邮件池，只对刚建且已退出、无保留数据的测试账号用。

~~~bash
# sudo userdel -r labreview
~~~

<a id="cmd-vi"></a>

### vi

`vi 文件名` · [Vim 编辑器](/posts/linux-vim/)

系统默认的 vi 实现可能不是 Vim，高级操作以 Vim 为准。

~~~bash
vi main.c
~~~

<a id="cmd-vim"></a>

### vim

`vim 文件名` · [Vim 编辑器](/posts/linux-vim/)

打开文件，按 i 输入下方对应代码，按 Esc 后输入 :wq 并回车。三个文件分别保存。

~~~bash
vim add.h
~~~

<a id="cmd-wc"></a>

### wc

`wc [-lwc] 文件` · [文件内容与文本处理](/posts/linux-text/)

依次统计换行符、空白分隔的词、字节。-m 数字符。

~~~bash
wc -lwc demo.log
~~~

<a id="cmd-whereis"></a>

### whereis

`whereis 命令名` · [文件查找与内容检索](/posts/linux-search/)

查常见位置的程序、源码和手册路径。

~~~bash
whereis bash
~~~

<a id="cmd-which"></a>

### which

`which 命令名` · [文件查找与内容检索](/posts/linux-search/)

在 PATH 里找外部程序。

~~~bash
which bash
~~~

<a id="cmd-who"></a>

### who

`who` · [用户与用户组管理](/posts/linux-users/)

查看系统记录的登录会话。

~~~bash
who
~~~

<a id="cmd-whoami"></a>

### whoami

`whoami` · [用户与用户组管理](/posts/linux-users/)

显示当前有效用户的名字。

~~~bash
whoami
~~~

<a id="cmd-zip"></a>

### zip

`zip -r 包名.zip 目录` · [压缩与解压](/posts/linux-archive/)

递归压缩目录。

~~~bash
zip -r code.zip src
~~~
