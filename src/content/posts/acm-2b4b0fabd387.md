---
title: "3继承中的对象模型"
published: 2026-11-16
category: ACM竞赛模板
tags: ["C++基础补充"]
description: "对于析构和构造函数\r 顺序是： 父类构造 -> 子类构造 -> 子类析构 -> 父类析构"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

`son` 里只写了一个 `int d;`，为什么 `sizeof(k)` 比一个整数大？

一个 `son` 对象里还包含一个 `base` 子对象。把它展开看，有 `a`、`b`、`c`，再加上 `son` 自己的 `d`，一共四个整数。`c` 是私有的，派生类不能直接读它，它占的空间还在。

## 使用说明

用 64 位 MinGW GCC 15.1 编译运行，输出 `16`。每个 `int` 占 4 字节，四个正好 16 字节。换平台时还得看类型大小和内存对齐，别把 16 当成固定答案。

构造时先把 `base` 那部分构造好，再初始化 `son` 自己的成员，最后运行 `son` 的构造函数体。析构顺序反过来，先执行 `son` 的析构函数体，再销毁它自己的成员，最后析构 `base`。例子里只打印大小，没有打印这些调用过程。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
对于析构和构造函数
顺序是： 父类构造 -> 子类构造 -> 子类析构 -> 父类析构
*/

#include<bits/stdc++.h>
using namespace std;

//继承中的对象模型
class base
{
public:

    int a;

protected:

    int b;

private:

    int c;
};
//对象中的私有也会继承到子类中，占内存
//父类中所有非静态成员属性都会被继承到子类
//父类中私有成员属性 只是被编译器隐藏了，不能访问但是被继承下去了

class son:public base
{
public:

    int d;
};

void text01()
{
    son k;
    cout << sizeof(k) << endl;
}

int main(){
    text01();
}
```

## 相关知识点

[迭代器](/posts/acm-keywords/#iterator) · [复杂度](/posts/acm-keywords/#complexity)

- [STL 迭代器](/posts/acm-89b5bc55087e/)
- [STL vector](/posts/acm-e019318b825d/)
- [板子简洁版](/posts/acm-32e5ca0175a7/)
- [01背包问题](/posts/acm-b56927a13e82/)

