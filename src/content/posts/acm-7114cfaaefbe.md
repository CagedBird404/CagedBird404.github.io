---
title: "bfs 剪枝（待补）"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法·搜索与分治"]
description: "我们有n种不同贴纸，每个贴纸上面有一个小写英文字母单词\r 你想要拼写出给定的字符串 target ，方法是从收集的贴纸中切割单个字母，并排列他们\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

有 `n` 种贴纸，每种上面有一个小写英文单词，同一种贴纸能拿任意多张。可以把字母剪下来重新排列，问最少拿几张能拼出 `target`。拼不出来就返回 `-1`。

比如只有 `ab` 这一种，拼 `baa` 得拿两张。虽然字母可以换位置，一张贴纸上的那个 `a` 也只能用一次。

## 使用说明

这页只记到了题意，BFS 和剪枝还没写。下面的 `main` 读了测试组数，`solve()` 里是空的，还没有读贴纸、读目标串和输出答案的逻辑。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
我们有n种不同贴纸，每个贴纸上面有一个小写英文字母单词
你想要拼写出给定的字符串 target ，方法是从收集的贴纸中切割单个字母，并排列他们
如果你愿意，你可以多次使用每个贴纸，每个贴纸的数量是无限的
返回你要拼出 target 的最小数量，如果任务不能完成，则返回 -1
*/
#include <bits/stdc++.h> 
using namespace std;
#define int long long                 
#define endl '\n'                     
#define all(x) (x).begin(), (x).end() 

constexpr int MOD = 1e9 + 7;

void solve()
{
    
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

[DFS](/posts/acm-keywords/#dfs) · [BFS](/posts/acm-keywords/#bfs) · [二分查找](/posts/acm-keywords/#binary-search)

- [最长上升子序列](/posts/acm-30bcfb439008/)
- [ST表](/posts/acm-227c4f00c3c6/)
- [Tarjan](/posts/acm-18decad757c7/)
- [树型dp](/posts/acm-cde7944003fd/)
- [bfs 多源找最近最大值](/posts/acm-addc6cc81933/)

