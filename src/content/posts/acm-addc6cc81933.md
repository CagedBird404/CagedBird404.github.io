---
title: "bfs 多源找最近最大值"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法·搜索与分治"]
description: "bfs特点是逐层扩散，从源头目标点扩散了几层，最短路径就是多少\r bfs使用特征是，任意两个节点之间的 相互距离 相同\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

地图上 1 是陆地，0 是海洋。先求每个海洋格子到**最近**陆地的距离，再在这些距离里取**最大**值。

从每个海洋格子出发搜一遍太慢。干脆把所有陆地一起放进队列，当作第 0 层。往上下左右走一步，代价都一样，哪个源点先走到某个格子，走的步数就是它到最近陆地的距离。入队时就标记，免得同一格被推好几次。

普通 BFS 只有一个起点，多源 BFS 可以有一堆。这里每个格子都记了距离，队头一次弹一个就行。要是只想用一个变量记层数，就得先记下本层有多少个格子，弹完这一批再加一。

## 使用说明

**这里的 `visited[x][y]++` 写错了。** 后置自增给相邻格的是旧值，还把当前格改了。比如一行 `1 0 0`，两个海洋格子应该分别离陆地 1 步、2 步，下面的代码却会输出 1。

保留“陆地标 1，未访问标 0”的写法，可以让 `visited[nx][ny] = visited[x][y] + 1`，再用 `visited[nx][ny] - 1` 更新最大距离。这就把标记多出来的 1 扣掉了。

全是海洋或全是陆地都输出 `-1`。数组开了 `101 × 101`，下标从 1 开始，行列数最多各 100。这里按单组写，若改成多组还要重置队列和标记。每格至多入队一次，时间和空间都是 `O(nm)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
bfs特点是逐层扩散，从源头目标点扩散了几层，最短路径就是多少
bfs使用特征是，任意两个节点之间的 相互距离 相同
bfs开始时可以是多个源头，也可以是单个源头
bfs频繁使用队列，可以是单点弹出，也可以是整层弹出
bfs进行时，进入队列的节点需要标记状态，防止一个节点频繁进出队列
bfs进行时可能会包括 剪枝策略 的设计
m*n的矩阵，复杂度为O(m*n)
*/
/*
地图分析
你现在手里有一份n*m的地图
上面每个格子都用0或者1标记，0代表海洋，1代表陆地
请你找出一个海洋单元格，这个海洋单元格到离他最近的陆地单元格距离是最大的
并返回距离，如果只有海洋或者陆地，请返回-1
*/
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;
vector<vector<int>> mp(101,vector<int>(101));
queue<pair<int,int>> q;
int l,r,n,m;
vector<vector<int>> visited(101,vector<int>(101));

/*
(x,y) i来到0位置：x + move[i],y + move[i+1] -> x-1,y
(x,y) i来到1位置：x + move[i],y + move[i+1] -> x,y+1
(x,y) i来到2位置：x + move[i],y + move[i+1] -> x+1,y
(x,y) i来到3位置：x + move[i],y + move[i+1] -> x,y-1
*/
void solve()
{
    l=r=0;
    cin >> n >> m;
    int num=0;
    for(int i=1;i<=n;i++)
    {
        for(int j=1;j<=m;j++)
        {
            cin >> mp[i][j];
            if(mp[i][j]==1)
            {
                q.push({i,j});
                visited[i][j]=1;
                num++;
            }
        }
    }
    int move[5]={-1,0,1,0,-1};
    if(num==0 || num==(n*m))
    {
        cout<<"-1";
        return;
    }
    int level=0;
    while(!q.empty())
    {
        auto [x,y] = q.front();
        q.pop();
        for(int i=0;i<4;i++)
        {
            int nx = x + move[i];
            int ny = y + move[i+1];
            if(nx >= 1 && nx <= n && ny >= 1 && ny <= m && mp[nx][ny] == 0 && !visited[nx][ny])
            {
                visited[nx][ny] = visited[x][y]++;
                level = max(level,visited[nx][ny]);
                q.push({nx,ny});
            }
        }
    }
    cout << level <<endl;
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

[DFS](/posts/acm-keywords/#dfs) · [BFS](/posts/acm-keywords/#bfs) · [二分查找](/posts/acm-keywords/#binary-search)

- [最长上升子序列](/posts/acm-30bcfb439008/)
- [ST表](/posts/acm-227c4f00c3c6/)
- [Tarjan](/posts/acm-18decad757c7/)
- [树型dp](/posts/acm-cde7944003fd/)
- [AC自动机](/posts/acm-774260652a67/)

