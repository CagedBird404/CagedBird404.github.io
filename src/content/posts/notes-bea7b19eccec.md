---
title: "纪念我的第一个紫题"
published: 2026-11-16
category: ACM竞赛模板
tags: [学习笔记, C++]
description: "保留原意整理的学习笔记。"
draft: false
---

[返回分类目录](/posts/acm-index/) · [相关知识点](/posts/acm-keywords/)


# P5906 【模板】回滚莫队&不删除莫队

## 题目背景

这是我的第一个紫题。往区间里加一个数很好算，可要是把撑起答案的那一对拆了，怎么找下一对？

## 题目描述

给一个序列，每次询问 $[l,r]$ 里两个相同的数最远隔了多远。距离就看下标差，比如第 $2$ 个和第 $8$ 个数相同，距离是 $6$。

## 输入格式

第一行是序列长度 $n$，第二行有 $n$ 个数。第三行是询问数 $m$，接下来 $m$ 行，每行两个整数 $l,r$，满足 $1\le l\le r\le n$。

## 输出格式

按输入顺序，每行输出一个答案。区间里没有重复的数就输出 $0$。

## 输入输出样例 #1

### 输入 #1

```
8
1 6 2 2 3 3 1 6
5
1 4
2 5
2 8
5 6
1 7
```

### 输出 #1

```
1
1
6
1
6

```

## 说明/提示

$40\%$ 的数据满足 $1\le a_i\le400$，$1\le n,m\le60000$。

全部数据满足 $1\le n,m\le2\cdot10^5$，$1\le a_i\le2\cdot10^9$。

**加好加，删不好删**

样例里查 $[2,8]$，两个 $6$ 在位置 $2,8$，答案是 $6$。如果把位置 $2$ 删了，最远的那一对没了，剩下的两个 $2$、两个 $3$ 都只隔了 $1$。光记着原来的最大值，哪知道现在该变成几？

那就让右端点一直往右走。左边多出来的一小段，算完这次就撤掉。这就是回滚[莫队](/posts/acm-keywords/#mo)在这道题里的用法。

**哪一段能留到下次？**

按左端点所在的块分组，组内按右端点从小到大排。设左端点这块的右边界是 $R$。跨块的询问可以拆成两段。

```text
        l         R R+1                   r
        [ 临时扫一遍 ][    下次能接着用的部分    ]
```

右半段 $[R+1,r]$ 里，`first[x]` 和 `last[x]` 记 $x$ 第一次、最后一次出现的位置，`best` 只记这一段的答案。右端点往右走一步，只用更新新加的那个数。数值太大，先做[离散化](/posts/acm-keywords/#discretization)，相同的值用同一个编号。

左半段从 $R$ 倒着扫到 $l$。扫到一个 $x$，只想知道最右边的 $x$ 在哪儿。

- 右半段有 $x$，直接用 `last[x]`。
- 右半段没有，倒着扫第一次碰到的 $x$ 就是最右边那个，临时记在 `temp[x]` 里。

这样右边内部的数对已经算在 `best` 里，其余数对的左端一定在临时段，扫到它时就能算。答案用 `best` 的副本，临时段扫完把用过的 `temp` 清零就好。

拿样例试一下。块长取 $2$，第一块是 $[1,2]$。左端点落在这块里的四个询问，按右端点排完是下面这个顺序。

| 询问 | 右半段 | 只看右半段 | 临时往左扫 |
| --- | --- | --- | --- |
| $[1,4]$ | $[3,4]$ | 两个 $2$，距离 $1$ | 答案还是 $1$ |
| $[2,5]$ | $[3,5]$ | 两个 $2$，距离 $1$ | 加入位置 $2$，答案仍是 $1$ |
| $[1,7]$ | $[3,7]$ | 最大距离 $1$ | 位置 $1,7$ 都是 $1$，答案变成 $6$ |
| $[2,8]$ | $[3,8]$ | 最大距离仍是 $1$ | 位置 $2,8$ 都是 $6$，答案也是 $6$ |

$[1,7]$ 算出来的 $6$ 不能留着。下一问要是 $[2,7]$，位置 $1$ 就不在里面了，答案只有 $1$。

**同块就直接暴力。** 比如 $[5,6]$，两个 $3$ 的距离是 $1$。从 $6$ 扫到 $5$ 就结束了。只读写临时数组，不碰右半段的记录。下标从 $1$ 开始，刚好用 $0$ 表示没出现过。最后按询问的原编号输出，样例就得到 `1 1 6 1 6`。

```cpp
#include <algorithm>
#include <cmath>
#include <iostream>
#include <vector>
using namespace std;

struct Query { int l, r, id; };

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n;
    vector<int> a(n + 1);
    for (int i = 1; i <= n; ++i) cin >> a[i];
    vector<int> v(a.begin() + 1, a.end());
    sort(v.begin(), v.end());
    v.erase(unique(v.begin(), v.end()), v.end());
    for (int i = 1; i <= n; ++i)
        a[i] = int(lower_bound(v.begin(), v.end(), a[i]) - v.begin());

    int B = max(1, int(sqrt(n)));
    vector<vector<Query>> groups((n + B - 1) / B);
    cin >> m;
    vector<int> ans(m), temp(v.size());
    for (int i = 0; i < m; ++i) {
        int l, r;
        cin >> l >> r;
        groups[(l - 1) / B].push_back({l, r, i});
    }

    for (int k = 0; k < int(groups.size()); ++k) {
        auto& qs = groups[k];
        if (qs.empty()) continue;
        sort(qs.begin(), qs.end(), [](Query x, Query y) {
            return x.r < y.r;
        });
        int R = min(n, (k + 1) * B), right = R, best = 0;
        vector<int> first(v.size()), last(v.size());
        for (auto [l, r, id] : qs) {
            bool cross = r > R;
            while (right < r) {
                int x = a[++right];
                if (!first[x]) first[x] = right;
                last[x] = right;
                best = max(best, right - first[x]);
            }

            int hi = min(r, R);
            int cur = cross ? best : 0;
            for (int i = hi; i >= l; --i) {
                int x = a[i];
                if (!temp[x]) temp[x] = i;
                int far = (cross && last[x]) ? last[x] : temp[x];
                cur = max(cur, far - i);
            }
            ans[id] = cur;
            for (int i = l; i <= hi; ++i) temp[a[i]] = 0;
        }
    }
    for (int x : ans) cout << x << '\n';
}
```

回滚的时候别把整个数组复制一份。假设有 $U$ 个不同的数，每问复制一次就要 $O(U)$，最坏光复制就是 $O(mn)$。

现在每问临时扫描和清理最多各走 $B$ 步。每组初始化 $O(U)$，右端点最多走 $n$ 步，一共 $\lceil n/B\rceil$ 组。算上离散化和排序，总时间是 $O(n\log n+m\log m+n^2/B+mB)$。取 $B=\lfloor\sqrt n\rfloor$，移动和清理这部分是 $O((n+m)\sqrt n)$，总空间 $O(n+m)$。

![题目记录截图](/images/notes-first-purple.png)

> 这是我的第一个紫题，特此纪念 
> 时间2026年1月18日23:08:17
