---
title: "最小表示法"
published: 2026-11-16
category: ACM竞赛模板
tags: ["字符串"]
description: "若长度为 n 的字符串 s 中可以选择一个位置 i，使得  \r si ⋯sn s1 ⋯si−1 =t，则称 s 与 t 循环同构。字符串 s 的最小表示为与 s 循环同构的所有字符串中字典序最小的字符串\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

把 `baca` 的开头依次挪到末尾，能得到 `baca、acab、caba、abac`。要找字典序最小的那个，把原串接两遍，从前 `n` 个位置各取长 `n` 的一段就行。问题是怎么少比几次。

从 `i` 和 `j` 开始比，前 `k` 位相同，下一位若是 `s[i+k] > s[j+k]`，就能排除 `i` 到 `i+k`。因为两个起点同时往右移 `t` 位，`0 ≤ t ≤ k`，前面还有 `k-t` 位相同，第一次不同的仍是刚才那一对。另一边大时同理。

## 使用说明

读入一个非空串。输掉的一边跳过 `k+1` 个起点，两指针重合就再错开一位，接着从头比较。若已经相同了 `n` 位，两个旋转串完全一样，可以停了。

最后从 `min(i,j)` 截取 `n` 个字符输出。每轮花的比较次数都能算到指针前进的距离上，时间 `O(n)`，拼接后用 `O(n)` 空间。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
若长度为 n 的字符串 s 中可以选择一个位置 i，使得  
si ⋯sn s1 ⋯si−1 =t，则称 s 与 t 循环同构。字符串 s 的最小表示为与 s 循环同构的所有字符串中字典序最小的字符串
求最小字典序字符串
时间复杂度On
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
    int n = s.size();
    s += s;
    int i = 0,j = 1,k = 0;
    while(i < n && j < n && k < n)
    {
        if(s[i+k] == s[j+k]) k++;
        else{
            if(s[i+k] > s[j+k]) i = i + k + 1;
            else j = j + k + 1;
            if(i == j) j++;
            k = 0;
        }
    }
    int ans = min(i,j);
    cout << s.substr(ans,n);
}

signed main()
{
    ios::sync_with_stdio(false);
    cin.tie(nullptr);                
    cout << setiosflags(ios::fixed) << setprecision(2); 
    int TT = 1;
    //cin >> TT; 
    while (TT--)
    {
        solve(); 
        //cout << endl;
    }
}
```

## 相关知识点

[KMP](/posts/acm-keywords/#kmp) · [Trie](/posts/acm-keywords/#trie) · [字符串哈希](/posts/acm-keywords/#hash) · [后缀自动机](/posts/acm-keywords/#sam)

- [KMp算法字符串](/posts/acm-e8086e7e153a/)
- [AC自动机](/posts/acm-774260652a67/)
- [哈希前缀字符串双](/posts/acm-c3a6c2d6240d/)
- [后缀自动机](/posts/acm-17cf51dc4e49/)

