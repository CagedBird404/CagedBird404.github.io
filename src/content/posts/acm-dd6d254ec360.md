---
title: "类对象作为类成员"
published: 2026-11-16
category: ACM竞赛模板
tags: ["C++基础补充"]
description: "类对象作为类成员的学习实现与使用笔记。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

`Person` 里有一个 `Phone p;`。问题在于，`Phone` 只有接收字符串的构造函数。如果打算进了 `Person` 的构造函数体再给 `p` 赋值，前面那一步就过不去，编译器不知道该怎么先把 `p` 构造出来。

## 使用说明

所以用初始化列表 `name(s1), p(s2)`。传入 `"zhangsan"` 和 `"huawei"`，先初始化 `name`，再用第二个字符串构造 `p`，最后才执行 `Person` 的构造函数体。

成员按**类内声明顺序**初始化。哪怕把列表写成 `p(s2), name(s1)`，这里还是 `name` 在前。析构时先执行 `Person` 的析构函数体，再依次销毁 `p`、`name`。

这份代码的 `main` 是空的。即使调用 `text1()`，那行没起名字的 `Person` 也是个临时对象，语句结束就销毁了，程序没有打印内容。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*

*/
#include<bits/stdc++.h>
using namespace std;

//类对象作为类成员
class Phone
{
public:
    Phone(string s)
    {
        pname = s;
    }
    string pname;
};

class Person
{
public:

    Person(string s1,string s2):name(s1),p(s2) // 先构造phone,后释放phone
    {

    }

    string name;
    Phone p;
};

void text1()
{
    Person("zhangsan","huawei");
}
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

