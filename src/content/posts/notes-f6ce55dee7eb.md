---
title: "折半搜索"
published: 2026-11-16
category: ACM竞赛模板
tags: [学习笔记, C++]
description: "保留原意整理的学习笔记。"
draft: false
---

[返回分类目录](/posts/acm-index/) · [相关知识点](/posts/acm-keywords/)


# P4799 [CEOI 2015] 世界冰球锦标赛 (Day2)

## 题目描述

**译自 [CEOI2015](https://ceoi2015.fi.muni.cz/tasks.php) Day2 T1「[Ice Hockey World Championship](https://ceoi2015.fi.muni.cz/day2/eng/day2task1-eng.pdf)」**

Bobek 有 $M$ 块钱，想去看冰球。每场比赛可以看，也可以不看。总票价不超过 $M$，一共有多少种观赛方案？

有一场选得不一样就算两种。比如两场都是 $500$，只看第一场和只看第二场，花的钱一样，方案得算两次。

## 输入格式

第一行两个正整数 $N,M$，分别是比赛场数和预算。$1\le N\le40$，$1\le M\le10^{18}$。

第二行 $N$ 个正整数，依次是每场的票价，单价不超过 $10^{16}$。

## 输出格式

输出方案数。最多有 $2^{40}$ 种，答案也要开 `long long`。

## 输入输出样例 #1

### 输入 #1

```
5 1000
100 1500 500 500 1000
```

### 输出 #1

```
8
```

## 说明/提示

#### 样例解释

一场都不看，溜了溜了。这也算一种。

把两场 $500$ 的比赛记作甲和乙。只看一场有 $100$、甲、乙、$1000$ 四种。看两场有三种，分别是 $100$ 和甲、$100$ 和乙、甲和乙。再多就买不起了，答案 $1+4+3=8$。

原题共十组数据，每组 $10$ 分。

|数据组号|$1-2$|$3-4$|$5-7$|$8-10$|
|-|:-:|:-:|:-:|:-:|
|$N \leq$|$10$|$20$|$40$|$40$|
|$M \leq$|$10^6$|$10^{18}$|$10^6$|$10^{18}$|

**为什么要折半？**

每场都搜一遍选和不选，$2^{40}$ 太大了。按钱数开背包，$M$ 又能到 $10^{18}$。不过把 $40$ 场分成两半，一边最多只要搜 $2^{20}$ 个子集。

样例就从第二场后面切开。两边分别用 [DFS](/posts/acm-keywords/#dfs) 枚举，把没超预算的总价存下来。

```text
左边  100 1500       →  0 100
右边  500 500 1000   →  0 500 500 1000 1000
```

右边怎么还有两个 $1000$？一个是单看最后一场，一个是甲乙都看。两个 $500$ 也分别代表甲和乙。所以**总价不能去重**。

把左边排好序。右边花了 $y$，左边最多花 $M-y$。用[二分查找](/posts/acm-keywords/#binary-search)找第一个大于 $M-y$ 的位置，它前面有几个数，就能配出几种方案。正好花完钱也行，所以用 `upper_bound`。

| 右边花了多少 | 左边还能选哪些总价 | 贡献 |
| --- | --- | --- |
| 0 | 0、100 | 2 |
| 500（两次） | 0、100 | 4 |
| 1000（两次） | 0 | 2 |

每种方案按场次拆开，左边选哪些、右边选哪些就都定了。反过来把这两份拼上，也就确定了看哪几场。两边都存空集的 $0$，只选一边、两边都不选就全算进去了，最后别再加 $1$。

```cpp
#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;
using ll = long long;

int n;
ll m;
vector<ll> a;

// 还没决定的是 [i, end) 里的比赛
void dfs(int i, int end, ll sum, vector<ll>& out) {
    if (sum > m) return;  // 票价都是正数
    if (i == end) {
        out.push_back(sum);
        return;
    }
    dfs(i + 1, end, sum, out);
    dfs(i + 1, end, sum + a[i], out);
}

int main() {
    cin >> n >> m;
    a.resize(n);
    for (ll& x : a) cin >> x;

    vector<ll> left, right;
    dfs(0, n / 2, 0, left);
    dfs(n / 2, n, 0, right);
    sort(left.begin(), left.end());

    ll ans = 0;
    for (ll y : right)
        ans += upper_bound(left.begin(), left.end(), m - y) - left.begin();
    cout << ans << '\n';
}
```

只有一场时左半边是空的，第一次调用就会存入 $0$。就算一张票都买不起，答案也是 $1$。

记 $K=2^{\lceil N/2\rceil}$，两边各搜 $O(K)$，排序和逐个二分一共 $O(K\log K)$，空间 $O(K)$。
