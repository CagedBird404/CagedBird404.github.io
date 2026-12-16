---
title: "Vim 编辑器"
published: 2026-12-16
category: Linux
description: "怎样从一个空文件写到能编译的 C 程序？"
---

[返回 Linux 专题](/posts/linux-index/) · [命令速查](/posts/linux-keywords/)

怎样从一个空文件写到能编译的 C 程序？

在新的空目录建立 demo 项目。后两篇沿用这里的三个文件。Vim 进入时通常在普通模式，按 i 开始输入，按 Esc 返回普通模式，按冒号进入命令行。下面的按键逐个练习，不要把按键名称写进源码。

## 命令总览

| 命令格式 | 作用 |
| --- | --- |
| `mkdir 项目目录` | 建立项目并进入 |
| `vim 文件名` | 打开文件 |
| `vi 文件名` | 系统默认的 vi 实现可能不是 Vim |

## mkdir

建立项目并进入。

~~~bash
mkdir demo && cd demo
~~~

## vim

打开文件，按 i 输入下方对应代码，按 Esc 后输入 :wq 并回车。三个文件分别保存。

~~~bash
vim add.h
vim add.c
vim main.c
~~~

## vi

系统默认的 vi 实现可能不是 Vim，高级操作以 Vim 为准。

~~~bash
vi main.c  # 查看后按 Esc，再输入 :q 回车
~~~

## 三个文件各管什么

add.h 告诉调用者函数的名字、参数和返回类型。

~~~c
#ifndef ADD_H
#define ADD_H
int add(int a, int b);
#endif
~~~

add.c 负责计算。我特意把结果存进 sum，下一篇可以在调试器里观察它。

~~~c
#include "add.h"

int add(int a, int b) {
    int sum = a + b;
    return sum;
}
~~~

main.c 调用函数并输出结果。没有从命令行指定 LEFT，就用 2。

~~~c
#include <stdio.h>
#include "add.h"
#ifndef LEFT
#define LEFT 2
#endif

int main(void) {
    int result = add(LEFT, 3);
    printf("%d\n", result);
    return 0;
}
~~~

## 在 main.c 里练习

从普通模式开始。尖括号表示按键，冒号命令和搜索要回车。编辑练习后用 :q! 放弃试改，保留上面保存的版本。

~~~text
gg           回到首行
G            去末行
8G           去第 8 行
0            去行首
$            去行尾
i            进入插入模式
<Esc>        退回普通模式
/add         向后搜索 add
n            下一处匹配
N            上一处匹配
yy           复制当前行
p            粘贴到下一行
dd           删除当前行
4dd          从当前行删除四行
u            撤销一次
Ctrl+r       重做一次
:%s/result/answer/g   全文逐行替换所有匹配
:vsp add.c   垂直分屏打开 add.c
Ctrl+w w     切换窗口
:q           关闭当前窗口，未保存时可能被阻止
:q!          强制关闭，可能丢失修改
:w           保存
:wq          保存并关闭
~~~

## 怎么复制四行？

普通模式下 4yy 复制四行，p 粘贴一次。4p 会把已有内容重复粘贴四次。gg 回文件开头，自动缩进整个文件用 gg=G。

## 关键词

[`mkdir`](/posts/linux-keywords/#cmd-mkdir) · [`vim`](/posts/linux-keywords/#cmd-vim) · [`vi`](/posts/linux-keywords/#cmd-vi)

[12 常用系统命令与帮助](/posts/linux-help/) · [14 GCC 编译与 GDB 调试](/posts/linux-debug/)
