---
title: "初始化列表"
published: 2026-11-16
category: ACM竞赛模板
tags: ["C++基础补充"]
description: "列表法：作用为初始化属性\r 语法：构造函数():属性1(值1),属性2(值2)"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

构造函数的花括号里什么也没写，`a、b、c` 是什么时候有值的？答案就在参数列表后面的 `: a(aa), b(bb), c(cc)`。执行函数体之前，这三个成员已经用传进来的值初始化好了。

## 使用说明

下面的 `main` 是空的。试着在里面写 `Person p(1, 2, 3);`，`p.a`、`p.b`、`p.c` 就分别是 `1、2、3`。只写 `Person p;` 会编译失败，这个类没有能无参调用的构造函数。

成员按它们**在类里声明的顺序**初始化。哪怕把 `c(cc)` 写到列表最前面，先初始化的还是 `a`。如果 `b` 要用 `a` 的值，就得把 `a` 声明在 `b` 前面。引用成员和没有类内初值的 `const int` 成员也要在进入构造函数体之前完成初始化。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
列表法：作用为初始化属性
语法：构造函数():属性1(值1),属性2(值2)
*/
#include<bits/stdc++.h>
using namespace std;

class Person
{
public:
    int a;
    int b;
    int c;
    // 初始化列表
    Person(int aa,int bb,int cc):a(aa),b(bb),c(cc)
    {

    }
};
int main()
{

}
```

## 相关知识点

[迭代器](/posts/acm-keywords/#iterator) · [复杂度](/posts/acm-keywords/#complexity)

- [STL 迭代器](/posts/acm-89b5bc55087e/)
- [STL vector](/posts/acm-e019318b825d/)
- [板子简洁版](/posts/acm-32e5ca0175a7/)
- [01背包问题](/posts/acm-b56927a13e82/)

