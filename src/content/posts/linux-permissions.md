---
title: "文件权限管理"
published: 2026-12-16
category: Linux
description: "为什么能读文件，却删不掉它？"
---

[返回 Linux 专题](/posts/linux-index/) · [命令速查](/posts/linux-keywords/)

为什么能读文件，却删不掉它？

我先看文件本身，再看它所在的目录。普通文件的 r、w、x 分别允许读、改、执行。目录的 r 能列名字，w 能修改目录项，x 能穿过目录。删除通常需要父目录的 w 和 x，还受粘滞位等限制。

## 命令总览

| 命令格式 | 作用 |
| --- | --- |
| `ls -ld 路径` | 查看目录本身的权限 |
| `chmod 权限 文件` | 修改访问权限 |
| `umask [掩码]` | 查看或设置新建时要去掉的权限位 |
| `chgrp 组 文件` | 改所属组 |
| `sudo chown 用户:组 文件` | 同时指定所有者和组 |

## ls

查看目录本身的权限。

~~~bash
ls -ld .
touch review.txt
ls -l review.txt
~~~

## chmod

修改访问权限。r=4、w=2、x=1，各组独立相加。

~~~bash
chmod 640 review.txt  # rw- r-- ---
chmod u+x review.txt  # 740，仅演示权限位
chmod u-x review.txt
~~~

## umask

查看或设置新建时要去掉的权限位。括号限制影响范围，示例名称要未被占用。

~~~bash
(umask 022; touch mask.txt; mkdir mask-dir; ls -ld mask.txt mask-dir)
~~~

## chgrp

改所属组，通常只能改到自己加入的组。

~~~bash
chgrp "$(id -gn)" review.txt
~~~

## chown

同时指定所有者和组，这里设为当前用户和主组。

~~~bash
sudo chown "$(id -un):$(id -gn)" review.txt
~~~

## 怎样读 drwxr-xr-x？

首位 d 是目录，普通文件是 -，l 是符号链接，s 是套接字，c 是字符设备，b 是块设备，p 是命名管道。后面按所有者、所属组、其他人分组，得到 755。所有者可以变更。没有默认 ACL 时，常见创建请求 0666 和 0777 经 022 屏蔽后得到 0644 和 0755。按位清除不会凭空增加执行位。

## 关键词

[`ls`](/posts/linux-keywords/#cmd-ls) · [`chmod`](/posts/linux-keywords/#cmd-chmod) · [`umask`](/posts/linux-keywords/#cmd-umask) · [`chgrp`](/posts/linux-keywords/#cmd-chgrp) · [`chown`](/posts/linux-keywords/#cmd-chown)

[05 用户与用户组管理](/posts/linux-users/) · [07 进程与作业管理](/posts/linux-process/)
