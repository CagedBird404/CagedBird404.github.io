---
title: "2类做友元"
published: 2026-11-16
category: ACM竞赛模板
tags: ["C++基础补充"]
description: "2类做友元的学习实现与使用笔记。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

如果一个类里有好几个成员函数都要访问 `Building` 的内部数据，可以让整个类做友元。这里 `Building` 写了 `friend class goodgay;`，所以 `goodgay::visit()` 能同时读到公开的 `ke` 和私有的 `wo`。

## 使用说明

两个类相互引用时，声明顺序容易卡住。开头先写 `class Building;`，编译器知道有这么个类型，就能声明 `Building *build;`。等 `Building` 定义完整，再写构造函数和 `visit()`，这时才能创建对象、访问成员。

运行 `text01()`，两行依次是 `fangwen: keting` 和 `fangwen: woshi`。友元关系是单向的，反过来并不自动成立。

这里的裸指针只是为了演示。指针也能指向已有的对象，不一定要 `new`。例子里的 `new Building` 没有对应的释放，实际使用时要处理好这块内存的归属和生命周期。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include<bits/stdc++.h>
using namespace std;

class Building; //类的声明

class goodgay
{
    
public:

    goodgay();
    void visit();

    Building *build;
};

class Building
{
    
    friend class goodgay;

public:

    Building();
    string ke;

private: 
    
    string wo;

};
//类外写成员函数
Building::Building()
{
    ke = "keting";
    wo = "woshi";
}

goodgay::goodgay()
{
    build = new Building;//类内的指针都要开辟新空间
}

void goodgay::visit()
{
    cout << "fangwen: " << build -> ke << endl;
    cout << "fangwen: " << build -> wo << endl;
}

void text01()
{
    goodgay p1;
    p1.visit();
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

