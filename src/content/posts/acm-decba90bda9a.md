---
title: "二进制暴力组合数组的数"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法"]
description: "二进制掩码枚举法\r 二进制掩码枚举是一种通过二进制数的位状态来表示 “选取 / 不选取” 的暴力枚举方法，\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

把字符串分成两份，选中的字符按原顺序组成 `m1`，没选中的组成 `m2`。这里要求 `m1` 不降，`m2` 是回文串。

我用一个整数代替一排“选不选”。最低位管 `s[0]`，第 `j` 位是 `1` 就选 `s[j]`。比如 `bac` 配上二进制 `101`，选出 `bc`，留下 `a`，两条要求都满足。

## 使用说明

先读组数，每组给 `n` 和长度为 `n` 的字符串。掩码从 `0` 枚举到 `2ⁿ - 1`，空选和全选都包括。找到第一种可行方案就输出选取的个数和从 `1` 开始的位置。一直找不到才输出 `-1`。掩码按数值递增，不能保证选的字符最少。

每次拆串、检查不降和回文都只扫线性长度，最坏用时 `O(n · 2ⁿ)`，额外空间 `O(n)`。一般拿来试 `n ≤ 20` 的数据。注意 `1 << n` 里的 `1` 还是普通整型，宏改不了它，位移也有上限。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
二进制掩码枚举法
二进制掩码枚举是一种通过二进制数的位状态来表示 “选取 / 不选取” 的暴力枚举方法，
核心是用二进制数的每一位对应原始序列中元素的选取状态。

假设原始序列有n个元素（字符串，数组），我们需要枚举所有可能的子序列（包含空序列）
用一个 n 位的二进制数（称为“掩码”，mask）表示选举规则：
* 掩码的第i位为1  就选第i个元素，加入子序列

范围限制
时间复杂度 O(n * 2^n)
空间复杂度O(n)
一般可使用范围为 n <= 20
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
    string s;
    cin >> s;
    int ok=0;
    for(int i=0;i < (1 << n);i++)  // 最大范围是2^n
    {
        string m1,m2;
        vector<int> a;
        for(int j=0;j<n;j++)
        {
            if(i & (1 << j))
            {
                m1 += s[j];
                a.push_back(j+1);
            }
            else{
                m2 += s[j];
            }
        }
        int ok1=1;         // 后面是检测规则
        for(int i=1;i<m1.size();i++)
        {
            if(m1[i] < m1[i-1])
            {
                ok1=0;
                break;
            }
        }
        if(!ok1) continue;
        if(m2 == string(m2.rbegin(),m2.rend()))
        {
            cout<<a.size()<<endl;
            for(int i=0;i<a.size();i++)
            {
                cout<<a[i]<<" ";
            }
            ok=1;
            break;
        }
    }
    if(!ok)
    {
        cout<<"-1";
    }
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

[二分查找](/posts/acm-keywords/#binary-search) · [状态压缩](/posts/acm-keywords/#bitmask) · [离散化](/posts/acm-keywords/#discretization)

- [最长上升子序列](/posts/acm-30bcfb439008/)
- [ST表](/posts/acm-227c4f00c3c6/)
- [状压dp](/posts/acm-48022e812913/)
- [离散化天际线](/posts/acm-eed522332a27/)
- [1普通莫队](/posts/acm-ec9347e15883/)

