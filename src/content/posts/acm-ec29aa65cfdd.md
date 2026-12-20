---
title: "大数取余"
published: 2026-11-16
category: ACM竞赛模板
tags: ["数学与数论"]
description: "对于很大的数字，进行取模，应该怎么办呢\r 比如10^1e5的数据"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

一个数大到 `10^100000`，光是读进整数变量就装不下了。好在这里只要它除以 `1000000007` 的余数。

按十进制从左往右读。假设前面读出的数余 `r`，再接一位 `d`，就是把原数乘 10 再加 `d`。原来丢掉的整倍数乘 10 还是整倍数，所以更新成 `(10 × r + d) % MOD` 就够了。

## 使用说明

第一行是组数，每组把一个非负整数当字符串读入。比如 `1000000009`，读到最后一位之前 `r = 100000000`，接上 9 再取模得到 2。前导零不影响结果。

余数不到 `MOD`，但乘 10 时可能超出 32 位。长度为 `L` 的串扫一遍要 `O(L)` 时间，除输入串外只用 `O(1)` 空间。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
对于很大的数字，进行取模，应该怎么办呢
比如10^1e5的数据
*/
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

void solve()
{
    string s;
    cin >> s;
    int ans = 0;
    for(int i = 0;i < s.size();i++)
    {
        ans = (ans * 10 % MOD + (s[i] - '0')) % MOD;
    }
    cout << ans;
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

