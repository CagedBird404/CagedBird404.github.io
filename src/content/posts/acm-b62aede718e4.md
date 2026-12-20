---
title: "分解质因数"
published: 2026-11-16
category: ACM竞赛模板
tags: ["数学与数论"]
description: "把正整数分解为不同质因子。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

`60 = 2² × 3 × 5`，这里只想知道 60 有哪些质因子，所以 `primeFactors(60)` 返回 `[2, 3, 5]`。试到 2 时记一次，再把两个 2 都除掉。这样往后即使枚举到 4，也不可能整除剩下的数。

枚举到 `d` 时，比它小的质因子已经除尽。若 `d²` 大于剩下的数，余下的部分只可能是 1 或一个质数。等循环结束，再把大于 1 的部分补进去。

## 使用前提与复杂度

传入正整数，1 对应空数组。判断上界写成 `d <= n / d`，免得先算 `d * d` 溢出。最坏试除 `O(√n)` 次，存结果至多用 `O(log n)` 空间。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

vector<i64> primeFactors(i64 n) {
    vector<i64> factors;
    for (i64 d = 2; d <= n / d; ++d) {
        if (n % d != 0) continue;
        factors.push_back(d);
        while (n % d == 0) n /= d;
    }
    if (n > 1) factors.push_back(n);
    return factors;
}
```

## 相关知识点

[素数](/posts/acm-keywords/#prime) · [GCD](/posts/acm-keywords/#gcd) · [逆元](/posts/acm-keywords/#inverse) · [欧拉函数](/posts/acm-keywords/#phi) · [快速幂](/posts/acm-keywords/#fast-power)

- [快速幂](/posts/acm-48c8db93529d/)
- [矩阵快速幂](/posts/acm-89a27b6cbc0e/)
- [01裴蜀定理](/posts/acm-6a724df7489d/)
- [02拓展欧几里得算法](/posts/acm-0df06f54651e/)
- [求逆](/posts/acm-efd4aac231ba/)

