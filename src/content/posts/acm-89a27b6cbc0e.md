---
title: "矩阵快速幂"
published: 2026-11-16
category: ACM竞赛模板
tags: ["数学·快速幂"]
description: "把线性递推表示为矩阵，再对转移矩阵做快速幂。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

斐波那契数列往后推一步，需要同时记住相邻两项。把 `F(t)` 和 `F(t−1)` 写成一个列向量，左乘矩阵 `A = [[1,1],[1,0]]`。第一行把两项相加，第二行把原来的第一项留下，刚好得到 `F(t+1)` 和 `F(t)`。

往后推 `e` 步就左乘 `A^e`。转移矩阵始终相同，可以用[快速幂](/posts/acm-keywords/#fast-power)来算。比如从 `(F(1), F(0)) = (1, 0)` 出发，走 10 步得到 `(F(11), F(10))`。所以模 1000 时，`matrixPow(A, 10, 1000)[1][0]` 就是 55。

## 使用前提与复杂度

矩阵乘法要看顺序。这里用列向量，连续做两次不同的转移，先做 `A` 再做 `B`，合起来是 `BA`。

`multiply` 按同阶方阵写，指数非负、模数为正。指数为 0 时返回模意义下的单位矩阵。若模数接近 `long long` 上限，初始化的 `x % mod + mod` 可能溢出，宜只在余数为负时加模数。

`k` 阶矩阵相乘要 `O(k³)` 时间。初始化用时 `O(k²)`，之后每个二进制位至多做两次矩阵乘法，额外空间 `O(k²)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

using Matrix = vector<vector<i64>>;
Matrix multiply(const Matrix& a, const Matrix& b, i64 mod) {
    int n = (int)a.size();
    Matrix c(n, vector<i64>(n));
    for (int i = 0; i < n; ++i)
        for (int k = 0; k < n; ++k)
            for (int j = 0; j < n; ++j)
                c[i][j] = (c[i][j] + (__int128)a[i][k] * b[k][j]) % mod;
    return c;
}
Matrix matrixPow(Matrix a, i64 e, i64 mod) {
    int n = (int)a.size();
    Matrix result(n, vector<i64>(n));
    for (int i = 0; i < n; ++i) result[i][i] = 1 % mod;
    for (auto& row : a) for (i64& x : row) x = (x % mod + mod) % mod;
    while (e) {
        if (e & 1) result = multiply(result, a, mod);
        a = multiply(a, a, mod); e >>= 1;
    }
    return result;
}
```

## 相关知识点

[快速幂](/posts/acm-keywords/#fast-power) · [状态压缩](/posts/acm-keywords/#bitmask)

- [快速幂](/posts/acm-48c8db93529d/)
- [状压dp](/posts/acm-48022e812913/)
- [二进制暴力组合数组的数](/posts/acm-decba90bda9a/)

