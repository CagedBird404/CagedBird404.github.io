---
title: "STL list"
published: 2026-11-16
category: ACM竞赛模板
tags: ["STL与常用容器"]
description: "双向链表在已知迭代器处进行插入删除。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

`list` 适合拿着[迭代器](/posts/acm-keywords/#iterator)在某个位置反复插删。已经知道位置，改几条指针就够了。要先找第几个元素，就得沿着链表走过去。

## 使用前提与[复杂度](/posts/acm-keywords/#complexity)

两头补上 `0` 和 `4` 后，`it` 指向 `2`。在它前面插入 `99`，`it` 仍指向 `2`。所以接着 `erase(it)` 删的是 `2`，留下了 `99`。

删除会让原来的[迭代器](/posts/acm-keywords/#iterator)失效。用 `it = values.erase(it)` 接住下一个位置，正好指向 `3`。再用 `splice` 把 `extra` 整条接到 `3` 前面，`extra` 就空了。

`unique()` 只合并相邻的相等元素。要把相同的数都放到一起，先调链表自己的 `sort()`。这组数没有重复，最后输出 `0 1 3 4 6 7 99`。

按单次操作算[复杂度](/posts/acm-keywords/#complexity)，已知位置插删一个节点、整条链表拼接都是 `O(1)`，按位置查找和 `unique()` 最坏 `O(n)`，排序 `O(n log n)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

int main() {
    list<int> values{1, 2, 3};
    values.push_front(0); values.push_back(4);
    auto it = next(values.begin(), 2);
    values.insert(it, 99);
    it = values.erase(it);  // 接收下一个有效位置。
    list<int> extra{6, 7};
    values.splice(it, extra);
    values.sort(); values.unique();
    for (int x : values) cout << x << ' ';
    cout << '\n';
}
```

## 相关知识点

[迭代器](/posts/acm-keywords/#iterator) · [优先队列](/posts/acm-keywords/#heap) · [复杂度](/posts/acm-keywords/#complexity)

- [STL priority（排序优化）](/posts/acm-a4adadab1a7a/)
- [Dijkstra](/posts/acm-38c0561d770b/)
- [STL 迭代器](/posts/acm-89b5bc55087e/)
- [STL vector](/posts/acm-e019318b825d/)
- [板子简洁版](/posts/acm-32e5ca0175a7/)

