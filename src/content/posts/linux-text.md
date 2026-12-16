---
title: "文件内容与文本处理"
published: 2026-12-16
category: Linux
description: "怎样从一份日志里数出错误记录？"
---

[返回 Linux 专题](/posts/linux-index/) · [命令速查](/posts/linux-keywords/)

怎样从一份日志里数出错误记录？

这一篇和下一篇在同一目录练习。先确认没有同名的 demo.log。标准输出默认到终端，> 把它写进文件并清空旧内容，>> 追加，管道把左边的标准输出交给右边。

## 命令总览

| 命令格式 | 作用 |
| --- | --- |
| `echo "文字" > 文件` | 写入第一条记录 |
| `cat 文件…` | 顺序输出文件内容 |
| `head -n 行数 文件` | 只读开头几行 |
| `tail -n 行数 文件` | 看末尾 |
| `wc [-lwc] 文件` | 依次统计换行符、空白分隔的词、字节 |
| `grep -i 模式 文件` | 忽略大小写筛选 |

## echo

写入第一条记录，再追加两条。

~~~bash
echo "INFO ready" > demo.log
echo "ERROR disk" >> demo.log
echo "error timeout" >> demo.log
~~~

## cat

顺序输出文件内容。

~~~bash
cat demo.log
~~~

## head

只读开头几行。

~~~bash
head -n 2 demo.log
~~~

## tail

看末尾，-f 持续跟踪新增内容，用 Ctrl+C 结束跟踪。

~~~bash
tail -n 1 demo.log  # error timeout
tail -f demo.log
~~~

## wc

依次统计换行符、空白分隔的词、字节。-m 数字符。

~~~bash
wc -lwc demo.log  # 3 6 36 demo.log
echo "中" > word.txt
wc -mc word.txt  # UTF-8 下 2 个字符、4 字节，含换行
~~~

## grep

忽略大小写筛选，再交给 wc 数行。

~~~bash
grep -i error demo.log | wc -l  # 2
~~~

## 为什么有时少算一行？

wc -l 数换行符。最后一行如果没有换行符，就不会多计一次。

## 关键词

[`echo`](/posts/linux-keywords/#cmd-echo) · [`cat`](/posts/linux-keywords/#cmd-cat) · [`head`](/posts/linux-keywords/#cmd-head) · [`tail`](/posts/linux-keywords/#cmd-tail) · [`wc`](/posts/linux-keywords/#cmd-wc) · [`grep`](/posts/linux-keywords/#cmd-grep)

[02 目录与文件管理](/posts/linux-files/) · [04 文件查找与内容检索](/posts/linux-search/)
