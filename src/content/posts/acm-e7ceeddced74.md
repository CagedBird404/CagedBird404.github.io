---
title: "欧拉降幂"
published: 2026-11-16
category: ACM竞赛模板
tags: ["数学与数论"]
description: "当底数与模数互质时，用欧拉函数压缩十进制大指数。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

算 `3^2025 mod 10`，先看 `3⁴ ≡ 1 (mod 10)`。指数里的 506 个 4 都可以去掉，剩下一个 1，答案就是 3。

这个 4 可以用[欧拉函数](/posts/acm-keywords/#phi)算出来。当 `gcd(a,m) = 1` 时，欧拉定理给出 `a^φ(m) ≡ 1 (mod m)`。把十进制指数逐位对 `φ(m)` 取余，最后用余数做一次快速幂。

## 使用前提与复杂度

互质这一步不能省。比如 `φ(8) = 4`，把 `2⁴` 的指数直接对 4 取余会算成 `2⁰ = 1`，实际 `2⁴ mod 8 = 0`。函数遇到不互质的情况会抛异常，这时可以改用按十进制逐位算幂的办法。

模数 `m` 在 `1..10^9` 内，模 1 直接返回 0。指数用长度为 `L` 的非负十进制串表示。算欧拉函数、扫指数、做快速幂，合计用时 `O(√m + L + log m)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

i64 eulerPhi(i64 n) {
    i64 result = n;
    for (i64 p = 2; p <= n / p; ++p) if (n % p == 0) {
        result = result / p * (p - 1);
        while (n % p == 0) n /= p;
    }
    if (n > 1) result = result / n * (n - 1);
    return result;
}
i64 eulerPower(i64 a, const string& exponent, i64 mod) {
    if (mod == 1) return 0;
    if (gcd(a, mod) != 1) throw invalid_argument("base and modulus must be coprime");
    i64 cycle = eulerPhi(mod), e = 0;
    for (char ch : exponent) e = (e * 10 + ch - '0') % cycle;
    a %= mod; if (a < 0) a += mod;
    i64 result = 1;
    while (e) {
        if (e & 1) result = result * a % mod;
        a = a * a % mod; e >>= 1;
    }
    return result;
}
```

## 相关知识点

[素数](/posts/acm-keywords/#prime) · [GCD](/posts/acm-keywords/#gcd) · [逆元](/posts/acm-keywords/#inverse) · [欧拉函数](/posts/acm-keywords/#phi) · [快速幂](/posts/acm-keywords/#fast-power)

- [快速幂](/posts/acm-48c8db93529d/)
- [矩阵快速幂](/posts/acm-89a27b6cbc0e/)
- [01裴蜀定理](/posts/acm-6a724df7489d/)
- [02拓展欧几里得算法](/posts/acm-0df06f54651e/)
- [求逆](/posts/acm-efd4aac231ba/)

