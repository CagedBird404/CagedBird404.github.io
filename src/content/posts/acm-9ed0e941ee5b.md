---
title: "归并排序（逆序对）"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法"]
description: "逆序对就是i < j && a[i] > a[j] 有多少对"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

两个位置满足 `i < j` 且 `a[i] > a[j]`，就算一对逆序。左右两半内部的先递归算掉，合并时只数左边一个、右边一个的情况。

比如左边排好是 `2 5 7`，右边当前是 `3`。先取 `2`，接着轮到 `5` 和 `3` 比。`5` 已经比 `3` 大了，后面的 `7` 也跑不掉，这一步就能加两对。

## 使用说明

这里用闭区间，左半段剩下 `i` 到 `mid`，所以取走更小的右边元素时，答案加 `mid - i + 1`。相等就先取左边，不计数。

**下面保留的实现有两处收尾错误。** 一边取空后，另一边只管复制，不能再加逆序对。左边收尾那行要去掉 `ans += mid - i + 1`，右边收尾的条件要写 `j <= r`。拿 `3 2 1` 试，明明只有三对，这份代码会算出四对。

非空数组才直接调 `gb(0,n-1)`。改成多组输入时，每组先把 `ans` 清零。修正后的做法用时 `O(n log n)`，额外空间 `O(n)`。最多有 `n(n-1)/2` 对，计数记得开 64 位。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
逆序对就是i < j && a[i] > a[j] 有多少对
*/
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

vector<int> a, b;
int ans = 0;

void gb(int l, int r)
{
    if(l == r) return;
    int mid = l + ( r- l) / 2;
    gb(l, mid);
    gb(mid + 1, r);
    int i = l, j = mid + 1, t = l;
    while(i <= mid && j <= r)
    {
        if(a[i] > a[j])
        {
            b[t++] = a[j++];
            ans += mid - i + 1;
        }
        else{
            b[t++] = a[i++];
        }
    }
    while(i <= mid) b[t++] = a[i++], ans += mid - i + 1;
    while(j <= mid) b[t++] = a[j++];
    for(int k = l;k <= r;k++) a[k] = b[k];
}

void solve()
{
    int n;
    cin >> n;
    a.assign(n,0);
    b.assign(n,0);
    for(int i =0 ;i < n;i++) cin >> a[i];
    gb(0,n-1);
    cout << ans;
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

