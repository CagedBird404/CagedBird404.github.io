---
title: "测试"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法"]
description: "测试的学习实现与使用笔记。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

留个小测试。C++ 里 `-3 / 2` 到底是 `-1` 还是 `-2`？

两个操作数都是整数，商会向零截断，所以这里输出 `-1`。如果先算 `-3.0 / 2` 再向下取整，才会得到 `-2`。

## 使用说明

这段程序不读输入，只跑一遍 `solve()`。`setprecision(2)` 管的是浮点数的显示，改不了整数除法。上面的 `ksm` 没有被调用，这个测试也就没验证快速幂。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

int ksm(int base, int exp)
{
    int ans = 1;
    while (exp)
    {
        if (exp & 1)
        {
            ans = ans * base % MOD;
        }
        base = base * base % MOD;
        exp >>= 1;
    }
    return ans;
}


void solve()
{
    cout << -3 / 2;
    
}

signed main()
{
    ios::sync_with_stdio(false);
    cin.tie(nullptr);                
    cout << setiosflags(ios::fixed) << setprecision(2); 
    int TT = 1;
    // cin >> TT; 
    while (TT--)
    {
        solve(); 
        cout << endl;
    }
}
```

## 相关知识点

[复杂度](/posts/acm-keywords/#complexity)

- [板子简洁版](/posts/acm-32e5ca0175a7/)
- [01背包问题](/posts/acm-b56927a13e82/)

