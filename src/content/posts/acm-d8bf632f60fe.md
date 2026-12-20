---
title: "三分"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法"]
description: "二分查找一般适用于单调函数，\r 对于凸函数极值的求解，可以考虑三份搜索。\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

做[二分查找](/posts/acm-keywords/#binary-search)时，通常靠判断条件的单调性缩小范围。要是数列先升后降，想找峰顶，单看一个点的值就不好判断了。三分的做法是在区间里取两个点 `m1 < m2`，看哪边更高。

按先严格上升、再严格下降来想。若 `a[m1] < a[m2]`，峰顶不可能在 `m1` 或它左边，否则从 `m1` 到 `m2` 应该越走越低。若 `a[m1] > a[m2]`，就舍掉 `m2` 和它右边的数。两处一样高时峰顶在中间。剩下两三个数直接扫。

## 使用说明

找最小值就把方向反过来，用在先降后升的单谷上。和[二分查找](/posts/acm-keywords/#binary-search)一样，每次都能去掉固定比例的候选位置。数组访问是常数时间，单次三分用时 `O(log n)`，额外空间 `O(1)`。

**这段主程序不能拿来查任意区间的极差。** 比如 `1 5 4 2` 是单峰，最大值能找到 `5`。但 `find_min` 比较 `5` 和 `4` 后把左端的 `1` 丢了，得到 `2`，最后输出 `3`，正确的极差应是 `4`。静态区间反复查最大、最小值可以用 ST 表。

下面按从 `1` 开始的闭区间读入查询。开头注释里的分组评分是另一个问题，这段程序没有计算那个式子。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
二分查找一般适用于单调函数，
对于凸函数极值的求解，可以考虑三份搜索。
具体的就是把候选区域分成三份，然后去掉一份不可能存在极值的区间，直到逼近极值
*/
/*
如果f(m1) > f(m2)则不要最右面的区间
如果f(m1) < f(m2)则不要最左面的区间
不断逼近，直到找到最大值
*/

/*
有n个种族，每个种族有ai个人，要求把所有人分成m组，
给定x和b，定义p为在不同组中同种族的人的pair对数，
分组的评分定义为 b * P - x * (m-1)
*/
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

int find_max(int l,int r,vector<int> &a)
{
    int left = l,right = r;
    while(left < right)
    {
        if(right - left <= 2)
        {
            int Max = a[left];
            for(int i=left;i<=right;i++)
            {
                Max = max(Max,a[i]);
            }
            return Max;
        }
        int m1 = left + (right - left)/3;
        int m2 = right - (right - left)/3;
        if(a[m1] < a[m2])
        {
            left = m1+1;
        }
        else{
            right = m2-1;
        }
    }
    return a[left]; // 如果左右直接相等，返回这个值
}
int find_min(int l,int r,vector<int> &a)
{
    int left = l;
    int right = r;
    while(left < right)
    {
        if(right - left <= 2)
        {
            int Min = a[left];
            for(int i=left;i<=right;i++)
            {
                Min = min(Min,a[i]);
            }
            return Min;
        }
        int m1 = left + (right - left)/3;
        int m2 = right - (right - left)/3;
        if(a[m1] < a[m2])
        {
            right = m2 -1;
        }
        else{
            left = m1 + 1;
        }
    }
    return a[left];
}
void solve()
{
    int n,m;
    cin >> n >> m;
    vector<int> a(n+1);
    for(int i=1;i<=n;i++)
    {
        cin >> a[i];
    }
    while(m--)
    {
        int l,r;
        cin >> l >> r;
        int Max = find_max(l,r,a);
        int Min = find_min(l,r,a);
        cout<<Max - Min<<endl;
        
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

[二分查找](/posts/acm-keywords/#binary-search) · [状态压缩](/posts/acm-keywords/#bitmask) · [离散化](/posts/acm-keywords/#discretization)

- [最长上升子序列](/posts/acm-30bcfb439008/)
- [ST表](/posts/acm-227c4f00c3c6/)
- [状压dp](/posts/acm-48022e812913/)
- [二进制暴力组合数组的数](/posts/acm-decba90bda9a/)
- [离散化天际线](/posts/acm-eed522332a27/)

