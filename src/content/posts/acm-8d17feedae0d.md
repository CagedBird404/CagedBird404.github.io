---
title: "sg函数"
published: 2026-11-16
category: ACM竞赛模板
tags: ["数学·博弈论"]
description: "图游戏概念\r 任何局面都认为是图中的点，每一个局面都可以通过一种行动，走向图中的另一个点\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

把局面看成点，一步能走到的局面就是它的后继。这里讨论双方走法相同、一定会结束、轮到自己没法走就输的游戏。

一个点的 SG 值等于所有后继 SG 值的 `mex`，也就是从 0 开始第一个没出现的整数。没路可走时集合为空，SG 值自然是 0。反过来却未必，比如后继的值只有 1 和 2，照样有 `mex{1,2} = 0`。这时能走，但走到哪里都把必胜局面留给了对方。

所以 SG 值为 0 时先手必败，非零时先手总能走到一个 SG 值为 0 的局面。几个独立游戏合在一起，每步只能动其中一个，总 SG 值就是各自 SG 值的异或和。

## 使用说明

下面用 P8369 记一下先异或、再取 `mex` 的顺序。长度为 `x`，拿掉长度 `a` 的一段，若左边剩 `i`，右边就剩 `x−i−a`。它们是同一次操作留下的两个独立局面，应该把 `sg[i] ^ sg[x−i−a]` 作为一个值放进集合。把长度 `a, b, c` 和每种合法位置都试完，再求集合的 `mex`。

读入三个正长度和询问数 `q`，每次问一个 `0 ≤ x ≤ 1000` 的长度。短到哪一段都拿不走时返回 0。程序输出的是赢家，SG 为 0 输出 2，否则输出 1。设最大询问为 `X`，用记忆化和 `set` 计算所有状态至多花 `O(X² log(X+1))` 时间，另有 `O(q)` 的询问开销。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
图游戏概念
任何局面都认为是图中的点，每一个局面都可以通过一种行动，走向图中的另一个点
如果当前行动有若干个，那么后继节点就有若干个。最终，必败局面的点认为没有后继节点
每个公平游戏都可以对应一张图

我们规定必败点是A，那么sg(A) = 0
假设状态点是B，那么sg(B) = 查看B所有后继节点的sg值，其中没有出现过的最小自然数
如果sg(B) != 0，那么状态B为必胜态， = 0 则为必败态

sg定理，如果一个ICG游戏(总)，由若干个独立的ICG子游戏构成，那么：
sg(总) = sg(分1) ^ sg(分2) ^ sg(分3)......
*/

//我其实更倾向于把他归于一类思想，主要也是打表记忆化的手段
//下面是P8369

#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;
vector<int> sg(1001);
vector<int> vi(1001);
int a,b,c;

int cc(int x)
{
    if(x < min({a,b,c})) return 0;
    if(vi[x]) return sg[x];
    vi[x] = 1;
    set<int> S;
    
    for(int i = 0;i <= x;i++)
    {
        int o = 0;
        if(i <= x - a) S.insert(cc(i) ^ cc(x - i - a));
        if(i <= x - b) S.insert(cc(i) ^ cc(x - i - b));
        if(i <= x - c) S.insert(cc(i) ^ cc(x - i - c));
    }
    int k = 0;
    while(S.count(k)) k++;
    return sg[x] = k;
}

void solve()
{
    cin >> a >> b >> c;
    int q;
    cin >> q;
    while(q--)
    {
        int x;
        cin >> x;
        cout << (!cc(x) ? 2 : 1) << endl;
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

[动态规划](/posts/acm-keywords/#dp) · [复杂度](/posts/acm-keywords/#complexity)

- [01背包问题](/posts/acm-b56927a13e82/)
- [数位dp](/posts/acm-927f6f82d7ce/)
- [板子简洁版](/posts/acm-32e5ca0175a7/)

