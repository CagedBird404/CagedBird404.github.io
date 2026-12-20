---
title: "题"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法"]
description: "题的学习实现与使用笔记。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

这道交互题只留下了草稿。每组先读 `n`，问一次 `? 1 1`，把回答记作 `num`。然后枚举每一对 `i < j`，问 `? i j`。回答等于 `num + 1` 就记下这对下标，否则把同一个问题再问一遍，读掉第二次回答。

最后从排列 `1, 2, …, n` 出发，把记下来的交换倒着做，再用 `!` 输出。比如依次记下 `(1,2)`、`(2,3)`，就先把 `1 2 3` 换成 `1 3 2`，再换成 `3 1 2`。

## 使用说明

每对下标问一到两次，算上开头那次，每组最少问 `1 + n(n-1)/2` 次，最多问 `1 + n(n-1)` 次。这里缺少题面和交互器，重复询问会不会改变状态、次数够不够、倒着交换能否还原答案，都还得对照原题。

这里提问用的 `endl` 会刷新输出。最后的 `!` 一行却没有换行和显式刷新，`cin` 又解除了绑定。若交互器在等整行答案，多组数据就可能卡在下一次读入。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
//#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

void solve()
{
    int n;
    cin >> n;
    int num;
    cout << "? 1 1" <<endl;
    cin >> num;
    vector<pair<int ,int>> a;
    for(int i = 1;i <= n;i++)
    {
        for(int j = i + 1;j <= n;j++)
        {
            cout << "? " << i <<" " << j <<endl;
            int nu;
            cin >> nu;
            if(nu == num + 1)
            {
                a.push_back({i, j});
            }
            else{
                 cout << "? " << i <<" " << j <<endl;
                cin >> nu;
            }
        }
    }
    vector<int> b( n + 1);
    for(int i = 1;i <= n;i++) b[i] = i;
    reverse(all(a));
    for(int i = 0;i < a.size();i++)
    {
        swap(b[a[i].second], b[a[i].first]);
    }
    cout <<"! " ;
    for(int i = 1;i <= n;i++) cout << b[i] << " ";
}

signed main()
{
    //ios::sync_with_stdio(false);
    cin.tie(nullptr);                
    cout << setiosflags(ios::fixed) << setprecision(2); 
    int TT = 1;
    cin >> TT; 
    while (TT--)
    {
        solve(); 
        //cout << endl;
    }
}
```

## 相关知识点

[复杂度](/posts/acm-keywords/#complexity)

- [板子简洁版](/posts/acm-32e5ca0175a7/)
- [01背包问题](/posts/acm-b56927a13e82/)

