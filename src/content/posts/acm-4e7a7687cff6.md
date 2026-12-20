---
title: "STL search"
published: 2026-11-16
category: ACM竞赛模板
tags: ["STL与常用容器"]
description: "对于search可以在一个大容器中返回小容器出现的位置\r 和find类似但是这个是对于两个容器\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

找一个 `3` 可以用 `find`。要找紧挨着的 `3, 4`，就把这两个数当成一段交给 `search`。比如 `3, 5, 4` 虽然也有这两个数，中间隔了个 `5`，就匹配不上。

## 使用说明

例子里 `3, 4` 在下标 `2` 和 `5` 各出现一次。`search` 返回第一次匹配的起点。这里用的是 `vector`，拿结果减去 `v.begin()`，输出的下标就是 `2`。

没找到会返回 `v.end()`，不能解引用。还有个特例，待找的序列为空时，开头就算匹配成功，返回 `v.begin()`。如果两边都空了，`begin()` 和 `end()` 相等，代码里的判断就分不出这种情况了。

长序列有 `n` 个元素，待找的这段有 `m` 个。按每个起点都可能要比完一整段来算，这个重载最坏的时间[复杂度](/posts/acm-keywords/#complexity)是 `O(nm)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
对于search可以在一个大容器中返回小容器出现的位置
和find类似但是这个是对于两个容器
复杂度为暴力
*/
#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<int> v = {1, 2, 3, 4, 5, 3, 4};
    std::vector<int> sub = {3, 4};

    auto it = std::search(v.begin(), v.end(), sub.begin(), sub.end());

    if (it != v.end()) {
        std::cout << "Found at position: " << it - v.begin() << std::endl;
    } else {
        std::cout << "Not found" << std::endl;
    }
}
```

## 相关知识点

[迭代器](/posts/acm-keywords/#iterator) · [优先队列](/posts/acm-keywords/#heap) · [复杂度](/posts/acm-keywords/#complexity)

- [STL priority（排序优化）](/posts/acm-a4adadab1a7a/)
- [Dijkstra](/posts/acm-38c0561d770b/)
- [STL 迭代器](/posts/acm-89b5bc55087e/)
- [STL vector](/posts/acm-e019318b825d/)
- [板子简洁版](/posts/acm-32e5ca0175a7/)

