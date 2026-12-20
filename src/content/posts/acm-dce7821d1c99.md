---
title: "Bellman–Ford"
published: 2026-11-16
category: ACM竞赛模板
tags: ["图论·最短路"]
description: "与Dijkstra相比，这个算法唯一好处在于可以计算负权边，还能检测负环\r 时间复杂度O(nm);"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

有负边，不能直接套普通的 [Dijkstra](/posts/acm-keywords/#dijkstra)。Bellman–Ford 每轮把边扫一遍。起点 `x` 已经能到，若走边 `x → y` 比原来更短，就更新 `v[y]`。

扫完第 `k` 轮，所有最多走 `k` 条边的路径都已经考虑过。同一轮里刚改小的距离也能接着用，所以有时会更快。没有从源点能到的负环时，最短路总能选成简单路径，最多 `n-1` 条边。再扫一轮还能改小，就有可达负环。

## 使用说明

先读组数，每组读 `n m s` 和 `m` 条有向边 `x y z`。有可达负环就输出 `存在负环`。否则按 `1..n` 输出距离，不可达的位置保留 `1000000000`。其他分量里的负环不会触发这次判断。

这里用 `1e9` 当无穷大。需要保留的有限距离，包括中途的前缀距离，都要小于它。时间 `O(nm+n)`，空间 `O(n+m)`。边权全非负、图又稀疏时，优先用堆优化的 [Dijkstra](/posts/acm-keywords/#dijkstra)。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
与Dijkstra相比，这个算法唯一好处在于可以计算负权边，还能检测负环

时间复杂度O(nm);
*/
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

struct node
{
    int x,y,z;
};
void solve()
{
    int n,m,s;
    cin >> n >> m >> s;
    vector<node> a(m);
    for(int i = 0;i < m;i++)
    {
        cin >> a[i].x >> a[i].y >> a[i].z;
    }
    vector<int> v(n+1,1e9);
    v[s] = 0;
    for(int i = 1;i <= n-1;i++)
    {
        for(auto k : a)
        {
            if(v[k.x] < 1e9 && v[k.y] > v[k.x] + k.z)
            {
                v[k.y] = v[k.x] + k.z;
            }
        }
    }

    //检测负环
    bool ok = 0;
    for(auto k : a)
    {
        if(v[k.x] < 1e9 && v[k.y] > v[k.x] + k.z)
        {
            ok = 1;
            break;
        }
    }
    if(ok) cout << "存在负环" << endl;
    else {
        for(int i = 1;i <=n;i++)
        {
            cout << v[i] << " ";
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

[图论](/posts/acm-keywords/#graph) · [Dijkstra](/posts/acm-keywords/#dijkstra) · [负环](/posts/acm-keywords/#negative-cycle)

- [Tarjan](/posts/acm-18decad757c7/)
- [Johnson](/posts/acm-c0539a530149/)
- [Dijkstra](/posts/acm-38c0561d770b/)
- [差分约束](/posts/acm-67eb16b713f6/)

