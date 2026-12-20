---
title: "3树状数组（范围查询，范围修改）"
published: 2026-11-16
category: ACM竞赛模板
tags: ["数据结构·区间查询"]
description: "这种情况其实线段树最优，但是树状数组不是不能写\r 只是不好理解\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

区间加，还要查区间和，为什么要开两棵[树状数组](/posts/acm-keywords/#fenwick)？

写出前四项就看出来了。设 `d[i] = a[i] - a[i-1]`，`a[0] = 0`。`d[1]` 在四项里都出现了，`d[2]` 出现三次，最后的 `d[4]` 只出现一次。

`S(4) = 4d[1] + 3d[2] + 2d[3] + d[4]`

一般地，`d[i]` 在前 `t` 项里出现 `t - i + 1` 次。把它拆成 `t - (i - 1)`，就得到

`S(t) = t × sum1(t) - sum2(t)`。

## 使用说明

两棵[树状数组](/posts/acm-keywords/#fenwick)维护同一组[差分](/posts/acm-keywords/#difference)值。第一棵存 `d[i]`，第二棵存 `(i-1) × d[i]`，上面的 `sum1`、`sum2` 就是各自的前缀和。

输入 `n m` 和数组，下标从 1 开始。`1 x y k` 给 `[x,y]` 加 `k`。在 `x` 处分别加 `k`、`(x-1)k`，在 `y+1` 处分别减 `k`、`yk`。后一项乘的是 `y`，因为 `(y+1)-1 = y`。

`2 x y` 输出 `S(y) - S(x-1)`。代码提前存下 `n1` 和 `n2`，走树时下标会变，公式里的 `t` 不能跟着变。建表 `O(n log n)`，每次操作 `O(log n)`。带权乘积和中间的和都要留意溢出。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
这种情况其实线段树最优，但是树状数组不是不能写
只是不好理解

维护两个差分，一个di,一个（i- 1） * di
求l到r的和，和单点求值一样，求1到r的减去1到l-1的
算的就是 l * di - (i - 1) * di;
*/
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

void solve()
{
    int n, m;
    cin >> n >> m;
    vector<int> a(n + 1), b(n + 1);
    for(int i = 1; i <= n; i++)
    {
        cin >> a[i];
        b[i] = a[i] - a[i - 1];
    }
    vector<int> tree1(n + 1), tree2(n + 1);
    for(int i = 1; i <= n; i++)
    {
        int k = i;
        while(k <= n)
        {
            tree1[k] += b[i];
            tree2[k] += (i - 1) * b[i];
            k += k & -k;
        }
    }
    while(m--)
    {
        int op;
        cin >> op;
        if(op == 1)
        {
            int x, y, k;
            cin >> x >> y >> k;
            int k1 = k * (x - 1);
            int k2 = k * y;
            y++;
            while(x <= n)
            {
                tree1[x] += k;
                tree2[x] += k1;
                x += x & -x;
            }
            while(y <= n)
            {
                tree1[y] -= k;
                tree2[y] -= k2;
                y += y & -y;
            }
        }
        else{
            int x, y;
            cin >> x >> y;
            int n1= x - 1, n2 = y;
            x--;
            int ans = 0;
            while(x > 0)
            {
                ans -= n1 * tree1[x] - tree2[x];
                x -= x & -x;
            }
            while(y > 0)
            {
                ans += n2 * tree1[y] - tree2[y];
                y -= y & -y;
            }
            cout << ans << endl;
        }
    }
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

[前缀和](/posts/acm-keywords/#prefix) · [差分](/posts/acm-keywords/#difference) · [树状数组](/posts/acm-keywords/#fenwick) · [线段树](/posts/acm-keywords/#segment-tree) · [ST表](/posts/acm-keywords/#sparse-table)

- [前缀，差分](/posts/acm-018da06c2817/)
- [1树状数组（范围查询，单点修改）](/posts/acm-1b60614dae05/)
- [树上差分](/posts/acm-181d67d85ef4/)
- [1线段树基础加法](/posts/acm-d8256bf91c8f/)
- [2线段树加法和乘法](/posts/acm-2091698e6dfc/)

