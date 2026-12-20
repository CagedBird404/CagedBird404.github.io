---
title: "最长上升公共子序列"
published: 2026-11-16
category: ACM竞赛模板
tags: ["动态规划"]
description: "用于找最长公共上升子序列\r 时间复杂度O(nm)"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

找一串数，在 `a` 和 `b` 里都能按原顺序挑出来，还得严格上升。两边都可以跳过一些数。

依次读入 `n`、数组 `a`、`m`、数组 `b`。每处理完 `a` 的一个前缀，用 `dp[j]` 记以 `b[j]` 结尾的最长公共上升子序列长度。固定 `a[i]`，把 `b` 从左到右扫一遍。

- 遇到 `b[j] < a[i]`，用 `dp[j]` 更新 `l`。这样 `l` 记的就是前面能接上 `a[i]` 的最大长度。
- 遇到 `b[j] == a[i]`，两个数组终于匹配上了，用 `l + 1` 更新 `dp[j]`。

这一轮只改和 `a[i]` 相等的位置，更新 `l` 又只看严格小于它的位置，所以同一个 `a[i]` 不会被接两次。

## 使用说明

只求长度，取 `dp` 里的最大值就行。时间 `O(nm)`，除输入外用 `O(m)` 空间。若有空数组，先输出长度 0 并返回，尤其是 `m = 0` 时不能访问 `dp[num]`。

**下面回溯序列的部分有问题。** 试一下 `a = [2,3,4,1,2]`，`b = [1,2,3,4]`。处理完前三个数，已经得到 `2 3 4`。扫到最后一个 2 时，又找到了 `1 2`，于是把 2 的前驱改成了 1。

原先 3 的前驱还指着同一个 2。现在从 4 往回找，反转后就成了 `1 2 3 4`，比算出的长度 3 还长，在 `a` 里也挑不出来。

如果要输出方案，每次长度变大时可以新建一个节点，记下当前数和**当时**的前驱节点编号。旧节点不再改动，最后从最优节点往回找。这样最多要存 `O(nm)` 个节点。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
用于找最长公共上升子序列

时间复杂度O(n*m)
*/

#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

void solve()
{
    int n,m;
    cin >> n ;
    vector<int> a(n);
    for(int i = 0;i < n;i++) cin >> a[i];
    cin >> m;
    vector<int> b(m);
    for(int i = 0;i < m;i++) cin >> b[i];
    vector<int> dp(m),k(m,-1);   //dp[j]记录的是对于b数组以b[j]为结尾时
    for(int i = 0;i < n;i++)     //他的最大公共上升子区间长度
    {                            //k记录他的前驱元素，便于去回溯寻找整个序列
        int l = 0;//最大长度
        int num = -1;//前驱元素
        for(int j = 0;j < m;j++)
        {
            if(a[i] == b[j])  //关键限制，因为只能是相同的元素，所以只有相等
            {                 //的时候才对他加一
                if(dp[j] < l + 1)   //限制：只对于大于当前最佳长度的进行更新
                {
                    dp[j] = l + 1;
                    k[j] = num; //更新前置元素
                }
            }
            if(b[j] < a[i])  //对于比他小的b元素，如果dp[j]的长度比他大，那么就把最佳长度更新
            {                //并且更新前置
                if(dp[j] > l)
                {
                    l = dp[j];
                    num = j;
                }
            }
        }
    }
    int num = max_element(all(dp)) - dp.begin();
    int ans = dp[num];
    vector<int> pp;
    while(num != -1)
    {
        pp.emplace_back(b[num]);
        num = k[num];
    }
    reverse(all(pp));
    cout << ans << endl; if(ans == 0) return;
    for(auto gg : pp)
    {
        cout << gg << " ";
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
        //cout << endl;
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

