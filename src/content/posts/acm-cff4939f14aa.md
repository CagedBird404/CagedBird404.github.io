---
title: "二进制小问题"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法"]
description: "从高位到低位读取整数二进制位。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

`binaryDigits(13, 6)` 返回 `001101`。先把 `13` 右移五位，用 `& 1ULL` 取出最低位，写下第一个 `0`。接着少移一位，一直取到第零位，顺序正好是从高到低。

## 使用前提与复杂度

这里取的是最低的 `bits` 位。位数给多了前面补零，给少了高位就不要了，比如 `binaryDigits(13, 3)` 得到 `101`。

按 64 位无符号整数使用，约定 `0 ≤ bits ≤ 64`。传 `0` 得空串，传 `64` 时最多右移 `63` 位。时间和返回字符串的空间都是 `O(bits)`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

string binaryDigits(unsigned long long x, int bits) {
    string result;
    for (int i = bits - 1; i >= 0; --i) result += char('0' + ((x >> i) & 1ULL));
    return result;
}
```

## 相关知识点

[二分查找](/posts/acm-keywords/#binary-search) · [状态压缩](/posts/acm-keywords/#bitmask) · [离散化](/posts/acm-keywords/#discretization)

- [最长上升子序列](/posts/acm-30bcfb439008/)
- [ST表](/posts/acm-227c4f00c3c6/)
- [状压dp](/posts/acm-48022e812913/)
- [二进制暴力组合数组的数](/posts/acm-decba90bda9a/)
- [离散化天际线](/posts/acm-eed522332a27/)

