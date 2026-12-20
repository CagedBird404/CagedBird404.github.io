---
title: "马拉车"
published: 2026-11-16
category: ACM竞赛模板
tags: ["字符串"]
description: "为了解决字符串最大回文问题，最重要的是回文半径数组\r 时间复杂度On\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

找最长回文子串时，`aba` 的中心在字符上，`abba` 的中心在两个字符之间。插入分隔符后，`abba` 变成 `#a#b#b#a#`，两种情况就可以一起做了。`a[i]` 是从中心向一边扩出的格数，不算中心本身。

在 `get` 里，`c` 是目前能伸到最右边的回文中心，`r = c + a[c]` 是已经匹配到的最右下标。`i < r` 时先看镜像位置 `2*c-i`，已知能用的半径为 `min(a[2*c-i], r-i)`。再往外的字符还得自己比。

## 使用说明

读一个串，输出最长回文子串。`solve` 里又用了变量 `r`，这次它是选中中心的半径 `a[c]`，也正好是原串里的长度。起点为 `(c-r)/2`，所以取 `s.substr((c-r)/2, r)`。拿 `abba` 验算，`c=4`、`r=4`，从 0 开始取 4 位。

只在半径严格变大时换答案，并列就取最靠左的一个。复用镜像以后，成功向外扩展会推进最右边界，每个中心至多再比失败一次，总时间和空间都是 `O(n)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
为了解决字符串最大回文问题，最重要的是回文半径数组
时间复杂度On

把原字符串扩展加上#，方便找奇长度和偶数长度的回文

回文半径和真实长度对比是a[i]
真实回文串结尾位置 = 扩展串的结尾下标 / 2

r 代表以当前为中心向右扩展，第一个到达不了的位置
c 此时取得最右边界的中心位置，而且是最早的位置

对向下的每个中心
首先分两种情况：
    一、在r之外
    对于这种直接遍历找，暴力
    二、在r之内
    这种又分三种情况
    （1）关于c对称点的半径依旧在r内
        这样直接就相等就可以
    （2）对称点半径在大回文区域以外
        a[i] = r - i
    （3）对称点半径正好撞线大回文边界
        继续在r的基础上走，暴力继续找，往外扩
*/
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

vector<int> a;

void get(string s)
{
    string t = "#";
    for(char k : s)
    {
        t += k;
        t += '#';
    }
    int n = t.size();
    a.assign(n+1,0);
    int r = 0;
    int c = 0;
    for(int i = 0;i < n;i++)
    {
        if(i < r)
        {
            a[i] = min(a[2 * c - i],r - i);
        }
        while(i - a[i] - 1 >= 0 && i + a[i] +1 < n && t[i-a[i]-1] == t[i+a[i]+1])
        a[i]++;
        if(i + a[i] > r)
        {
            c = i;
            r = i + a[i];
        }
    }
}

void solve()
{
    string s,ans;
    cin >> s;
    get(s);
    int c = 0;
    for(int i = 0;i < a.size();i++)
    {
        if(a[i] > a[c])
        {
            c = i;
        }
    }
    int r = a[c];
    ans = s.substr((c - r)/2,r);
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
        //cout << endl;
    }
}
```

## 相关知识点

[KMP](/posts/acm-keywords/#kmp) · [Trie](/posts/acm-keywords/#trie) · [字符串哈希](/posts/acm-keywords/#hash) · [后缀自动机](/posts/acm-keywords/#sam)

- [KMp算法字符串](/posts/acm-e8086e7e153a/)
- [AC自动机](/posts/acm-774260652a67/)
- [哈希前缀字符串双](/posts/acm-c3a6c2d6240d/)
- [后缀自动机](/posts/acm-17cf51dc4e49/)
- [最小表示法](/posts/acm-0bd63d098ff8/)

