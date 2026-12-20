---
title: "1成员变量和成员函数分开储存"
published: 2026-11-16
category: ACM竞赛模板
tags: ["C++基础补充"]
description: "在c++中成员变量和成员函数分开存储\r 只有非静态成员变量才属于类上的对象"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

算 `sizeof(Person)` 时，先想一下，假如现在有一百个 `Person`，哪些东西得存一百份？

每个对象都要有自己的 `a`。静态成员 `b` 只存一份，成员函数的代码也不用往每个对象里塞一份。

## 使用说明

在常见的 `int` 占 4 字节的环境里，这个类的对象通常也占 4 字节。`b` 有自己的存储空间，只是这块空间不计入 `sizeof(Person)`。

有两点不能靠数变量个数来猜。成员之间或结尾可能有对齐填充，空类的独立对象也得占空间，通常是 1 字节。下面的 `Person` 已经有成员 `a`，并非空类。代码只定义了 `p1`，要看本机结果可以输出 `sizeof(p1)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
在c++中成员变量和成员函数分开存储
只有非静态成员变量才属于类上的对象
*/
#include<bits/stdc++.h>
using namespace std;

class Person
{
public:
    int a;
    static int b;
};
int Person::b = 10;

int main()
{
    Person p1;//空的情况下，占用一个字节
              //非空才是正常字节计算
              //静态是不占字节的，他不属于类上对象
              //成员函数都不属于类的对象上
}
```

## 相关知识点

[迭代器](/posts/acm-keywords/#iterator) · [复杂度](/posts/acm-keywords/#complexity)

- [STL 迭代器](/posts/acm-89b5bc55087e/)
- [STL vector](/posts/acm-e019318b825d/)
- [板子简洁版](/posts/acm-32e5ca0175a7/)
- [01背包问题](/posts/acm-b56927a13e82/)

