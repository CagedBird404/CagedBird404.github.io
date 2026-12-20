---
title: "最大连续子区间去掉最大值"
published: 2026-11-16
category: ACM竞赛模板
tags: ["动态规划"]
description: "对于一堆数，找到他的连续子区间的 和 减去 最大值 所得到的 最大值\r 因为对于最大值减去的情况有太多\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

选一个非空连续区间，求“区间和减去区间最大值”的最大值。比如 `[3,-1,3]`，选整个区间得到 `3 - 1 + 3 - 3 = 2`。最大的 3 有两个，只减一次。

最大值跟着区间变，不好维护。好在每个数都在 `[-30,30]` 里，干脆把要减的数 `k` 枚举出来。遇到大于 `k` 的数就断开，剩下每一段里都能按最大子段和的做法扫一遍。

## 使用说明

`sum` 是以当前位置结尾的最大非空子段和。前面累加起来是负数，就从当前数重新开始，即 `sum = max(0, sum) + a[i]`。这一段里出现过 `k`，就用 `sum - k` 更新答案。

有个细节，`sum` 重新开始时，`ok` 没有跟着清零。这样选出来的后缀里可能已经没有 `k` 了，会算错吗？

- 后缀里的数都不超过 `k`。即使它的最大值更小，多减一点也只会低估这个后缀的得分。
- 反过来，枚举到最优区间的最大值时，从这个区间的左端到右端都不会断开。扫到右端一定有 `ok = 1`，这时的 `sum` 至少有最优区间的和那么大，所以也不会漏掉最优解。

只选一个数就能得到 0。输入 `n ≥ 1`，枚举 61 个值，时间 `O(61n)`，存数组用 `O(n)` 空间。若元素范围变了，枚举范围也要跟着改。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
对于一堆数，找到他的连续子区间的 和 减去 最大值 所得到的 最大值
因为对于最大值减去的情况有太多
那么就可以将最大值定死
*/

#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

void solve()
{
    int n;
    cin >> n;
    vector<int> a(n);
    for(int i = 0;i < n;i++) cin >> a[i];
    int ans = LLONG_MIN;
    for(int k = -30;k <= 30;k++)
    {
        int ok = 0;
        int sum = 0;
        for(int i = 0;i < n;i++)
        {
            if(a[i] > k)
            {
                if(ok) ans = max(ans,sum - k);
                sum = 0;
                ok = 0;
            }
            else{
                if(sum < 0) sum = 0;sum += a[i];
                if(a[i] == k) ok = 1;
                if(ok) ans = max(ans,sum - k);
            }
        }
    }
    cout << max(ans,0ll);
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

