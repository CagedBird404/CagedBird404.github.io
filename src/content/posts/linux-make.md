---
title: "Makefile 自动化构建"
published: 2026-12-16
category: Linux
description: "改了一个源文件，为什么不用把整个项目重新编译一遍？"
---

[返回 Linux 专题](/posts/linux-index/) · [命令速查](/posts/linux-keywords/)

改了一个源文件，为什么不用把整个项目重新编译一遍？

继续使用 demo 目录。Makefile 把构建关系写成规则。目标是要得到的文件，依赖是制作它需要的材料，下面缩进的命令告诉 make 怎样生成它。先将下方完整示例保存为 Makefile。

## 命令总览

| 命令格式 | 作用 |
| --- | --- |
| `make [-f 文件] [目标]` | 默认构建第一个普通目标 |

## Makefile 示例

规则写成 `目标: 依赖列表`，下一行的命令默认用一个真正的 Tab 开头。若复制后报 missing separator，先检查缩进。这里只在自己的练习目录使用 clean，它会删除列出的构建产物。

~~~makefile
CC := gcc
CFLAGS := -Wall -g -O0 -I.
OBJ := main.o add.o

# 默认目标
demo: $(OBJ)
	$(CC) $^ -o $@

main.o: main.c add.h
	$(CC) $(CFLAGS) -c $< -o $@

add.o: add.c add.h
	$(CC) $(CFLAGS) -c $< -o $@

.PHONY: clean
clean:
	rm -f $(OBJ) demo
~~~

把 add.o 那行展开，**目标** `$@` 是 add.o，**第一个依赖** `$<` 是 add.c。链接时 `$^` 代表去重后的全部普通依赖，即 main.o 和 add.o。声明 .PHONY 后，即使有文件叫 clean，也能执行清理规则。

GNU Make 默认依次找 GNUmakefile、makefile、Makefile。另存为其他名字时可以这样指定文件。

~~~bash
make -f Makefile demo
make -B  # 强制重新构建
~~~

## make

默认构建第一个普通目标。先预览，再实际构建，最后模拟 add.c 更新。

~~~bash
make -n
make
./demo  # 5
make  # 未修改时通常无需操作
touch add.c
make  # 重新生成 add.o，再链接 demo
make -n clean  # 只预览清理命令
~~~

## 如果改的是 add.h 呢？

两个目标文件都依赖 add.h，因此两者都应重编，再重新链接。make 主要比较修改时间，目标缺失或依赖比它新时重建。修改编译选项未必会触发重建，必要时用 make -B 强制构建。

## 关键词

[`make`](/posts/linux-keywords/#cmd-make)

[14 GCC 编译与 GDB 调试](/posts/linux-debug/)
