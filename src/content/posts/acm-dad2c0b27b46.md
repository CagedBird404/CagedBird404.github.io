---
title: "深化-斐波那契"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法·搜索与分治"]
description: "深化-斐波那契的学习实现与使用笔记。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

算 `f(5)` 要用 `f(4)` 和 `f(3)`，展开 `f(4)` 又碰到一次 `f(3)`。递归越往下，重复算的越多。

开一个 `saved` 数组，初值都填 `-1`。第一次算完 `f(i)` 就把结果存进去，以后再问这一项，直接取出来。

## 使用说明

这里从第 1 项开始，前两项都是 1，所以输入 5 得到 5。判断条件写的是 `n <= 2`，输入 0 也会返回 1。如果题目约定 `F(0) = 0`，得单独处理。

每一项最多展开一次，时间 `O(n)`，缓存和递归栈都占 `O(n)`。记忆化省了计算次数，没把整数范围变大。用 32 位有符号 `int` 时，第 46 项还能存下，第 47 项就溢出了。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include<bits/stdc++.h>   //记忆化搜索
using namespace std;
int n;vector<int> saved(n+1,-1);
//进行优化，他会有很多分支，
int f(int n){           //计算很多重复数据，太慢，
    if(n<=2)            //将其保存，再调用，会快很多
    {                   //最后输出保存的数据就行
        return 1;
    }
    if(saved[n]==-1)
    {
        saved[n]=f(n-1)+f(n-2);
    }
    return saved[n];
}
int main(){
cin>> n;saved = vector<int> (n+1,-1);
cout<<f(n);
}
```

## 相关知识点

[DFS](/posts/acm-keywords/#dfs) · [BFS](/posts/acm-keywords/#bfs) · [二分查找](/posts/acm-keywords/#binary-search)

- [最长上升子序列](/posts/acm-30bcfb439008/)
- [ST表](/posts/acm-227c4f00c3c6/)
- [Tarjan](/posts/acm-18decad757c7/)
- [树型dp](/posts/acm-cde7944003fd/)
- [bfs 多源找最近最大值](/posts/acm-addc6cc81933/)

