---
title: "1线段树基础加法"
published: 2026-11-16
category: ACM竞赛模板
tags: ["数据结构·区间查询"]
description: "线段树维护信息类型：\r 父范围上某个信息，可以用O1的时间，从子范围的信息加工得到\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

给一整段的数都加 3，非得把每个数找出来改一遍吗？这段要是刚好有 5 个数，和直接加 15 就行。

我在[线段树](/posts/acm-keywords/#segment-tree)的结点 `p` 上存两个数。`d[p]` 是这一段的和，已经算过这次修改。`b[p]` 是每个数要加多少，孩子还没收到。再给整段加 2，标记就累成 5。等哪天只查左半段，再把 5 分给两边，父亲的标记清零。

## 使用说明

先读组数，每组读 `n m` 和数组，下标从 1 开始。操作号容易写反，`1 l r` 查 `[l,r]` 的和，`2 l r x` 才是给这一段加 `x`。

[线段树](/posts/acm-keywords/#segment-tree)怎么合并也要想清楚。和、最大值、最小值都能从左右两个答案直接得到。但只知道两边的众数和次数，推不出整段众数。比如 `[1,1,1,3,3]` 和 `[2,2,2,3,3]`，合起来出现最多的反而是 3。

这棵[线段树](/posts/acm-keywords/#segment-tree)建树用 `O(n)` 时间和空间，每次操作 `O(log n)`。代码把 `int` 换成了 `long long`，还得看 `增量 × 区间长度` 和累加后的和会不会溢出。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
线段树维护信息类型：
父范围上某个信息，可以用O1的时间，从子范围的信息加工得到
满足的：累加和，最大值，最小值
不满足：某范围出现次数最大的数

线段树经典功能（但系调用时间都为log n）
1、范围查询
2、范围修改

*/
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

int n, m;
vector<int> a, d;//a记录初始数组，d是分出原来的组的加和
vector<int> b; //懒标记数组

//建树
void build(int l ,int r, int p) //范围l，r，标号p
{
    if(l == r)
    {
        d[p] = a[l];
        return;
    }
    int mid = l + (r - l) / 2;
    build(l, mid, p * 2);
    build(mid + 1, r, 2 * p + 1);
    d[p] = d[p * 2] + d[p * 2 + 1];
}

void push_down(int p, int l, int r) {
    if (b[p] == 0) return;

    int mid = (l + r) >> 1;

    d[p * 2]     += b[p] * (mid - l + 1);
    d[p * 2 + 1] += b[p] * (r - mid);

    b[p * 2]     += b[p];
    b[p * 2 + 1] += b[p];

    b[p] = 0;
}


//区间修改
void update(int l, int r, int c, int s, int t, int p) //c代表加的值，s和t是当前区间
{
    if(r < s || l > t) return;
    if(l <= s && t <= r)
    {
        d[p] += c * (t - s + 1);
        b[p] += c;
        return;
    }
    int mid = s + (t - s) / 2;
    
    push_down(p, s, t);

    if(l <= mid) update(l, r, c, s, mid, p * 2);
    if(r > mid) update(l, r, c, mid + 1, t, p * 2 + 1);
    d[p] = d[p * 2] + d[p * 2 + 1];
}

//求加和
int sum(int l, int r, int s, int t, int p)
{
    if(l > t || r < s) return 0;
    if(l <= s && t <= r)
    {
        return d[p];
    }
    int mid = s + (t - s) / 2;
    push_down(p, s, t);
    int ans = 0;
    if(l <= mid) ans += sum(l, r, s, mid, p * 2);
    if(r > mid) ans += sum(l, r, mid + 1, t, p * 2 + 1);
    return ans;
}

void solve()
{
    cin >> n >> m;
    a.assign(n + 1 ,0);
    d.assign(4 * n + 1, 0);
    b.assign(4 * n + 1, 0);

    for(int i = 1;i <= n;i++) cin >> a[i];
    build(1, n, 1);

    while(m--)
    {
        int op;
        cin >> op;
        if(op == 1)
        {
            int l, r;
            cin >> l >> r;
            cout << sum(l, r, 1, n, 1) << endl;
        }
        else{
            int l, r, x;
            cin >> l >> r >> x;
            update(l, r, x, 1, n, 1);
        }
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

[前缀和](/posts/acm-keywords/#prefix) · [差分](/posts/acm-keywords/#difference) · [树状数组](/posts/acm-keywords/#fenwick) · [线段树](/posts/acm-keywords/#segment-tree) · [ST表](/posts/acm-keywords/#sparse-table)

- [前缀，差分](/posts/acm-018da06c2817/)
- [1树状数组（范围查询，单点修改）](/posts/acm-1b60614dae05/)
- [树上差分](/posts/acm-181d67d85ef4/)
- [3树状数组（范围查询，范围修改）](/posts/acm-9a6738cce8bd/)
- [2线段树加法和乘法](/posts/acm-2091698e6dfc/)

