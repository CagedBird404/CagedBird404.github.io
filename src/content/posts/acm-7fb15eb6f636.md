---
title: "构造函数的调用规则"
published: 2026-11-16
category: ACM竞赛模板
tags: ["C++基础补充"]
description: "默认情况下，c++编译器至少给一个类添加三个函数\r 1、默认构造函数\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

只写了 `Person(int age)`，再写 `Person p;`，为什么编译不过？因为这里没传参数，编译器得找到一个可以不带实参调用的构造函数，也就是默认构造函数。

## 使用说明

没有自己声明构造函数时，编译器通常会隐式声明一个默认构造函数。一旦写了上面这个有参构造，或者自己写了拷贝构造，就不会再自动补这个默认构造了。确实需要时可以在类里写 `Person() = default;`，还得保证基类和成员都能这样初始化。

有个容易混的地方，`Person(int age = 0)` 虽然有形参，也能不传参数调用，它本身就算默认构造函数。

拷贝构造和析构各有自己的生成规则。比如只声明 `Person(int age)`，一般仍有隐式拷贝构造。它会逐个拷贝基类和成员，碰到裸指针就只复制地址。隐式析构也会调用成员和基类的析构函数。下面注释里“至少添加三个函数”的说法太绝对了。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
默认情况下，c++编译器至少给一个类添加三个函数
1、默认构造函数
2、默认析构函数（都是无参，函数体为空）
3、默认拷贝构造函数，对属性进行值拷贝

* 如果用户定义有参构造函数 c++不再提供无参构造函数 但是会提供默认构造函数
* 如果用户定义拷贝构造函数 c++不会再提供其他构造函数
*/
#include<bits/stdc++.h>
using namespace std;

int main(){
    
}
```

## 相关知识点

[迭代器](/posts/acm-keywords/#iterator) · [复杂度](/posts/acm-keywords/#complexity)

- [STL 迭代器](/posts/acm-89b5bc55087e/)
- [STL vector](/posts/acm-e019318b825d/)
- [板子简洁版](/posts/acm-32e5ca0175a7/)
- [01背包问题](/posts/acm-b56927a13e82/)

