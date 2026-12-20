---
title: "6菱形继承"
published: 2026-11-16
category: ACM竞赛模板
tags: ["C++基础补充"]
description: "菱形继承，又叫钻石继承"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

`sheep` 和 `tuo` 都继承了 `animal`，`yt` 又同时继承它们。顺着两条路往上找，都能走到 `animal`，画出来就是个菱形。

关键看 `yt` 里面到底有几份 `animal::a`。这决定了从一边改值，另一边能不能看见。

## 使用说明

两条路都用了 `virtual public animal`，所以同一个 `yt` 对象里只有一份共享的 `animal` 子对象。

先写 `k.sheep::a = 18;`，再写 `k.tuo::a = 28;`。这两次改的是同一个整数，最后读 `k.sheep::a`、`k.tuo::a` 和 `k.a`，三行全是 `28`。

如果两边都去掉 `virtual`，就会各存一份。前两种限定写法分别读到 `18` 和 `28`，但最后的 `k.a` 有歧义，整段代码会编译失败。

下面注释用两个指针作解释，具体内存布局要看编译器。虚继承保证的是共享这份虚基类子对象。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
菱形继承，又叫钻石继承
*/
#include<bits/stdc++.h>
using namespace std;

class animal
{
public:

    int a = 10;

};
//利用虚继承 解决菱形继承问题
//加上virtual 后animal被称为虚基类
//底层是将继承两个数据改为两个指针，sheep和tuo对yt传下去的是两个指针，他们对应一个数据
class sheep : virtual public animal
{

};

class tuo : virtual public animal
{};

class yt : public sheep , public tuo
{};

void text01()
{
    yt k;
    //这份数据 只需要一份就可以 但是菱形数据有两份 浪费资源
    
    k.sheep::a = 18;
    k.tuo::a = 28;
    cout << k.sheep::a << endl << k.tuo :: a << endl << k.a << endl;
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

