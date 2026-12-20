---
title: "有依赖的背包"
published: 2026-11-16
category: ACM竞赛模板
tags: ["动态规划"]
description: "这份模板处理树形依赖背包：选子物品必须选父物品。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

物品 1 和 2 的体积都是 2，价值分别为 3 和 8。选 2 必须先选 1。背包容量为 2 时只能拿到 3，容量为 4 时两件都拿，才有 11。

把有依赖的物品挂到它依赖的那件物品下面。只要一个点不选，它整棵子树都不能选。于是 `dfs(u)` 只需要考虑已经选了 `u` 的情况，至于要不要这棵子树，留给父节点决定。

## 使用前提与复杂度

`dp[a]` 表示在 `u` 和已经合并的子树里，选了 `u` 且恰好用了 `a` 容量的最大价值。刚开始只有选 `u` 自己这一种，其余全标成 `NEG`。

合并儿子 `v` 时，先复制 `next = dp`，表示跳过这棵子树。若选它，就从两边各拿一个可达状态，用 `dp[a] + sub[b]` 更新 `next[a + b]`。一定要从旧数组读，免得同一棵子树被合并两次。

物品编号 `1..n`，三个数组都留出下标 0。`parent[i] = 0` 的物品没有依赖，统一挂在体积和价值都是 0 的虚根下面。最后从虚根返回的数组里取最大值，背包不一定要装满。

父子关系要构成森林，体积非负，合法状态的价值要大于 `NEG`，相加不能溢出。容量为 `V`，每次合并最多枚举两层容量，时间 `O(nV²)`，空间 `O(nV)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

i64 dependencyKnapsack(int capacity, const vector<int>& parent,
                       const vector<int>& cost, const vector<i64>& value) {
    int n = (int)parent.size() - 1;
    vector<vector<int>> children(n + 1);
    for (int i = 1; i <= n; ++i) children[parent[i]].push_back(i);
    const i64 NEG = -(1LL << 60);
    function<vector<i64>(int)> dfs = [&](int u) {
        vector<i64> dp(capacity + 1, NEG);
        int c = u == 0 ? 0 : cost[u];
        if (c > capacity) return dp;
        dp[c] = u == 0 ? 0 : value[u];
        for (int v : children[u]) {
            auto sub = dfs(v);
            auto next = dp;  // 可以不选这个子树。
            for (int a = c; a <= capacity; ++a) if (dp[a] != NEG)
                for (int b = 0; a + b <= capacity; ++b) if (sub[b] != NEG)
                    next[a + b] = max(next[a + b], dp[a] + sub[b]);
            dp.swap(next);
        }
        return dp;
    };
    auto dp = dfs(0);
    return *max_element(dp.begin(), dp.end());
}
```

## 相关知识点

[动态规划](/posts/acm-keywords/#dp) · [状态压缩](/posts/acm-keywords/#bitmask) · [二分查找](/posts/acm-keywords/#binary-search)

- [01背包问题](/posts/acm-b56927a13e82/)
- [数位dp](/posts/acm-927f6f82d7ce/)
- [最长上升子序列](/posts/acm-30bcfb439008/)
- [ST表](/posts/acm-227c4f00c3c6/)
- [状压dp](/posts/acm-48022e812913/)

