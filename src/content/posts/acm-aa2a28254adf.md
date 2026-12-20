---
title: "分治 平面最近点对"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法·搜索与分治"]
description: "分治 平面最近点对的学习实现与使用笔记。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

读入 `n` 个平面上的整点，找距离最近的一对。注意这里输出的是**距离的平方**。比如只有 `(0,0)` 和 `(3,4)` 两个点，输出 25。

按横坐标排好，分成左右两半。两边分别递归，先拿到一个较小的距离平方 `ans`。还漏了一种情况，最近的两个点刚好分在两边。

如果这一对能更近，它们到分界线的水平距离平方都得小于 `ans`。把这条窄带里的点拿出来，按纵坐标排序。固定一个点往后看，纵坐标差的平方一旦不小于 `ans`，后面的全都不用比了。

## 使用说明

左右两边各自已经求过最近点对，所以同一边的点不会挤得太密。设合并前的最短距离为 `d > 0`，在宽 `2d`、高 `d` 的范围里，左右各半再分成边长 `d/2` 的小格，每格至多放一个同侧的点。这样每个点只需比较常数次。

这份写法每层还得重新按纵坐标排序，总时间 `O(n log² n)`，额外空间 `O(n)`。若递归时归并维护纵坐标顺序，能省掉一个 `log n`。

至少要有两个点。还有个坑，`ksm(x, 2)` 在最后一轮多算了一次平方，连 `x⁴` 都可能溢出。这里只求平方，直接乘就好。坐标差、平方以及相加的结果都要检查范围，必要时先转成更宽的整数再做减法。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

int ksm(int base,int a)
{
    int ans=1;
    while(a)
    {
        if (a & 1)
        {
            ans = ans * base;
        }
        base = base * base;
        a >>=1;
    }
    return ans;
}

struct date{
    int x;
    int y;
};
int cal(date a,date b)
{
    return ksm((a.x - b.x) , 2) + ksm((a.y - b.y) , 2);
}
vector<date> a;
int ans; 
int fz(int l,int r)
{
    if(l>=r)
    {
        return LLONG_MAX;
    }
    if(l+1 == r)
    {
        return cal(a[l],a[r]);
    }
    int mid = l + (r - l) / 2;
    int s=fz(l,mid);
    int h=fz(mid + 1,r);
    ans = min(s,h);
    vector<date> p;
    for (int i = l;i<=r ;i++)
    {
        if((a[i].x - a[mid].x) * (a[i].x - a[mid].x) < ans)
        {
            p.emplace_back(a[i]);
        }
    }
    sort(all(p),[](auto a,auto b){
        return a.y < b.y;
    });
    for (int i=0;i<p.size();i++)
    {
        for(int j=i+1;j<p.size();j++)
        {
            if((p[i].y - p[j].y) * (p[i].y - p[j].y) < ans)
            {
                ans = min(ans,cal(p[i],p[j]));
            }
            else{
                break;
            }
        }
    }
    return ans;
}
void solve()
{
    ans = LLONG_MAX;
    int n;
    cin >> n;
    a.resize(n);
    for(int i=0;i<n;i++)
    {
        cin >> a[i].x >> a[i].y;
    }
    sort(all(a),[](date a,date b){
        return a.x<b.x;
    });
    cout<<fz(0,n-1);

}
//将每组测试用例的处理逻辑写在里面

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
- [bfs 多源找最近最大值](/posts/acm-addc6cc81933/)

