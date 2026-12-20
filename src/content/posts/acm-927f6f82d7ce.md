---
title: "数位dp"
published: 2026-11-16
category: ACM竞赛模板
tags: ["动态规划"]
description: "我以一个具体模型为例：统计 [0,n] 中不含数字 4 的整数。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

拿一道小题来记数位 DP。`[0,n]` 里有多少个整数，十进制写出来不含 4？

取 `n = 24`，把数都写成两位。十位填 0 或 1，个位除了 4 随便填，各有 9 种。十位填 2，个位只能从 0 填到 4，再跳过 4，还剩 4 种。一共 `9 + 9 + 4 = 22` 种，`00` 也算一个。

## 使用前提与复杂度

`dfs(pos, tight)` 从高位往低位填。`tight` 表示前面填的数字和上界的前缀是否完全相同。

- 还相同，这一位最多填到上界对应的数字。
- 已经比上界小了，这一位就能填到 9。后面还剩几位，决定了能填多少种，所以只用 `pos` 就能记忆化。

每一位都跳过 4，填完返回 1。补在前面的 0 不影响这道题。若改成统计数字 0 出现的次数，就得区分前导零和数里真正的 0。

记这个计数为 `F(n)`。负数上界返回 0，闭区间 `[l,r]` 的答案是 `F(r) - F(l - 1)`，`l ≤ 0` 时直接取 `F(r)`。这里按 `n ≤ 10^18` 来算，设有 `D` 位，时间 `O(10D)`，空间 `O(D)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

i64 countWithout4(i64 n) {
    if (n < 0) return 0;
    string digits = to_string(n);
    vector<i64> memo(digits.size(), -1);
    function<i64(int, bool)> dfs = [&](int pos, bool tight) -> i64 {
        if (pos == (int)digits.size()) return 1;
        if (!tight && memo[pos] != -1) return memo[pos];
        int limit = tight ? digits[pos] - '0' : 9;
        i64 ans = 0;
        for (int d = 0; d <= limit; ++d) {
            if (d == 4) continue;
            ans += dfs(pos + 1, tight && d == limit);
        }
        if (!tight) memo[pos] = ans;
        return ans;
    };
    return dfs(0, true);
}
i64 countRangeWithout4(i64 l, i64 r) {
    return countWithout4(r) - (l <= 0 ? 0 : countWithout4(l - 1));
}
```

## 相关知识点

[动态规划](/posts/acm-keywords/#dp) · [状态压缩](/posts/acm-keywords/#bitmask) · [二分查找](/posts/acm-keywords/#binary-search)

- [01背包问题](/posts/acm-b56927a13e82/)
- [最长上升子序列](/posts/acm-30bcfb439008/)
- [ST表](/posts/acm-227c4f00c3c6/)
- [状压dp](/posts/acm-48022e812913/)
- [二进制暴力组合数组的数](/posts/acm-decba90bda9a/)

