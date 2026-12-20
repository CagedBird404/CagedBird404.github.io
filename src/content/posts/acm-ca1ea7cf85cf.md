---
title: "STL pair"
published: 2026-11-16
category: ACM竞赛模板
tags: ["STL与常用容器"]
description: "把两个值组合在一起，支持字典序比较。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

一个点有横纵坐标，一条记录有键和值，都可以先拿 `pair` 装起来。`point{1, 2}` 里，`first` 是 `1`，`second` 是 `2`。两个整数对默认先比第一项，第一项相等再比第二项。

## 使用前提与[复杂度](/posts/acm-keywords/#complexity)

想让 `map` 里的记录按值从小到大输出，可以把它们复制到 `vector` 里再排。这里 `tie(a.second, a.first)` 把值放在前面比较，值一样再看键。

比如 `(1,9)` 和 `(2,3)`，按键排时 `1` 在前，按值排时 `3` 更小，所以打印完坐标 `1 2` 后，依次输出 `2 3`、`1 9`。原来的 `map` 顺序没变。

对这里的整数对，读成员的[复杂度](/posts/acm-keywords/#complexity)是 `O(1)`。复制 `n` 条记录占 `O(n)` 额外空间，排序用时 `O(n log n)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

int main() {
    pair<int, int> point{1, 2};
    cout << point.first << ' ' << point.second << '\n';
    map<int, int> mapping{{1, 9}, {2, 3}};
    vector<pair<int, int>> values(mapping.begin(), mapping.end());
    sort(values.begin(), values.end(), [](const auto& a, const auto& b) {
        return tie(a.second, a.first) < tie(b.second, b.first);
    });
    for (auto [key, value] : values) cout << key << ' ' << value << '\n';
}
```

## 相关知识点

[迭代器](/posts/acm-keywords/#iterator) · [优先队列](/posts/acm-keywords/#heap) · [复杂度](/posts/acm-keywords/#complexity)

- [STL priority（排序优化）](/posts/acm-a4adadab1a7a/)
- [Dijkstra](/posts/acm-38c0561d770b/)
- [STL 迭代器](/posts/acm-89b5bc55087e/)
- [STL vector](/posts/acm-e019318b825d/)
- [板子简洁版](/posts/acm-32e5ca0175a7/)

