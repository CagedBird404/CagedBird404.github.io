---
title: "1普通莫队概率类"
published: 2026-11-16
category: ACM竞赛模板
tags: ["数据结构·离线算法"]
description: "在l到r的范围内，选两个数字，相同的概率是多少，要化简到最小"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

在 `[l,r]` 里等概率选两个不同的位置，两个数相同的概率是多少？

比如 `[1,2,1,1]`，四个位置能选出六对，三个 1 里面能凑三对，答案就是 `3/6 = 1/2`。分母只看区间长度。分子要把每种数能凑的对数加起来，出现 `c` 次就贡献 `c(c-1)/2`。

## 使用说明

莫队每移一步，只用改一种数的贡献。代码先从 `now` 里减掉旧贡献，改次数，再加上新贡献。也可以直接想，原来有 `c` 个，添一个就多 `c` 对，删一个就少 `c-1` 对。

先读组数。每组给 `n m`、数组和 `m` 个闭区间，位置从 1 开始。`mp` 只有 `n+1` 格，数值要在 `0..n` 里，超出就先离散化。移动窗口时最好先扩后缩，避免空窗口先删数。

按输入顺序输出，用 `gcd` 把分数约到最简。区间只有一个位置时没法抽两个，代码和分子为 0 的情况一起处理，约定输出 `0/1`，不会拿 0 当除数。对数可能到 `n(n-1)/2`，乘法就要用足够宽的整数。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
在l到r的范围内，选两个数字，相同的概率是多少，要化简到最小
*/
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

struct node{
    int l,r,id;
};

void solve()
{
    int n,m;
    cin >> n >> m;
    vector<int> a(n+1);
    for(int i = 1;i <= n;i++) cin >> a[i];

    int len = sqrt(n);
    int num = (n + len - 1) / len;

    vector<int> b(n+1);
    for(int i = 1;i <= n;i++)
        b[i] = (i - 1) / len + 1;

    vector<int> bl(num + 1),br(num + 1);
    for(int i = 1;i <= num;i++)
    {
        bl[i] = (i - 1) * len + 1;
        br[i] = min(n, i * len);
    }

    vector<node> k(m);
    for(int i = 0;i < m;i++)
    {
        cin >> k[i].l >> k[i].r;
        k[i].id = i;
    }

    sort(all(k),[&](node a,node c){
        if(b[a.l] != b[c.l]) return b[a.l] < b[c.l];
        return a.r < c.r;
    });

    vector<pair<int,int>> ans(m);

    vector<int> mp(n + 1, 0); 
    int l = 1, r = 0;         
    int now = 0;

    for(int i = 0; i < m; i++)
    {
        while(l < k[i].l)
        {
            now -= mp[a[l]] * (mp[a[l]] - 1) / 2;
            mp[a[l]]--;
            now += mp[a[l]] * (mp[a[l]] - 1) / 2;
            l++;
        }

        while(l > k[i].l)
        {
            l--;
            now -= mp[a[l]] * (mp[a[l]] - 1) / 2;
            mp[a[l]]++;
            now += mp[a[l]] * (mp[a[l]] - 1) / 2;
        }

        while(r < k[i].r)
        {
            r++;
            now -= mp[a[r]] * (mp[a[r]] - 1) / 2;
            mp[a[r]]++;
            now += mp[a[r]] * (mp[a[r]] - 1) / 2;
        }

        while(r > k[i].r)
        {
            now -= mp[a[r]] * (mp[a[r]] - 1) / 2;
            mp[a[r]]--;
            now += mp[a[r]] * (mp[a[r]] - 1) / 2;
            r--;
        }

        int len = k[i].r - k[i].l + 1;
        int base = len * (len - 1) / 2;

        ans[k[i].id] = {now, base};
    }

    for(int i = 0;i < m; i++)
    {
        if(ans[i].first == 0)
        {
            cout << "0/1" << endl;
            continue;
        }
        int g = gcd(ans[i].first, ans[i].second);
        cout << ans[i].first / g << "/" << ans[i].second / g << endl;
    }
}

signed main()
{
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int TT = 1;
    cin >> TT;
    while (TT--)
        solve();
}
```

## 相关知识点

[莫队](/posts/acm-keywords/#mo) · [离散化](/posts/acm-keywords/#discretization)

- [1普通莫队](/posts/acm-ec9347e15883/)
- [3只增回滚莫队](/posts/acm-cd676791c6e8/)
- [离散化天际线](/posts/acm-eed522332a27/)

