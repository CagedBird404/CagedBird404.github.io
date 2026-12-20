---
title: "欧拉函数"
published: 2026-11-16
category: ACM竞赛模板
tags: ["数学与数论"]
description: "计算 1..n 中与 n 互质的正整数个数。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

`φ(n)` 数的是 `1` 到 `n` 里有多少个数和 `n` 互质。比如 `n = 12`，去掉 2 的倍数，再去掉剩下的数中 3 的倍数，留下 `1, 5, 7, 11`，所以 `φ(12) = 4`。

12 里有两个 2，但 4 的倍数在第一轮就去掉了。每个不同的质因子 `p` 只管一次，按容斥原理，计数乘上 `(1 − 1/p)`。于是上面的过程可以直接算成 `12 / 2 × 1 / 3 × 2 = 4`。

## 使用前提与复杂度

传入正整数。每遇到一个新质因子就先除后乘，`ans / p` 这一步能整除。再把 `n` 里所有的 `p` 除掉，最后若剩下一个大于 1 的质因子也要算一次。

`φ(1) = 1`。试除的时间为 `O(√n)`，额外空间为 `O(1)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

i64 phi(i64 n) {
    i64 answer = n;
    for (i64 p = 2; p <= n / p; ++p) if (n % p == 0) {
        answer = answer / p * (p - 1);
        while (n % p == 0) n /= p;
    }
    if (n > 1) answer = answer / n * (n - 1);
    return answer;
}
```

## 相关知识点

[素数](/posts/acm-keywords/#prime) · [GCD](/posts/acm-keywords/#gcd) · [逆元](/posts/acm-keywords/#inverse) · [欧拉函数](/posts/acm-keywords/#phi) · [快速幂](/posts/acm-keywords/#fast-power)

- [快速幂](/posts/acm-48c8db93529d/)
- [矩阵快速幂](/posts/acm-89a27b6cbc0e/)
- [01裴蜀定理](/posts/acm-6a724df7489d/)
- [02拓展欧几里得算法](/posts/acm-0df06f54651e/)
- [求逆](/posts/acm-efd4aac231ba/)

