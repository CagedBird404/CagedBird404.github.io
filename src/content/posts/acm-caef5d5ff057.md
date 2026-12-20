---
title: "STL map"
published: 2026-11-16
category: ACM竞赛模板
tags: ["STL与常用容器"]
description: "有序键值映射，也可用来统计词频。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

统计单词出现了几次，还得按单词的字典序输出，就把单词当键，次数当值。第一次执行 `++frequency["app"]` 时，`map` 会先把这个键对应的 `int` 初始化为 `0`，再加到 `1`。

## 使用前提与[复杂度](/posts/acm-keywords/#complexity)

两个 `app`、一个 `vcr`，所以先输出查到的次数 `2`，再依次输出 `app 2` 和 `vcr 1`。遍历顺序看键，次数多的未必排在前面。

只查不改时，写 `frequency["abc"]` 会多出一条 `abc 0`。C++17 可以用 `find`，找到后直接读 `it->second`。`at` 遇到缺失的键会抛异常。只判断是否存在，C++20 还能用 `contains`。

查找、插入和按键删除的[复杂度](/posts/acm-keywords/#complexity)按比较次数算都是 `O(log n)`，`n` 是不同单词数。比较字符串时还得算上逐字符比较的时间。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

int main() {
    map<string, int> frequency;
    vector<string> words{"app", "app", "vcr"};
    for (const string& word : words) ++frequency[word];
    if (frequency.find("app") != frequency.end()) cout << frequency.at("app") << '\n';
    for (const auto& [word, count] : frequency) cout << word << ' ' << count << '\n';
}
```

## 相关知识点

[迭代器](/posts/acm-keywords/#iterator) · [优先队列](/posts/acm-keywords/#heap) · [复杂度](/posts/acm-keywords/#complexity)

- [STL priority（排序优化）](/posts/acm-a4adadab1a7a/)
- [Dijkstra](/posts/acm-38c0561d770b/)
- [STL 迭代器](/posts/acm-89b5bc55087e/)
- [STL vector](/posts/acm-e019318b825d/)
- [板子简洁版](/posts/acm-32e5ca0175a7/)

