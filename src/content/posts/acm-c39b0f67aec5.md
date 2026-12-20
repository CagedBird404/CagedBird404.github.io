---
title: "二分搜索"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法·搜索与分治"]
description: "二分搜索的学习实现与使用笔记。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

在 `[1, 2, 2, 5]` 里查 2，两个位置都对，这个函数会返回下标 1。因为碰到相等的数时还会往左找，直到确定第一个不小于 2 的位置。

搜的是左闭右开区间 `[l, r)`。如果 `a[mid] < x`，连同 `mid` 一起丢掉，令 `l = mid + 1`。否则 `mid` 还有可能是答案，令 `r = mid`。

## 使用说明

数组要按从小到大排好，允许重复。跳出循环时 `l == r`，还不能直接返回。

- 查 3，会停在 5 的位置，值不相等。
- 查 6，会停在 `a.size()`，这时连 `a[l]` 都不能读。

所以最后先判断有没有越界，再看值是否相等。查不到或数组为空都返回 `-1`。时间 `O(log n)`，额外空间 `O(1)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
int binarySearch(const vector<long long>& a, long long x) {
    int l = 0, r = (int)a.size();
    while (l < r) {
        int mid = l + (r-l)/2;
        if (a[mid] < x) l = mid+1; else r = mid;
    }
    return l < (int)a.size() && a[l] == x ? l : -1;
}
// O(log n) 时间，O(1) 额外空间。
```

## 相关知识点

[DFS](/posts/acm-keywords/#dfs) · [BFS](/posts/acm-keywords/#bfs) · [二分查找](/posts/acm-keywords/#binary-search)

- [最长上升子序列](/posts/acm-30bcfb439008/)
- [ST表](/posts/acm-227c4f00c3c6/)
- [Tarjan](/posts/acm-18decad757c7/)
- [树型dp](/posts/acm-cde7944003fd/)
- [bfs 多源找最近最大值](/posts/acm-addc6cc81933/)

