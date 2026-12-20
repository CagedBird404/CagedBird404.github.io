---
title: "3递增运算符重载"
published: 2026-11-16
category: ACM竞赛模板
tags: ["C++基础补充"]
description: "3递增运算符重载的学习实现与使用笔记。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

先猜一下，`p1` 从零开始，`cout << ++(++p1)` 会输出几？

这里的 `++` 同时给 `a`、`b` 各加 1，`<<` 输出的又是两者之和。连加两次以后，两个成员都变成 2，所以输出 4。

## 使用说明

前置版本 `operator++()` 改完再返回 `*this` 的引用，外面那次 `++` 就继续改同一个对象。`text01()` 三行依次输出 `0、4、4`。

后置版本 `operator++(int)` 多写的 `int` 只用来区分重载。先存一份旧值，再给自己加 1，最后把旧值按值返回。`text02()` 重新建了对象，所以三行是 `0、0、2`。

后置版本不能把局部副本的引用返回去，函数一结束，那个副本就没了。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include<bits/stdc++.h>
using namespace std;

class Person
{
    friend ostream & operator<<(ostream& cout, Person p1);

public:

    //重载前置++运算符
    Person& operator++()
    {
        this -> a++;
        this -> b++;
        return *this;
    }

    Person operator++(int) //int 代表占位参数，可以用于区分前置++和后置++
    {
        Person p1 = *this;
        this -> a++;
        this -> b++;
        return p1;// 返回值，返回的引用是局部引用，会被释放
    }
    //重载后置++运算符
    
    int a = 0;
    int b = 0;
};

ostream & operator<<(ostream& cout, Person p1)
{
    cout << p1.a + p1.b;
    return cout;
}



void text01()
{
    Person p1;
    cout << p1 << endl;
    cout << ++(++p1) << endl;
    cout << p1 << endl;
}

void text02()
{
    Person p1;
    cout << p1 << endl;
    cout << p1++ << endl;
    cout << p1 << endl;
}

int main(){
    text01();
    text02();
}
```

## 相关知识点

[迭代器](/posts/acm-keywords/#iterator) · [复杂度](/posts/acm-keywords/#complexity)

- [STL 迭代器](/posts/acm-89b5bc55087e/)
- [STL vector](/posts/acm-e019318b825d/)
- [板子简洁版](/posts/acm-32e5ca0175a7/)
- [01背包问题](/posts/acm-b56927a13e82/)

