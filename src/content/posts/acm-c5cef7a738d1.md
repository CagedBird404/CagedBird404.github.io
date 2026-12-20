---
title: "简单-阶乘函数"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法·搜索与分治"]
description: "简单-阶乘函数的学习实现与使用笔记。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

`factorial(5)` 算的就是 `2 × 3 × 4 × 5 = 120`。把乘积的初值设成 1，输入 0 或 1 时循环一次也不进，正好都返回 1。

## 使用说明

这段函数只算 `0..20` 的精确阶乘。`20! = 2432902008176640000`，再乘 21 就超出有符号 64 位整数的范围了。传入负数或大于 20 的数会抛出 `out_of_range`。

顺着乘一遍，时间 `O(n)`，额外空间 `O(1)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
long long factorial(int n) {
    if(n<0 || n>20) throw out_of_range("factorial supports 0..20");
    long long result=1;
    for(int i=2;i<=n;++i) result*=i;
    return result;
}
```

## 相关知识点

[DFS](/posts/acm-keywords/#dfs) · [BFS](/posts/acm-keywords/#bfs) · [二分查找](/posts/acm-keywords/#binary-search)

- [最长上升子序列](/posts/acm-30bcfb439008/)
- [ST表](/posts/acm-227c4f00c3c6/)
- [Tarjan](/posts/acm-18decad757c7/)
- [树型dp](/posts/acm-cde7944003fd/)
- [bfs 多源找最近最大值](/posts/acm-addc6cc81933/)

