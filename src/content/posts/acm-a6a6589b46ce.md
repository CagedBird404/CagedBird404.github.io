---
title: "移动窗口"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法"]
description: "移动窗口的学习实现与使用笔记。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

从 `n` 个数里尽量多选一些，让最大值减最小值不超过 `k`。既然只看两端，中间的数当然都可以选。排完序，问题就变成了找最长的一段。

比如 `7 1 3 2 9`，`k = 2`。排好是 `1 2 3 7 9`，从 `1` 开始能选到 `3`，再往右就超了。从 `7` 开始只能选两个。最多选三个，占全部的 `3/5`，输出 `0.6000`。

## 使用说明

固定左端点 `i`，让 `j` 走到第一个超出范围的位置，没找到就走到 `n`。窗口是 `[i,j)`，长度正好是 `j - i`。左端点右移后，最小值只会变大或不变，原来能选的右端点仍然能选，所以 `j` 不用退。

这份写法要求 `n > 0`、`k >= 0`，并且差值能用 `long long` 存下。排序用时 `O(n log n)`，两个指针各走一遍是 `O(n)`。要是题目要求在**原数组里连续**，排序就会打乱这个条件。

<!-- ACM_VALIDATION -->

## 代码

```cpp
// #pragma GCC optimize(2)
#include <bits/stdc++.h>
using namespace std;
#define int long long
#define endl '\n'
#define all(x) (x).begin(), (x).end()
 
constexpr int MOD = 1e9 + 7;
// -9.2e18 ~ 9.2e18
//链接：https://ac.nowcoder.com/acm/contest/92182/K来源：牛客网有

 
void solve()
{
    int n, k;
    cin >> n >> k;
    vector<int> v(n);
    for (int i = 0; i < n; i++)
    {
        cin >> v[i];
    }
    sort(all(v));
 
    int j = 0;
    int ans = 0;
    for (int i = 0; i < n; i++)
    {
        while (j < n and v[j] - v[i] <= k)
        {
            j++;
        }    //移动窗口，比二分快，
        auto m = j - i;
        ans = max(ans, m);
    }
 
    cout << ans * 1.0 / n;
}
 
signed main()
{
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cout << setiosflags(ios::fixed) << setprecision(4);
    int TT = 1;
    // cin >> TT;
    while (TT--)
    {
        solve();
        // cout << endl;
    }
}
```

## 相关知识点

[二分查找](/posts/acm-keywords/#binary-search) · [状态压缩](/posts/acm-keywords/#bitmask) · [离散化](/posts/acm-keywords/#discretization)

- [最长上升子序列](/posts/acm-30bcfb439008/)
- [ST表](/posts/acm-227c4f00c3c6/)
- [状压dp](/posts/acm-48022e812913/)
- [二进制暴力组合数组的数](/posts/acm-decba90bda9a/)
- [离散化天际线](/posts/acm-eed522332a27/)

