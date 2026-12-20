---
title: "单向链表"
published: 2026-11-16
category: ACM竞赛模板
tags: ["C++基础补充"]
description: "单向链表的学习实现与使用笔记。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

单链表每次尾插都从头走到末尾，插完 `n` 个数得花 `O(n²)` 时间。这里多留一个尾指针 `e`，新节点 `k` 来了，先让 `e->next` 指向它，再把 `e` 挪到 `k`。两句的顺序别写反。

## 使用说明

头节点 `f` 不存输入的数据。空表时 `e == f`，所以第一个数也能照常接到后面。输出从 `f->next` 开始，沿着 `next` 一直走到空指针。

先读组数 `TT`，每组读到 `0` 为止。比如输入 `2 8 3 0 0`，第一组依次输出 `8 3`，第二组一上来就是 `0`，只输出一个空行。这里的 `0` 是结束标记，不能当作普通元素存进去。

尾插一次 `O(1)`。一组有 `n` 个数，建表和遍历各用 `O(n)` 时间，节点占 `O(n)` 空间。这里只往后走，没释放节点，多组数据会一直占着内存。用完后从 `f` 开始，每次先保存后继，再 `delete` 当前节点，最后一个也要释放。

`#define int long long` 连节点里的 `a` 和函数接口里的 `int` 都会替换。只有数据值需要 64 位时，用 `using i64 = long long` 单独声明它就够了。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;


struct node
{
    int a;
    node* next;
};

void solve()
{
    node* f = new node; // 开头
    f -> next = NULL;
    node* e = f; // 结尾
    int x;
    while(cin >> x)
    {
        if(x == 0) break;
        node* k = new node;
        k -> next = NULL;
        k -> a = x;
        e -> next = k;
        e = k;
    }
    node* p = f -> next;
    while(p != NULL)
    {
        cout << p -> a << " ";
        p = p-> next;
    }
}

signed main()
{
    ios::sync_with_stdio(false);
    cin.tie(nullptr);                
    cout << setiosflags(ios::fixed) << setprecision(2); 
    int TT = 1;
    cin >> TT; 
    while (TT--)
    {
        solve(); 
        cout << endl;
    }
}
```

## 相关知识点

[迭代器](/posts/acm-keywords/#iterator) · [复杂度](/posts/acm-keywords/#complexity)

- [STL 迭代器](/posts/acm-89b5bc55087e/)
- [STL vector](/posts/acm-e019318b825d/)
- [板子简洁版](/posts/acm-32e5ca0175a7/)
- [01背包问题](/posts/acm-b56927a13e82/)

