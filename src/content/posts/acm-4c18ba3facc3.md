---
title: "拉格朗日插值法"
published: 2026-11-16
category: ACM竞赛模板
tags: ["数学与数论"]
description: "简单来说，如果你在二维平面上有n个不同的点，\r 拉格朗日插值法可以帮你找出一个次数不超过n−1的多项式曲线，这条曲线会完美地穿过这 n个点。\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

已知 `n` 个点，想求经过它们、次数不超过 `n−1` 的多项式在 `k` 处的值。只求这一个值，没必要先把每一项的系数解出来。

先给第 `i` 个点配一个多项式 `Lᵢ(t)`。对所有 `j ≠ i`，把 `(t − x[j]) / (x[i] − x[j])` 乘起来。代入 `x[i]` 时每一项都等于 1，代入别的横坐标时总有一项是 0。这样把所有 `y[i] × Lᵢ(t)` 加起来，就恰好穿过这 `n` 个点。

比如给 `(1,1), (2,4), (3,9)`，代入 `k = 4`，三个权值依次为 `1, −3, 3`。算得 `1 − 3 × 4 + 3 × 9 = 16`。

## 使用说明

每组读 `n` 对坐标，再读 `k`。这里模 `1000000007`，横坐标取模后也要两两不同，否则分母为 0。坐标和 `k` 最好先化到 `[0, MOD)`，避免差为负或乘积溢出。

固定 `i` 后把分母乘完，只求一次[逆元](/posts/acm-keywords/#inverse)。每组时间 `O(n² + n log MOD)`，空间 `O(n)`。代码在每组结果后还会多输出一个空行。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
简单来说，如果你在二维平面上有n个不同的点，
拉格朗日插值法可以帮你找出一个次数不超过n−1的多项式曲线，这条曲线会完美地穿过这 n个点。
通过这个多项式，你就可以估算出其他位置上的y值。
d 次多项式需要 (d+1) 个点。
*/
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

// 快速幂
int qpow(int a, int b)
{
    int res = 1;
    while (b)
    {
        if (b & 1)
            res = res * a % MOD;

        a = a * a % MOD;
        b >>= 1;
    }
    return res;
}

// 拉格朗日插值
// 已知 n 个点 (x[i], y[i])
// 求 f(k)
//
// 要求：x[i] 两两不同
// 时间复杂度：O(n^2)
int lagrange(vector<int> x, vector<int> y, int k)
{
    int n = x.size();
    int ans = 0;
    for (int i = 0; i < n; i++)
    {
        int up = 1;
        int down = 1;
        for (int j = 0; j < n; j++)
        {
            if (i == j)
                continue;

            // 分子：k - x[j]
            up = up * ((k - x[j] + MOD) % MOD) % MOD;
            // 分母：x[i] - x[j]
            down = down * ((x[i] - x[j] + MOD) % MOD) % MOD;
        }
        int term = y[i] * up % MOD;
        term = term * qpow(down, MOD - 2) % MOD;
        ans = (ans + term) % MOD;
    }

    return ans;
}

void solve()
{
    int n;
    cin >> n;

    vector<int> x(n), y(n);

    for (int i = 0; i < n; i++)
        cin >> x[i] >> y[i];

    int k;
    cin >> k;

    cout << lagrange(x, y, k) << endl;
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

[素数](/posts/acm-keywords/#prime) · [GCD](/posts/acm-keywords/#gcd) · [逆元](/posts/acm-keywords/#inverse) · [欧拉函数](/posts/acm-keywords/#phi) · [快速幂](/posts/acm-keywords/#fast-power)

- [快速幂](/posts/acm-48c8db93529d/)
- [矩阵快速幂](/posts/acm-89a27b6cbc0e/)
- [01裴蜀定理](/posts/acm-6a724df7489d/)
- [02拓展欧几里得算法](/posts/acm-0df06f54651e/)
- [求逆](/posts/acm-efd4aac231ba/)

