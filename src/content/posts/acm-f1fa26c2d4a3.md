---
title: "03二元一次方程"
published: 2026-11-16
category: ACM竞赛模板
tags: ["数学与数论"]
description: "求 ax+by=c 的一组整数解。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

`6x + 9y = 3` 取 `x = −1, y = 1` 就行。把右边换成 4 就无解了，因为左边一定是 3 的倍数。要看的是常数项能不能被最大公约数整除，`x` 和 `y` 本身倒不必是它的倍数。

只要 `a, b` 不全为 0，先对绝对值做扩欧，求出 `|a|u + |b|v = g`。若 `g` 整除 `c`，把两个系数都乘上 `c / g`，再按 `a, b` 的符号分别调整，就得到 `ax + by = c` 的一组整数解。

## 使用前提与复杂度

`linearEquation` 返回 `true` 时再读 `x, y`。当 `a = b = 0` 时单独判断，只有 `c = 0` 有解，这时任选一组就行，代码取了 `(0,0)`。

扩欧耗时 `O(log(min(|a|,|b|)+2))`。要给中间的乘法留够范围，`long long` 最小值取绝对值也会越界。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

i64 exgcd(i64 a, i64 b, i64& x, i64& y) {
    if (b == 0) { x = 1; y = 0; return a; }
    i64 x1, y1;
    i64 g = exgcd(b, a % b, x1, y1);
    x = y1; y = x1 - (a / b) * y1;
    return g;
}
bool linearEquation(i64 a, i64 b, i64 c, i64& x, i64& y) {
    if (a == 0 && b == 0) { x = y = 0; return c == 0; }
    i64 g = exgcd(abs(a), abs(b), x, y);
    if (c % g) return false;
    x *= c / g; y *= c / g;
    if (a < 0) x = -x;
    if (b < 0) y = -y;
    return true;
}
```

## 相关知识点

[素数](/posts/acm-keywords/#prime) · [GCD](/posts/acm-keywords/#gcd) · [逆元](/posts/acm-keywords/#inverse) · [欧拉函数](/posts/acm-keywords/#phi) · [快速幂](/posts/acm-keywords/#fast-power)

- [快速幂](/posts/acm-48c8db93529d/)
- [矩阵快速幂](/posts/acm-89a27b6cbc0e/)
- [01裴蜀定理](/posts/acm-6a724df7489d/)
- [02拓展欧几里得算法](/posts/acm-0df06f54651e/)
- [求逆](/posts/acm-efd4aac231ba/)

