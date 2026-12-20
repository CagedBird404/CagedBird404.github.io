---
title: "归并排序"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法"]
description: "时间复杂度nlogn;\r 总的来说就是让左面排好序右面排好序，在归到一起\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

归并排序里最省事的一步，就是把两段已经排好的数并起来。

比如左边 `2 5`，右边 `1 4`。先比 `2` 和 `1`，拿走 `1`。这时只动右边的指针，再拿 `2`、`4`，最后把左边剩下的 `5` 接上。只比两边当前最小的数就够了。

## 使用说明

那这两段又是怎么排好的？继续往下分，分到空段或者只剩一个数，本来就是有序的。返回时，每层都按上面的方法合并。

这里用左闭右开区间 `[l,r)`，切成 `[l,mid)` 和 `[mid,r)`。先写进 `buffer`，合并完再拷回原位置，免得把还没看过的数盖掉。相等时先取左边的，原先的相对顺序也就保住了。

顺便还能数逆序对。任意两个位置，只有在它们第一次被并到一段时，才会一个在左半边、一个在右半边。只在这次合并里统计它们，刚好不重不漏。

每层最多处理 `n` 个数，一共约 `log₂ n` 层。时间 `O(n log n)`，临时数组只开一次，额外空间 `O(n)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
void mergeSort(vector<long long>& a) {
    vector<long long> buffer(a.size());
    function<void(int,int)> sortRange = [&](int l,int r) {
        if (r-l <= 1) return;
        int mid=l+(r-l)/2;
        sortRange(l,mid);sortRange(mid,r);
        int i=l,j=mid,k=l;
        while(i<mid && j<r) buffer[k++]=a[i]<=a[j]?a[i++]:a[j++];
        while(i<mid) buffer[k++]=a[i++];
        while(j<r) buffer[k++]=a[j++];
        copy(buffer.begin()+l,buffer.begin()+r,a.begin()+l);
    };
    sortRange(0,(int)a.size());
}
// O(n log n) 时间，O(n) 额外空间。
```

## 相关知识点

[二分查找](/posts/acm-keywords/#binary-search) · [状态压缩](/posts/acm-keywords/#bitmask) · [离散化](/posts/acm-keywords/#discretization)

- [最长上升子序列](/posts/acm-30bcfb439008/)
- [ST表](/posts/acm-227c4f00c3c6/)
- [状压dp](/posts/acm-48022e812913/)
- [二进制暴力组合数组的数](/posts/acm-decba90bda9a/)
- [离散化天际线](/posts/acm-eed522332a27/)

