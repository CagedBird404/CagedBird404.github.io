---
title: "进程与作业管理"
published: 2026-12-16
category: Linux
description: "终端被程序占住了，怎样让它继续跑，同时拿回提示符？"
---

[返回 Linux 专题](/posts/linux-index/) · [命令速查](/posts/linux-keywords/)

终端被程序占住了，怎样让它继续跑，同时拿回提示符？

PID 是系统里的进程编号，%1 是当前 Shell 的作业编号。一个管道作业可以含多个进程。下面在新开的交互式 Bash 里练习。

## 命令总览

| 命令格式 | 作用 |
| --- | --- |
| `ps aux` | 查看进程快照 |
| `top` | 动态看 CPU 和内存 |
| `sleep 秒数` | 用等待命令模拟耗时任务 |
| `jobs -l` | 列出本 Shell 的作业和 PID |
| `bg %编号` | 让暂停的作业在后台继续 |
| `fg %编号` | 把作业带回前台 |
| `kill -信号 PID` | 发送信号 |

## ps

查看进程快照。a 放宽用户限制，x 包含无控制终端的进程，u 选择面向用户的列。

~~~bash
ps aux | head -n 5
ps -p $$ -o pid,stat,cmd
~~~

## top

动态看 CPU 和内存，按 q 退出。

~~~bash
top
~~~

## sleep

用等待命令模拟耗时任务。

~~~bash
sleep 300  # 此时按 Ctrl+Z 暂停，回到提示符
~~~

## jobs

列出本 Shell 的作业和 PID。

~~~bash
jobs -l  # 假设显示 [1] Stopped
~~~

## bg

让暂停的作业在后台继续。

~~~bash
bg %1
jobs
~~~

## fg

把作业带回前台。

~~~bash
fg %1  # 再按 Ctrl+C 中断这个 sleep
~~~

## kill

发送信号。先看列表，再向自己刚启动的后台任务发终止请求。

~~~bash
kill -l
sleep 300 &
pid=$!
kill -TERM "$pid"
~~~

## 怎样读进程状态？

ps aux 依次列用户、PID、CPU 和内存占比、虚拟地址空间大小 VSZ、常驻内存 RSS、终端、状态、启动时间、累计 CPU 时间、命令。R 运行或就绪，S 可中断睡眠，D 不可中断睡眠，T 停止，Z 已退出待回收，I 空闲内核线程。小写 s 表示会话首进程，l 表示多线程，+ 表示前台进程组。Ctrl+Z 通常发 SIGTSTP，Ctrl+C 发 SIGINT，程序可以处理这些信号。

## 关键词

[`ps`](/posts/linux-keywords/#cmd-ps) · [`top`](/posts/linux-keywords/#cmd-top) · [`sleep`](/posts/linux-keywords/#cmd-sleep) · [`jobs`](/posts/linux-keywords/#cmd-jobs) · [`bg`](/posts/linux-keywords/#cmd-bg) · [`fg`](/posts/linux-keywords/#cmd-fg) · [`kill`](/posts/linux-keywords/#cmd-kill)

[06 文件权限管理](/posts/linux-permissions/) · [08 磁盘与存储管理](/posts/linux-storage/)
