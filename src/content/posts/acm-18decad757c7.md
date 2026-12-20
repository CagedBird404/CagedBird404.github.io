---
title: "Tarjan"
published: 2026-11-16
category: ACM竞赛模板
tags: ["图论·连通性"]
description: "用 DFS 栈求有向图强连通分量。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

比如 `0 → 1 → 2 → 0`，再从 2 连一条边到 3。前三个点互相可达，从 2 走到 3 就回不来，所以有两个[强连通分量](/posts/acm-keywords/#scc)。

DFS 第一次走到 `u` 时，记下访问顺序 `dfn[u]`，把它压栈。这个栈存的是还没分好组的点。递归已经返回了，点也可能还留在栈里。

## 使用前提与复杂度

`dfn[u]` 记下就不改了。`low[u]` 初值等于 `dfn[u]`，用来记从 `u` 沿 DFS 树向下走，再至多走一条边到栈内的点，能碰到的最小时间戳。扫到一条边 `u → v`，分三种情况。

- 没去过 `v`，先递归，回来让 `low[u]` 和 `low[v]` 取最小值。
- 去过且还在栈里，让 `low[u]` 和 `dfn[v]` 取最小值。
- 已经出栈，说明 `v` 归到别的分量了，跳过。

当 `low[u] == dfn[u]`，从栈顶一直弹到 `u`，这一批点的分量编号相同。上面的例子先弹 3，再一起弹出 2、1、0。

传入邻接表，点编号为 `0..n-1`。返回数组里两个编号相同，就说明这两个点互相可达。时间 `O(n + m)`，除图外用 `O(n)` 空间。遇到长链要小心递归栈。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

vector<int> stronglyConnectedComponents(const vector<vector<int>>& graph) {
    int n = (int)graph.size(), timer = 0, count = 0;
    vector<int> dfn(n), low(n), stack, component(n, -1);
    vector<bool> inStack(n);
    function<void(int)> dfs = [&](int u) {
        dfn[u] = low[u] = ++timer;
        stack.push_back(u); inStack[u] = true;
        for (int v : graph[u]) {
            if (!dfn[v]) { dfs(v); low[u] = min(low[u], low[v]); }
            else if (inStack[v]) low[u] = min(low[u], dfn[v]);
        }
        if (low[u] == dfn[u]) {
            while (true) {
                int v = stack.back(); stack.pop_back();
                inStack[v] = false; component[v] = count;
                if (v == u) break;
            }
            ++count;
        }
    };
    for (int u = 0; u < n; ++u) if (!dfn[u]) dfs(u);
    return component;
}
```

## 相关知识点

[强连通分量](/posts/acm-keywords/#scc) · [拓扑排序](/posts/acm-keywords/#topological) · [DFS](/posts/acm-keywords/#dfs)

- [树型dp](/posts/acm-cde7944003fd/)
- [P_4017_最大食物链(拓扑排序)](/posts/acm-bb016f9e4308/)
- [期望dp](/posts/acm-95f75c628fe0/)
- [2-sat问题](/posts/acm-921f68f2aebd/)

