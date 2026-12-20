---
title: "km算法"
published: 2026-11-16
category: ACM竞赛模板
tags: ["图论·匹配与网络流"]
description: "这个和二分图的区别是，他带了权值\r 要求权值的最大\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

左右各有 `n` 个点，每个点都要配上，求选出的 `n` 条边的最大权值和。比如两行权值是 `[9,8]` 和 `[7,1]`，先拿 9 就只剩 1，换成 8 和 7 反而有 15。

KM 给每个点一个顶标，始终让 `lx[x] + ly[y] ≥ w[x][y]`。左边先取各行最大值，右边全取 0。随便挑一组完美匹配，把这 `n` 个不等式加起来，左边都是全部顶标之和。所以只要找出一组全取等号的完美匹配，就一定最优。

只走取等号的边，找不到空位怎么办？`slack[y]` 记交替树里的左点连到树外右点 `y`，离等号最少还差多少。取这些差里的最小值 `delta`，树内左标减它、右标加它。原来树里的等号还在，又能多走到一个右点。遇到空位就沿 `pre` 倒着换匹配。

## 使用说明

**这里的 `m` 是边数。** 先读组数，每组给 `n m` 和 `m` 条 `u v w`。两边都从 1 编到 `n`，重边只留最大的。先输出总权值，再按右点编号输出对应的左点。

这版要保证有完美匹配。缺边也填进了矩阵，没解时有可能把缺边配上，最后求和时跳过它，仍然输出一组编号。比如 `n = 1, m = 0`，就会输出总和 0、匹配点 1，不能用它判无解。

真边权必须大于 `-2e18`。唯一一条真边要是恰好等于它，也会被当成缺边，算出 0。`slack` 的初值又是 `2e18`，还要给调标和求和留余量。设 `W` 是边权绝对值的最大值，保守些可取 `4nW < 2 × 10^18`。

求最小权值和时，先给每条真边的权值取反，再处理重边并初始化顶标，答案取反。别连缺边也翻过来。算上读边，每组时间 `O(m+n³)`，空间 `O(n²)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
这个和二分图的区别是，他带了权值
要求权值的最大

初始化，左部顶标 = max(出边边权最大值)，右部顶表 = 0

求最小的边权匹配和，就是将边权值反过来，改成负数
再求最大匹配边权和，注意左部要再次初始化值
最后结果要取反再加
*/
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

int n, m;
vector<vector<int>> w;
vector<int> match, lx, ly, slack, pre;
vector<bool> visy;

void bfs(int u) {
    int x, y = 0, yy = 0, delta;
    fill(slack.begin(), slack.end(), 2e18);
    fill(pre.begin(), pre.end(), 0);
    fill(visy.begin(), visy.end(), false);
    
    match[y] = u;
    while (true) {
        x = match[y];
        delta = 2e18;
        visy[y] = true;
        for (int i = 1; i <= n; i++) {
            if (visy[i]) continue;
            if (lx[x] + ly[i] - w[x][i] < slack[i]) {
                slack[i] = lx[x] + ly[i] - w[x][i];
                pre[i] = y;
            }
            if (slack[i] < delta) {
                delta = slack[i];
                yy = i;
            }
        }
        for(int i = 0; i <= n; i++)
        {
            if(visy[i])
            {
                lx[match[i]] -= delta;
                ly[i] += delta;
            } 
            else{
                slack[i] -= delta;
            }
        }
        y = yy;
        if(match[y] == 0) break;
    }
    while(y){
        match[y] = match[pre[y]];
        y = pre[y];
    }
}

void solve()
{
    cin >> n >> m; // n左部点数，m右部点数(如果要求完美匹配要求n <= m)
    // 假设都是n吧，如果不都是，可以把缺的补0
    // 对于不存在的边，权值设为-INF
    
    w.assign(n + 1, vector<int>(n + 1, -2e18)); // 边权矩阵，1-indexed
    
    for (int i = 0; i < m; ++i) {
        int u, v, weight;
        cin >> u >> v >> weight;
        w[u][v] = max(w[u][v], weight);
    }

    match.assign(n + 1, 0); // 右部点匹配的左部点
    lx.assign(n + 1, -2e18); // 顶标
    ly.assign(n + 1, 0);
    slack.assign(n + 1, 0);
    pre.assign(n + 1, 0);
    visy.assign(n + 1, false);

    // 初始化lx为左部点出边的最大权值
    for(int i = 1; i <= n; i++){
        for(int j = 1; j <= n; j++)
        {
            lx[i] = max(lx[i], w[i][j]);
        }
    }

    for(int i = 1; i <= n; i++) 
    {
        bfs(i);
    }

    int res = 0;
    for(int i = 1; i <= n; i++) {
        if (w[match[i]][i] != -2e18)
        {
            res += w[match[i]][i];
        }
    }
    
    cout << res << endl;
    for (int i = 1; i <= n; ++i) {
        // 输出右部点i匹配的左部点，没有则为0。注意这里的变量名不要弄混，一般题目如果左边少，可能要特殊处理
        cout << match[i] << " \n"[i == n];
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

[二分图匹配](/posts/acm-keywords/#matching) · [网络流](/posts/acm-keywords/#flow) · [图论](/posts/acm-keywords/#graph)

- [Tarjan](/posts/acm-18decad757c7/)
- [Johnson](/posts/acm-c0539a530149/)
- [最大匹配法dfs](/posts/acm-2e047f003844/)
- [最小路覆盖问题](/posts/acm-8830d80818b6/)
- [最大流EK](/posts/acm-d5f52484032e/)

