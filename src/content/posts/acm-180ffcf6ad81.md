---
title: "STL stack"
published: 2026-11-16
category: ACM竞赛模板
tags: ["STL与常用容器"]
description: "栈遵循后进先出，用 top 查看栈顶。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

检查括号时，碰到一个右括号，就要找最近那个还没配对的左括号。把左括号依次压进 `stack`，最后放进去的正好在栈顶。

## 使用前提与[复杂度](/posts/acm-keywords/#complexity)

先压 `1.0`，再压 `1.4`，依次弹出时就会先看到 `1.4`，再看到 `1`。这里 `cout` 用默认格式输出，整数部分后面的 `.0` 省掉了。

`top()` 只看栈顶，`pop()` 只删除，想把值留下来得在弹出前先拷贝。空栈不能做这两个操作，所以循环先判断 `!values.empty()`。

默认用 `deque` 存元素，压栈、看栈顶和弹栈的[复杂度](/posts/acm-keywords/#complexity)都是 `O(1)`。把栈里的 `n` 个数全输出一遍要 `O(n)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

int main() {
    stack<double> values;
    values.push(1.0); values.push(1.4);
    while (!values.empty()) {
        cout << values.top() << '\n'; values.pop();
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

