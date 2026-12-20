---
title: "栈"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法"]
description: "维护一个单调的队列，去解决问题\r 例如经典题，求当前位置左面或者右面第一个大于或者小于的数的下标\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

对每个位置，找它左边和右边离它最近、值又**严格更小**的位置。这里用单调栈存下标，栈底到栈顶对应的值严格递增。

从左往右扫。新来的数只要不大于栈顶，就把栈顶弹出。对刚弹出的位置 `k`，剩下的新栈顶就是它左边最近的更小值。右边先记当前下标，遇到相等的还要再处理。

## 使用说明

拿 `2 2 1` 来看。扫到第二个 `2`，第一个 `2` 就出栈了，可它右边第一个更小的数显然是 `1`。所以最后从右往左再扫一遍，相等就沿着右边那个数的答案跳过去。

下标从 `0` 开始，没找到填 `-1`，上面三个位置依次得到 `(-1,2)`、`(-1,2)`、`(-1,-1)`。程序先读组数，每组再读 `n` 和数组，每个位置输出一行。

每个下标只入栈、出栈各一次。倒着扫时，右边的答案已经修正过，遇到相同的值最多再跳一步。每组时间[复杂度](/posts/acm-keywords/#complexity)是 `O(n)`，额外空间 `O(n)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
维护一个单调的队列，去解决问题
例如经典题，求当前位置左面或者右面第一个大于或者小于的数的下标

下面是求每个数，左面第一个小于他的和右面第一个小于他的,数字里面有重复的，要求严格小于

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
    int n;
    cin >> n;
    vector<int> a(n);
    for(int i = 0; i < n;i++) cin >> a[i];
    vector<pair<int,int>> ans(n);
    stack<int> st;
    for(int i = 0;i < n;i++)
    {
        while(!st.empty() && a[st.top()] >= a[i])
        {
            auto k = st.top();
            st.pop();
            if(!st.empty())ans[k].first = st.top();
            else ans[k].first = -1;
            ans[k].second = i;
        }
        st.push(i);
    }
    while(!st.empty())
    {
        auto k = st.top();
        st.pop();
        if(!st.empty())ans[k].first = st.top();
        else ans[k].first = -1;
        ans[k].second = -1; 
    }
    for(int i = n - 2;i >= 0;i--)
    {
        while(ans[i].second != -1 && a[ans[i].second] == a[i])
        {
            ans[i].second = ans[ans[i].second].second;
        }
    }
    for(int i = 0; i < n; i++)
    {
        cout << ans[i].first << " " << ans[i].second << endl;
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

[复杂度](/posts/acm-keywords/#complexity)

- [板子简洁版](/posts/acm-32e5ca0175a7/)
- [01背包问题](/posts/acm-b56927a13e82/)

