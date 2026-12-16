---
title: "网络管理与诊断"
published: 2026-12-16
category: Linux
description: "域名能解析，为什么网页仍然打不开？"
---

[返回 Linux 专题](/posts/linux-index/) · [命令速查](/posts/linux-keywords/)

域名能解析，为什么网页仍然打不开？

我分别检查本机地址、路由、域名解析和服务监听。下面以本机和 example.com 为例。旧工具 ifconfig、netstat 来自 net-tools，nslookup 常由 dnsutils 提供。

## 命令总览

| 命令格式 | 作用 |
| --- | --- |
| `ip 子命令` | 看接口地址和路由表 |
| `ifconfig [接口]` | 看传统接口信息 |
| `ping -c 次数 主机` | 发送 ICMP 回显请求 |
| `nslookup 域名或地址` | 查询 DNS |
| `ss -lnt` | 查看本机监听中的 TCP 套接字 |
| `netstat -lnt` | 用旧工具看同类监听信息 |

## ip

看接口地址和路由表。

~~~bash
ip -br addr
ip route  # default 行通常给出默认路由
~~~

## ifconfig

看传统接口信息。

~~~bash
ifconfig lo  # 回环接口
~~~

## ping

发送 ICMP 回显请求，观察响应时间和丢包。

~~~bash
ping -c 3 127.0.0.1
ping -c 3 example.com
~~~

## nslookup

查询 DNS，反查依赖 PTR 记录。

~~~bash
nslookup example.com
nslookup 127.0.0.1
~~~

## ss

查看本机监听中的 TCP 套接字，-n 直接显示数字端口。

~~~bash
ss -lnt
~~~

## netstat

用旧工具看同类监听信息。

~~~bash
netstat -lnt
~~~

## ping 通能证明网页可用吗？

只能说明收到了回显。网页还依赖 TCP 或 QUIC、TLS 和应用服务。反过来，禁用 ICMP 的站点也可能正常访问。参见[端口和套接字](/posts/network-socket/)。

## 关键词

[`ip`](/posts/linux-keywords/#cmd-ip) · [`ifconfig`](/posts/linux-keywords/#cmd-ifconfig) · [`ping`](/posts/linux-keywords/#cmd-ping) · [`nslookup`](/posts/linux-keywords/#cmd-nslookup) · [`ss`](/posts/linux-keywords/#cmd-ss) · [`netstat`](/posts/linux-keywords/#cmd-netstat)

[09 压缩与解压](/posts/linux-archive/) · [11 软件安装与环境配置](/posts/linux-env/)
