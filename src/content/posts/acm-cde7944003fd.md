---
title: "树形dp"
published: 2026-11-16
category: ACM竞赛模板
tags: ["动态规划"]
description: "套路：\r 1.分析父树得到答案需要子树的哪些信息\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

做树形 DP，我先想父节点需要从儿子那里知道什么。

比如在一棵带点权的树上选一些点，相邻的两个点不能一起选，求最大的点权和。只告诉父节点“这棵子树最多能拿多少”就不够了。父节点选了，儿子就必须不选，还得知道这一种情况的答案。

所以每棵子树存两个值。

- `dp[u][0]` 不选 `u`。每个儿子都能自己决定选不选，累加 `max(dp[v][0], dp[v][1])`。
- `dp[u][1]` 选 `u`。先算上自己的 `a[u]`，再累加每个儿子的 `dp[v][0]`。

确定了 `u` 的选法，各棵子树之间就互不影响了。

## 使用说明

比如一条链上三个点的权值依次是 4、7、4。把中间的点当根来想，选它只能拿 7，不选它就能拿两端的 `4 + 4 = 8`。根选在哪儿不影响最终答案。

代码只读一组，先读 `n` 和 `n` 个点权，再读 `n - 1` 条无向边。点从 1 开始编号，`1 ≤ n < N`。从 1 开始 DFS，跳过父节点，等儿子都算完再往上合并。最后取根的两种状态里较大的那个。允许一个点都不选，所以权值全为负时输出 0。

每条边只走常数次，时间和空间都是 `O(n)`。如果树退化成一条长链，递归太深可能爆栈。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
套路：
1.分析父树得到答案需要子树的哪些信息
2.把子树信息的全集定义成递归返回值
3.通过递归让子树返回全集信息
4。整合子树的全集信息得到父树的全集信息并返回
*/
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;
constexpr int N = 2e5 + 10;
vector<int> adj[N];
int dp[N][2]; // dp[u][0] 不选u, dp[u][1] 选u
int a[N];     // 节点权值

void dfs(int u, int p)
{
    dp[u][0] = 0;
    dp[u][1] = a[u];
    for (auto v : adj[u])
    {
        if (v == p) continue;
        dfs(v, u);
        // 状态转移方程（以最大权独立集为例：“没有上司的舞会”）
        dp[u][0] += max(dp[v][0], dp[v][1]);
        dp[u][1] += dp[v][0];
    }
}

void solve()
{
    int n;
    cin >> n;
    
    // 初始化清空
    for(int i = 1; i <= n; i++) 
    {
        adj[i].clear();
        dp[i][0] = dp[i][1] = 0;
    }
    
    // 读入点权
    for(int i = 1; i <= n; i++) cin >> a[i];
    
    // 读入边
    for(int i = 1; i < n; i++) 
    {
        int u, v;
        cin >> u >> v;
        adj[u].push_back(v);
        adj[v].push_back(u);
    }
    
    dfs(1, 0); // 从根节点(默认1)开始DFS
    
    cout << max(dp[1][0], dp[1][1]) << endl;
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
        cout << endl;
    }
}
```

## 相关知识点

[动态规划](/posts/acm-keywords/#dp) · [状态压缩](/posts/acm-keywords/#bitmask) · [二分查找](/posts/acm-keywords/#binary-search)

- [01背包问题](/posts/acm-b56927a13e82/)
- [数位dp](/posts/acm-927f6f82d7ce/)
- [最长上升子序列](/posts/acm-30bcfb439008/)
- [ST表](/posts/acm-227c4f00c3c6/)
- [状压dp](/posts/acm-48022e812913/)

