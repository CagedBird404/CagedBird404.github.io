---
title: "后缀自动机"
published: 2026-11-16
category: ACM竞赛模板
tags: ["字符串"]
description: "构造后缀自动机，统计字符串不同非空子串个数。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

求不同的非空子串个数。`aba` 的两个 `a` 只算一次，最后有 `a、b、ab、ba、aba`，共 5 个。

[后缀自动机](/posts/acm-keywords/#sam)把结束位置集合相同的子串归到一个状态。设状态 `v` 的最长串长为 `len[v]`，沿后缀链接走到 `p`。长度从 `len[p]+1` 到 `len[v]` 的这些后缀都归 `v`，每个长度恰好一个。把每个非根状态的 `len[v]-len[p]` 加起来就行。

加新字符时，如果已有转移 `p → q`，却有 `len[p]+1 < len[q]`，短串和长串的结束位置要分开了。复制 `q` 的转移和后缀链接，另建长度为 `len[p]+1` 的 `clone`，再把对应的转移改过去。

## 使用前提与复杂度

原来归档的是异或哈希的写法。这里的[后缀自动机](/posts/acm-keywords/#sam)按小写英文字母开了 26 个转移。新建一个 `SuffixAutomaton`，依次调用 `extend(ch)`，最后调一次 `distinctSubstrings()`。空串返回 0。

固定字符集下，建完长为 `n` 的串再统计一次，时间和空间都是 `O(n)`。每次追加都重算答案就可能变成平方级。答案最多有 `n(n+1)/2`，用 `long long` 存。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

struct SuffixAutomaton {
    struct State { array<int, 26> next{}; int link = -1, length = 0; };
    vector<State> states{State{}};
    int last = 0;
    void extend(char ch) {
        int c = ch - 'a';
        int current = (int)states.size(); states.push_back(State{});
        states[current].length = states[last].length + 1;
        int p = last;
        while (p != -1 && !states[p].next[c]) {
            states[p].next[c] = current; p = states[p].link;
        }
        if (p == -1) states[current].link = 0;
        else {
            int q = states[p].next[c];
            if (states[p].length + 1 == states[q].length) states[current].link = q;
            else {
                int clone = (int)states.size(); states.push_back(states[q]);
                states[clone].length = states[p].length + 1;
                while (p != -1 && states[p].next[c] == q) {
                    states[p].next[c] = clone; p = states[p].link;
                }
                states[q].link = states[current].link = clone;
            }
        }
        last = current;
    }
    i64 distinctSubstrings() const {
        i64 answer = 0;
        for (int i = 1; i < (int)states.size(); ++i)
            answer += states[i].length - states[states[i].link].length;
        return answer;
    }
};
```

## 相关知识点

[KMP](/posts/acm-keywords/#kmp) · [Trie](/posts/acm-keywords/#trie) · [字符串哈希](/posts/acm-keywords/#hash) · [后缀自动机](/posts/acm-keywords/#sam)

- [KMp算法字符串](/posts/acm-e8086e7e153a/)
- [AC自动机](/posts/acm-774260652a67/)
- [哈希前缀字符串双](/posts/acm-c3a6c2d6240d/)
- [最小表示法](/posts/acm-0bd63d098ff8/)

