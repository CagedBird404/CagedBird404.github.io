---
title: "求逆"
published: 2026-11-16
category: ACM竞赛模板
tags: ["数学与数论"]
description: "在线性时间内计算 1..n 在质数模数下的逆元。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

要把 `1..n` 的[逆元](/posts/acm-keywords/#inverse)都求出来，可以从小往大推。把质数 `p` 除以 `i`，记作 `p = qi + r`。在模 `p` 的意义下有 `qi ≡ −r`，两边同乘 `i` 和 `r` 各自的逆元，就得到 `inv[i] ≡ −q × inv[r]`。

比如模 7 求 3 的逆元。由 `7 = 2 × 3 + 1`，可知 `inv[3] ≡ −2 × inv[1] ≡ 5`。验一下，`3 × 5 = 15`，除以 7 正好余 1。

## 使用前提与复杂度

先设 `inv[1] = 1`。当 `2 ≤ i ≤ n < p` 时，`p` 是质数保证了 `0 < r < i`，用到的 `inv[r]` 一定算过了。若把模数换成 8，算到 2 时余数就是 0，这个递推就走不下去了。

`inverses` 要求 `1 ≤ n < p`，乘法用 `__int128` 暂存。每个数算一次，时间和空间都是 `O(n)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

vector<i64> inverses(int n, i64 p) {
    vector<i64> inv(n + 1);
    if (n >= 1) inv[1] = 1;
    for (int i = 2; i <= n; ++i)
        inv[i] = p - (__int128)(p / i) * inv[p % i] % p;
    return inv;
}
```

## 相关知识点

[素数](/posts/acm-keywords/#prime) · [GCD](/posts/acm-keywords/#gcd) · [逆元](/posts/acm-keywords/#inverse) · [欧拉函数](/posts/acm-keywords/#phi) · [快速幂](/posts/acm-keywords/#fast-power)

- [快速幂](/posts/acm-48c8db93529d/)
- [矩阵快速幂](/posts/acm-89a27b6cbc0e/)
- [01裴蜀定理](/posts/acm-6a724df7489d/)
- [02拓展欧几里得算法](/posts/acm-0df06f54651e/)
- [1逆元](/posts/acm-00eb98730042/)

