---
title: "拷贝构造函数调用时机"
published: 2026-11-16
category: ACM竞赛模板
tags: ["C++基础补充"]
description: "调用使用时机一般有三种\r  使用一个已经创造完毕的对象来初始化一个新对象\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

看到 `Person p2(p1);`，先看 `p2` 是不是刚创建的。这里要用已有对象 `p1` 初始化一个新对象，所以调用拷贝构造函数，把 `mAge` 复制过去。若两个对象都已经存在，再写 `p2 = p1;`，走的就是拷贝赋值。

## 使用说明

把下面三处放在一起看，能分清哪些拷贝实际发生了。

- `main` 先用 `20` 构造 `p1`，再用 `p1` 拷贝构造 `p2`。离开作用域时先析构 `p2`，再析构 `p1`。这就是原程序的全部输出顺序。
- 如果调用 `text1()`，`dowork(p)` 的形参按值传递，因此要从左值 `p` 拷贝构造一个新对象。只想读它的话，形参可以改为 `const Person&`。
- 如果调用 `text3()`，`dowork2()` 返回的是有名字的局部对象 `p1`。编译器可以直接在返回值的位置构造它，这叫具名返回值优化（NRVO）。即使是 C++17，这一步优化也不保证发生。这个类没有移动构造函数，未做 NRVO 时会拷贝一次。C++17 下用这个同类型的返回值初始化 `p` 不再多拷贝一次。

`main` 没有调用后两个示例。只跑原程序，看不到传参和返回值这两部分的日志。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
调用使用时机一般有三种
* 使用一个已经创造完毕的对象来初始化一个新对象
* 值传递的方式给函数参数传值
* 以值方式返回局部对象
*/
#include<bits/stdc++.h>
using namespace std;

class Person{
public:
    Person(){
        cout << "无参构造函数！" << endl;
        mAge = 0;
    }
    Person(int age)
    {
        cout << "有参构造函数！" << endl;
        mAge = age;
    }
    Person(const Person &p)
    {
        cout << "拷贝构造函数！" << endl;
        mAge = p.mAge;
    }
    ~Person()
    {
        cout << "析构函数！" << endl;
    }

private:
    int mAge;
};

//值传递的方式给函数参数传值
void dowork(Person p) //这只是一个临时的参数，属于新构造一个，不会改变原p的值
{
     
}

void text1()
{
    Person p;
    dowork(p);//属于拷贝构造函数
}

//值方式返回局部对象
Person dowork2()
{
    Person p1;
    return p1;
}

void text3()
{
    Person p = dowork2();// 属于拷贝构造函数
}
int main()
{
    //使用一个已经创造完毕的对象来初始化一个新对象
    Person p1(20);
    Person p2(p1);
}
```

## 相关知识点

[迭代器](/posts/acm-keywords/#iterator) · [复杂度](/posts/acm-keywords/#complexity)

- [STL 迭代器](/posts/acm-89b5bc55087e/)
- [STL vector](/posts/acm-e019318b825d/)
- [板子简洁版](/posts/acm-32e5ca0175a7/)
- [01背包问题](/posts/acm-b56927a13e82/)

