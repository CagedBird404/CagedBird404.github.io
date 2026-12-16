---
title: "用户与用户组管理"
published: 2026-12-16
category: Linux
description: "我是谁、属于哪些组、谁还登录着？"
---

[返回 Linux 专题](/posts/linux-index/) · [命令速查](/posts/linux-keywords/)

我是谁、属于哪些组、谁还登录着？

账号由 UID 标识，组由 GID 标识。一个用户有主组，还可以加入附加组。前几条可以直接看，创建和删除账号只在有管理权限的练习虚拟机里操作。先确认没有同名账号和家目录。

## 命令总览

| 命令格式 | 作用 |
| --- | --- |
| `whoami` | 显示当前有效用户的名字 |
| `id [用户名]` | 查看 UID、GID 和组列表 |
| `who` | 查看系统记录的登录会话 |
| `finger [用户名]` | 查看本机账户信息 |
| `sudo [-u 用户] 命令` | 按授权临时以目标身份执行一条命令 |
| `sudo useradd -m -d 家目录 -s Shell -g 主组 用户` | 建账号 |
| `sudo passwd 用户` | 交互式设置密码 |
| `su - 用户` | 进入目标用户的登录环境 |
| `sudo userdel [-r] 用户` | 删除账号 |

## whoami

显示当前有效用户的名字。

~~~bash
whoami
~~~

## id

查看 UID、GID 和组列表。

~~~bash
id
id root
~~~

## who

查看系统记录的登录会话。

~~~bash
who
~~~

## finger

查看本机账户信息，许多发行版没有预装。

~~~bash
finger "$(whoami)"
~~~

## sudo

按授权临时以目标身份执行一条命令，默认通常是 root。

~~~bash
sudo whoami  # 通常输出 root
whoami  # 当前 Shell 身份没有改变
~~~

## useradd

建账号。-m 创建家目录，-g 需要已有的组，示例假定存在 users 组。

~~~bash
sudo useradd -m -d /home/labreview -s /bin/bash -g users labreview
id labreview
~~~

## passwd

交互式设置密码，输入时通常不回显。

~~~bash
sudo passwd labreview
~~~

## su

进入目标用户的登录环境，退出后返回。

~~~bash
su - labreview
whoami
exit
~~~

## userdel

删除账号。-r 还会删家目录和邮件池，只对刚建且已退出、无保留数据的测试账号用。

~~~bash
sudo userdel -r labreview
~~~

## 为什么 who 里找不到新建用户？

建账号只写入账户信息，没有产生登录会话。要检查账号是否存在，用 id 更合适。

## 关键词

[`whoami`](/posts/linux-keywords/#cmd-whoami) · [`id`](/posts/linux-keywords/#cmd-id) · [`who`](/posts/linux-keywords/#cmd-who) · [`finger`](/posts/linux-keywords/#cmd-finger) · [`sudo`](/posts/linux-keywords/#cmd-sudo) · [`useradd`](/posts/linux-keywords/#cmd-useradd) · [`passwd`](/posts/linux-keywords/#cmd-passwd) · [`su`](/posts/linux-keywords/#cmd-su) · [`userdel`](/posts/linux-keywords/#cmd-userdel)

[04 文件查找与内容检索](/posts/linux-search/) · [06 文件权限管理](/posts/linux-permissions/)
