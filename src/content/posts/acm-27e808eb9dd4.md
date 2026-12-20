---
title: "分组背包问题"
published: 2026-11-16
category: ACM竞赛模板
tags: ["动态规划"]
description: "物品按组划分，每组至多选择一件。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

容量是 4，第一组有两件物品 `(2,4)`、`(2,5)`，第二组有一件 `(3,8)`。括号中依次是体积和价值。

前两件刚好能装满，价值加起来是 9。可它们在同一组，最多选一件。拿了其中一件，剩下的容量又装不下第二组的物品。干脆第一组不选，直接拿第二组那件，答案是 8。

## 使用前提与复杂度

容量和体积都取非负整数。把同一组的物品放进同一个数组，组号不用连续。每处理一组，先复制一份 `next = dp`，表示这一组不选。再枚举组内的每件物品，用 `dp[j - cost] + value` 更新 `next[j]`。

注意右边读的始终是上一组的 `dp`，所以这里容量正着枚举也没关系。整组算完才交换两个数组。若把右边也写成 `next`，前面那两件就可能被一起选上。

设有 `G` 组、共 `N` 件物品，容量为 `V`。算上每次复制，时间上界是 `O((N + G)(V + 1))`。每组都非空且容量为正时，通常写作 `O(NV)`。额外空间 `O(V + 1)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

i64 groupedKnapsack(int capacity, const vector<vector<pair<int, i64>>>& groups) {
    vector<i64> dp(capacity + 1);
    for (const auto& group : groups) {
        auto next = dp;  // 不选当前组。
        for (auto [cost, value] : group)
            for (int j = cost; j <= capacity; ++j)
                next[j] = max(next[j], dp[j - cost] + value);
        dp.swap(next);
    }
    return dp[capacity];
}
```

## 相关知识点

[动态规划](/posts/acm-keywords/#dp) · [状态压缩](/posts/acm-keywords/#bitmask) · [二分查找](/posts/acm-keywords/#binary-search)

- [01背包问题](/posts/acm-b56927a13e82/)
- [数位dp](/posts/acm-927f6f82d7ce/)
- [最长上升子序列](/posts/acm-30bcfb439008/)
- [ST表](/posts/acm-227c4f00c3c6/)
- [状压dp](/posts/acm-48022e812913/)

