---
title: "二维前缀和"
published: 2026-11-16
category: ACM竞赛模板
tags: [学习笔记, C++]
description: "保留原意整理的学习笔记。"
draft: false
---

[返回分类目录](/posts/acm-index/) · [相关知识点](/posts/acm-keywords/)


## 二维前缀和

要求下面这个矩阵右下角四个数的和，直接加一下就行，$-3+4+6-2=5$。如果有十万次询问，每次都把矩形扫一遍就有点慢了。

```text
原数组 arr          前缀和 sum
 3   1  -2          3   4   2
 5  -3   4          8   6   8
 3   6  -2         11  15  15
```

我把从 $(1,1)$ 到 $(i,j)$ 这一整块的和记成 `sum[i][j]`。算它的时候就记一句，**左 + 上 − 左上 + 自己**。

拿 `sum[2][2]` 来说，左边是 $8$，上面是 $4$，这两个数里都算了一次左上角的 $3$。所以要减掉一个 $3$，再加上自己这一格的 $-3$，刚好是 $6$。

查询的时候倒过来想。设左上角是 $(a,b)$，右下角是 $(c,d)$。先取 `sum[c][d]`，减掉上面 $a-1$ 行，再减掉左边 $b-1$ 列。左上角被减了两次，得加回来一次。

还是刚才那四个数，左上角 $(2,2)$，右下角 $(3,3)$。

$$
\begin{aligned}
&\mathrm{sum}[3][3]-\mathrm{sum}[1][3]-\mathrm{sum}[3][1]+\mathrm{sum}[1][1]\\
&=15-2-11+3=5.
\end{aligned}
$$

行、列都从 $1$ 开始，第 $0$ 行和第 $0$ 列全是 $0$。这样哪怕只查 $(1,1)$ 这一个点，公式也不用改。

```cpp
#include <vector>
using Grid = std::vector<std::vector<long long>>;

// arr 至少有 n+1 行、m+1 列，第 0 行和第 0 列不用
Grid prefix(const Grid& arr, int n, int m) {
    Grid sum(n + 1, std::vector<long long>(m + 1));
    for (int i = 1; i <= n; ++i)
        for (int j = 1; j <= m; ++j)
            sum[i][j] = sum[i][j - 1] + sum[i - 1][j]
                      - sum[i - 1][j - 1] + arr[i][j];
    return sum;
}

// 左上角 (a,b)，右下角 (c,d)，两端都算
long long query(const Grid& sum, int a, int b, int c, int d) {
    return sum[c][d] - sum[a - 1][d] - sum[c][b - 1] + sum[a - 1][b - 1];
}
```

$n\times m$ 的矩阵，预处理[前缀和](/posts/acm-keywords/#prefix)要 $O(nm)$ 时间和空间。以后每次只看四个位置，$O(1)$。

## 二维差分

换个问法，给刚才那四个数都加 $3$，最后再看整个数组变成了什么样。

先开一个全是 $0$ 的数组 `diff`。在 $(2,2)$ 写个 $+3$，做一次二维前缀和，会有哪些位置加上 $3$？往下、往右，只要行号和列号都不小于 $2$，就都能算到它。

这次刚好碰到边界。如果只想加到第 $c$ 行、第 $d$ 列呢？

- 从 $(a,b)$ 开始加 $v$。
- 从 $(a,d+1)$ 和 $(c+1,b)$ 开始各减 $v$，把右边和下边多加的抵消掉。
- 到了 $(c+1,d+1)$，又多减了一次。补回 $v$。

```cpp
// 接上面的 Grid 和 prefix。diff 开 (n+2) 行、(m+2) 列
void add(Grid& diff, int a, int b, int c, int d, long long v) {
    diff[a][b] += v;
    diff[a][d + 1] -= v;
    diff[c + 1][b] -= v;
    diff[c + 1][d + 1] += v;
}
```

样例里调用 `add(diff, 2, 2, 3, 3, 3);`，会用到第 $4$ 行、第 $4$ 列。这也就是为什么要多开一圈。

所有修改做完，再算一次 `auto delta = prefix(diff, n, m);`。这里做[差分](/posts/acm-keywords/#difference)时只记了改动，所以最后每格是 `arr[i][j] + delta[i][j]`。比如原来的 $-3$ 变成了 $0$，四个数的和变成 $5+4\times3=17$。

每次修改 $O(1)$，最后统一还原 $O(nm)$，空间 $O(nm)$。两段代码都假设 $1\le a\le c\le n$、$1\le b\le d\le m$，中间的加减也要能装进 `long long`。
