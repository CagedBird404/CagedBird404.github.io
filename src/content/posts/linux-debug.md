---
title: "GCC 编译与 GDB 调试"
published: 2026-12-16
category: Linux
description: "怎样亲眼看到两个实参传进函数，再带着结果返回？"
---

[返回 Linux 专题](/posts/linux-index/) · [命令速查](/posts/linux-keywords/)

怎样亲眼看到两个实参传进函数，再带着结果返回？

在上一篇的 demo 目录操作。预处理展开头文件和宏，编译生成汇编，汇编生成目标文件，链接把目标文件和库组合成可执行文件。

## 命令总览

| 命令格式 | 作用 |
| --- | --- |
| `gcc [选项] 源文件… -o 输出名` | 先独立编译只有 add 函数的文件 |
| `gdb 可执行文件` | 加载带调试信息的程序 |

## gcc

先独立编译只有 add 函数的文件，再构建整个项目。-c 不链接，-Wall 开启一组常用警告，-g 加调试信息，-O0 方便逐行观察，-I. 加入当前头文件目录，-D 定义宏。

~~~bash
gcc -Wall -g -O0 -c add.c -o add.o
gcc -Wall -g -O0 -I. -DLEFT=2 main.c add.c -o demo
./demo  # 5
~~~

## gdb

加载带调试信息的程序，下面的调试指令都在 GDB 提示符里输入。

~~~bash
gdb ./demo
~~~

## 在 GDB 里走两遍

第一遍从 main 逐行走。左栏是实际输入，右栏解释观察点。start 会设置临时断点并启动程序。

~~~text
start            停在 main 开头
list main.c:8    查看第 8 行附近的源码
step             执行调用并进入 add
print a          查看第一个参数，预期为 2
display b        每次停下自动显示 b，记下显示编号
next             执行加法，停在 return 前
p sum            print 的简写，预期为 5
undisplay 1      假设显示编号为 1，取消跟踪
finish           运行到当前函数返回
continue         继续执行到结束
~~~

第二遍直接停在加法处。run 从头运行，能否停下取决于实际命中的断点。下面假设断点编号是 2，以 info breakpoints 的结果为准。

~~~text
break add.c:4       在第 4 行设断点，简写 b add.c:4
info breakpoints    列出断点和编号
run                 重新运行
disable 2           禁用编号 2 的断点，保留记录
n                   next 的简写，不进入调用的函数
p sum               查看刚得到的值
c                   continue 的简写
quit                退出，简写 q
~~~

我的记法是 step 跟进函数，next 把调用当作一步，finish 走完当前函数。断点编号、源码行号、自动显示编号是三套不同的数字。

## 停在断点时怎样临时跳过它？

假设断点编号为 2，先禁用，想恢复时再启用。要按位置下断点，可以用函数名。

~~~text
info breakpoints
disable 2
enable 2
b add
~~~

## 为什么只编译 main.c 会报 undefined reference to add？

头文件给出了声明，链接时还需要函数实现。将 add.c 一起交给 GCC，或链接 add.o。试着把 -DLEFT=2 换成 -DLEFT=7 重新构建，输出应变成 10。

## 关键词

[`gcc`](/posts/linux-keywords/#cmd-gcc) · [`gdb`](/posts/linux-keywords/#cmd-gdb)

[13 Vim 编辑器](/posts/linux-vim/) · [15 Makefile 自动化构建](/posts/linux-make/)
