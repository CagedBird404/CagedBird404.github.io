---
title: "高精度阉割"
published: 2026-11-16
category: ACM竞赛模板
tags: ["数学与数论"]
description: "高精度削弱版本，利用数组实现进位"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

这次只要算 `a × 2^n` 并四舍五入到整数，存十进制的每一位就够了。先删掉小数点，记下它后面有 `l` 位。把数字倒着存进 `nu`，每轮从低位往高位乘 2，满十就往后一格进位。

比如输入 `1 1.25`。去掉小数点得到 125，乘 2 变成 250。小数位还有两位，放回小数点就是 2.50，最后输出 3。

## 使用说明

只读一组，`n` 是非负整数，`a` 按带整数部分的非负十进制数读。倒着存以后，个位在 `nu[l]`，小数第一位在 `nu[l−1]`。当 `l > 0` 且这一位至少为 5 时，才从个位开始加 1，碰到连续的 9 还得继续进位。

数组只有 2050 格，要给乘法和最后一次进位都留位置。代码也没有去掉多余的前导零。设计算过程中最多有 `L` 位，时间为 `O((n+1)L)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
高精度削弱版本，利用数组实现进位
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
    string a;
    cin >> n >> a;
    int k = a.find(".");//整数
    int l = 0;
    if (k != -1) {
        l = a.size() - 1 - k;//小数
        a.erase(k, 1);
    }
    vector<int> nu(2050);
    reverse(all(a));
    int len = a.size();
    for(int i = 0;i < len;i++)
    {
        nu[i] = a[i] - '0';
    }
    for(int i = 0;i < n;i++)
    {
        int la = 0;
        for(int j = 0;j < len;j++)
        {
            nu[j] = nu[j] * 2 + la;
            la = nu[j] / 10;
            nu[j] %= 10;
        }
        if(la) nu[len++] = la;
    }
    if(l > 0 && nu[l - 1] >= 5)
    {
        int la = 1;
        for(int i = l;i < len;i++)
        {
            nu[i] = nu[i] + la;
            la = nu[i] / 10;
            nu[i] %= 10;
            if(!la) break;
        }
        if(la) nu[len++] = la;
    }
    for(int i = len - 1;i >= l;i--) cout << nu[i];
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

[素数](/posts/acm-keywords/#prime) · [GCD](/posts/acm-keywords/#gcd) · [逆元](/posts/acm-keywords/#inverse) · [欧拉函数](/posts/acm-keywords/#phi) · [快速幂](/posts/acm-keywords/#fast-power)

- [快速幂](/posts/acm-48c8db93529d/)
- [矩阵快速幂](/posts/acm-89a27b6cbc0e/)
- [01裴蜀定理](/posts/acm-6a724df7489d/)
- [02拓展欧几里得算法](/posts/acm-0df06f54651e/)
- [求逆](/posts/acm-efd4aac231ba/)

