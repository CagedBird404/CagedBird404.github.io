---
title: "7函数调用运算符重载"
published: 2026-11-16
category: ACM竞赛模板
tags: ["C++基础补充"]
description: "7函数调用运算符重载的学习实现与使用笔记。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

`MyAdd()(100, 100)` 连着两对括号，拆开看就好懂了。第一对 `MyAdd()` 创建一个临时对象，第二对 `(100, 100)` 调用这个对象的 `operator()`。

对象也能像函数一样用，所以这种对象常叫仿函数。

## 使用说明

`Person p1;` 后面写 `p1("Hello World");`，实际调用 `p1.operator()("Hello World")`，直接把字符串输出。

`MyAdd add;` 后面写 `add(10, 20)`，调用的就是另一个类里的 `operator()`，这次返回两个整数的和。程序三行依次是 `Hello World`、`30`、`200`。

这两个类都没存额外数据。要是写一个带参数的比较器，也可以先把比较时要用的值存在对象里，每次调用就不用重传了。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include<bits/stdc++.h>
using namespace std;

class Person
{
public:

    void operator()(string s)
    {
        cout << s << endl;
    }

};

class MyAdd
{
public:
    int operator()(int a,int b)
    {
        return a + b;
    }
};

void text01()
{
    Person p1;
    p1("Hello World");
    //由于使用起来，很像函数调用，所以称为仿函数
    MyAdd add;
    int ret = add(10,20);
    cout << ret << endl;
    cout << MyAdd()(100,100) << endl;//匿名对象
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

