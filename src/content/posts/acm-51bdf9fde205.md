---
title: "大数组合数"
published: 2026-11-16
category: ACM竞赛模板
tags: ["数学与数论"]
description: "Lucas 定理：把 n、m 按质数 p 进制拆分，再相乘。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

如果 `n ≥ p`，直接套阶乘公式算 `C(n,m) mod p`，分母里的阶乘可能已经是 0，没法求逆。模数 `p` 是质数时，可以用 Lucas 定理把大组合数拆成一串小组合数。

比如算 `C(13,6) mod 5`。把 13 和 6 写成五进制，分别是 `23` 和 `11`，按位算得 `C(2,1) × C(3,1) = 6`，所以余数是 1。只要某一位上 `m` 的数字比 `n` 的大，这一位的组合数就是 0，整个乘积也是 0。

## 使用前提与复杂度

先建一个 `Lucas(p)`，把 `0!` 到 `(p−1)!` 和对应的逆阶乘存下来。`choose(n,m)` 每次用 `% p` 取出最低位，再用 `/ p` 去掉这一位。`C(0,0)` 不进循环，直接返回 1。

`n, m` 用非负 `long long` 表示。预处理时间和空间都是 `O(p)`，所以 `p` 得小到能开下两张表。每次查询的用时和 `n` 的 `p` 进制位数成正比。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

struct Lucas {
    int p;
    vector<i64> fact, inverseFact;
    i64 power(i64 a, i64 e) const {
        i64 result = 1;
        while (e) {
            if (e & 1) result = result * a % p;
            a = a * a % p; e >>= 1;
        }
        return result;
    }
    explicit Lucas(int prime) : p(prime), fact(p, 1), inverseFact(p, 1) {
        for (int i = 1; i < p; ++i) fact[i] = fact[i - 1] * i % p;
        inverseFact[p - 1] = power(fact[p - 1], p - 2);
        for (int i = p - 1; i >= 1; --i) inverseFact[i - 1] = inverseFact[i] * i % p;
    }
    i64 small(int n, int m) const {
        if (m > n) return 0;
        return fact[n] * inverseFact[m] % p * inverseFact[n - m] % p;
    }
    i64 choose(i64 n, i64 m) const {
        if (m < 0 || n < m) return 0;
        i64 result = 1;
        while (n || m) {
            result = result * small(n % p, m % p) % p;
            n /= p; m /= p;
        }
        return result;
    }
};
```

## 相关知识点

[素数](/posts/acm-keywords/#prime) · [GCD](/posts/acm-keywords/#gcd) · [逆元](/posts/acm-keywords/#inverse) · [欧拉函数](/posts/acm-keywords/#phi) · [快速幂](/posts/acm-keywords/#fast-power)

- [快速幂](/posts/acm-48c8db93529d/)
- [矩阵快速幂](/posts/acm-89a27b6cbc0e/)
- [01裴蜀定理](/posts/acm-6a724df7489d/)
- [02拓展欧几里得算法](/posts/acm-0df06f54651e/)
- [求逆](/posts/acm-efd4aac231ba/)

