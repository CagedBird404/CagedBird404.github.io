---
title: "高斯消元异或线性基"
published: 2026-11-16
category: ACM竞赛模板
tags: ["数学与数论"]
description: "他和普通线性基的区别在于，可以得出第k小的异或和"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

把每个数的二进制写成一行，同一列里两个 1 做异或就消掉了，这和模 2 的高斯消元是一回事。

普通插入法只要保证每行最高的 1 在不同列就行。想按编号取第 `k` 小，还可以继续消元，让每个主元所在的列只剩它自己是 1。这样按主元从低到高选行，才方便把编号的二进制位和异或和的大小顺序对应起来。

## 使用说明

这里只留了读入的框架。第一行读组数，每组读 `n` 和 `n` 个数，`solve` 到此结束。还没有消元、读询问或输出第 `k` 小的部分，运行时每组只有一个空行。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
他和普通线性基的区别在于，可以得出第k小的异或和
*/
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

void solve()
{
    int n;
    cin >> n;
    vector<int> a(n);
    for(int i = 0;i < n;i++) cin >> a[i];
    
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

