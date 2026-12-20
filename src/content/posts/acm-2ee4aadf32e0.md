---
title: "回溯 分数字"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法·搜索与分治"]
description: "回溯 分数字的学习实现与使用笔记。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

把正整数 `n` 分成 `k` 个正整数，只换顺序算同一种。比如把 5 分成 3 份，只有 `3 + 1 + 1` 和 `2 + 2 + 1`。

按从大到小的顺序选，允许相等。`dp(now, s, num)` 表示还剩 `now`，要分成 `num` 份，这次最多选 `s`。选了 `i`，下次的上限就改成 `i`，同一个拆法也就不会重复出现。

## 使用说明

既然当前选的是剩下这些数里最大的，它至少得是平均数向上取整。又得给后面的每一份留个 1，所以上限取 `min(s, now - num + 1)`。只剩最后一份时，剩多少就填多少。

这里按 `1 ≤ k ≤ n` 来看。虽然函数名叫 `dp`，实际做的是回溯，没有记忆化，搜索量取决于枚举到的拆法和中间状态，递归深度为 `O(k)`。

参数最好用整数。正整数向上取整可写成 `(now - 1) / num + 1`，免得用 `double` 再转整数时丢精度。程序直接输出计数，没有对上面的 `MOD` 取模，答案得放得进 `long long`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
// #pragma GCC optimize(2)
#include <bits/stdc++.h>
using namespace std;
#define int long long
#define endl '\n'
#define all(x) (x).begin(), (x).end()

constexpr int MOD = 998244353;
// -9.2e18 ~ 9.2e18
int ans;
double n,k;
void dp(double now,double s,double num)
{
    //cout<<now<<" ";
    if(num==1) 
    {
        ans++;
        return;
    }
    
    double Max=now-(num-1);
    double Min=(now+num-1) / num;
     Max=min(Max,s);
    for(int i=Min;i<=Max;i++)
    {
        dp(now-i,i,num-1);
    }
}

void solve()
{
    ans=0;
    cin>>n>>k;
    dp(n,n,k);
    cout<<ans;
}


signed main()
{
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    //cout << setiosflags(ios::fixed) << setprecision(2);
    int TT = 1;
     //cin >> TT;
    while (TT--)
    {
        solve();
         cout << endl;
    }
}
```

## 相关知识点

[DFS](/posts/acm-keywords/#dfs) · [BFS](/posts/acm-keywords/#bfs) · [二分查找](/posts/acm-keywords/#binary-search)

- [最长上升子序列](/posts/acm-30bcfb439008/)
- [ST表](/posts/acm-227c4f00c3c6/)
- [Tarjan](/posts/acm-18decad757c7/)
- [树型dp](/posts/acm-cde7944003fd/)
- [bfs 多源找最近最大值](/posts/acm-addc6cc81933/)

