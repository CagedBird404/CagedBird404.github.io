---
title: "2-sat问题"
published: 2026-11-16
category: ACM竞赛模板
tags: ["图论·连通性"]
description: "给出n个变量x，每个变量只能取0/1，给出m个条件，\r 比如xi = 0/1，或者xj = 0/1\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

给 `n` 个只能取 0 或 1 的变量，再给 `m` 个条件，每个条件里两句话至少要有一句成立。比如“`x1 = 1` 或者 `x2 = 0`”，单看这句话，谁也定不下来。可一旦选了 `x1 = 0`，就只能选 `x2 = 0`。同理，选了 `x2 = 1` 就得选 `x1 = 1`。

这就是两条有向边。把每个变量拆成两个点，`i` 代表取 0，`i + n` 代表取 1。输入 `i a j b`，就从“`xi ≠ a`”连向“`xj = b`”，再从“`xj ≠ b`”连向“`xi = a`”。

## 使用说明

跑一遍 Tarjan。如果 `i` 和 `i + n` 在同一个强连通分量里，取 0 能推出取 1，取 1 又能推出取 0，怎么选都矛盾，输出 `IMPOSSIBLE`。

否则输出 `POSSIBLE`，每对点取分量编号较小的那个。这里 Tarjan 先弹出的分量编号小，边从大编号指向小编号或留在分量内。假设选了 A，又有 A → B，却选了 B 的反面。沿 A → B 和“非 B → 非 A”看分量编号，就有 `编号(非 A) ≤ 编号(非 B) < 编号(B) ≤ 编号(A)`。这就和选了 A 矛盾。所以这样选满足全部条件。换成别的编号顺序时，别直接照搬比较号。

注释里的例子中，`x2` 只能取 0，`x1` 只能取 1，`x3` 两种都行。按变量编号输出，`1 0 0` 和 `1 0 1` 都可以。

图有 `2n` 个点、`2m` 条边，时间和空间都是 `O(n + m)`。点和边都从 1 开始编号，`2n`、`2m` 都要小于 `N`。这里把 `int` 换成了 `long long`，大数组占用和递归深度都要留意。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
给出n个变量x，每个变量只能取0/1，给出m个条件，
比如xi = 0/1，或者xj = 0/1
求2-sat问题就是求出满足m个条件的一组x

样例：x2只能取0，x1只能取1，x3能取0或1

时间复杂度O(n + m)
*/
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

const int N = 2e6 + 10;
int head[N], to[N], ne[N], tot;
int dfn[N], low[N], stk[N], scc[N];
bool in_stk[N];
int tim, top, cnt;

void add(int u, int v)
{
    to[++tot] = v;
    ne[tot] = head[u];
    head[u] = tot;
}

void tarjan(int x)
{
    dfn[x] = low[x] = ++tim;
    stk[++top] = x;
    in_stk[x] = true;
    for(int i = head[x]; i; i = ne[i])
    {
        int y = to[i];
        if(!dfn[y])
        {
            tarjan(y);
            low[x] = min(low[x], low[y]);
        }
        else if(in_stk[y])
        {
            low[x] = min(low[x], dfn[y]);
        }
    }

    if(low[x] == dfn[x])
    {
        ++cnt;
        int y;
        do {
            y = stk[top--];
            in_stk[y] = false;
            scc[y] = cnt;
        } while (y != x);
    }
}

void solve()
{
    int n, m;
    cin >> n >> m;
    
    tot = tim = top = cnt = 0;
    for (int i = 1; i <= 2 * n; ++i) {
        head[i] = dfn[i] = low[i] = scc[i] = 0;
        in_stk[i] = false;
    }

    for (int i = 1; i <= m; ++i) {
        int i1, a, i2, b;
        cin >> i1 >> a >> i2 >> b;
        // i1为a OR i2为b
        // !a -> b, !b -> a
        add(i1 + (a ^ 1) * n, i2 + b * n);
        add(i2 + (b ^ 1) * n, i1 + a * n);
    }

    for (int i = 1; i <= 2 * n; ++i) {
        if (!dfn[i]) {
            tarjan(i);
        }
    }

    for (int i = 1; i <= n; ++i) {
        if (scc[i] == scc[i + n]) {
            cout << "IMPOSSIBLE\n";
            return;
        }
    }
    cout << "POSSIBLE\n";
    for (int i = 1; i <= n; ++i) {
        cout << (scc[i] > scc[i + n]) << " \n"[i == n];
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
        cout << endl;
    }
}
```

## 相关知识点

[强连通分量](/posts/acm-keywords/#scc) · [拓扑排序](/posts/acm-keywords/#topological) · [DFS](/posts/acm-keywords/#dfs)

- [Tarjan](/posts/acm-18decad757c7/)
- [树型dp](/posts/acm-cde7944003fd/)
- [P_4017_最大食物链(拓扑排序)](/posts/acm-bb016f9e4308/)
- [期望dp](/posts/acm-95f75c628fe0/)

