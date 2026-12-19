---
title: "国王游戏"
published: 2026-11-16
category: ACM竞赛模板
tags: [学习笔记, C++]
description: "保留原意整理的学习笔记。"
draft: false
---

[返回分类目录](/posts/acm-index/) · [相关知识点](/posts/acm-keywords/)


# P1080 [NOIP 2012 提高组] 国王游戏

## 题目描述

国王站在最前面，后面 $n$ 个大臣随便排。每个人左手写了一个数 $a$，右手写了一个数 $b$。

轮到一个大臣，先把他前面所有人的左手数乘起来，记作 $P$。他能拿 $\lfloor P/b\rfloor$ 个金币。**算上国王，别把自己乘进去。**

每种排法都有一个拿钱最多的人。怎么排，才能让这个人拿到的钱尽量少？

## 输入格式

第一行是大臣人数 $n$。第二行是国王的 $a,b$。接下来 $n$ 行，每行是一个大臣的 $a,b$。

## 输出格式

输出所有排法中，最大奖赏的最小值。

## 输入输出样例 #1

### 输入 #1

```
3 
1 1 
2 3 
7 4 
4 6
```

### 输出 #1

```
2
```

## 说明/提示

NOIP 2012 提高组 第一天 第二题。

**【输入输出样例说明】**

把大臣按输入顺序编号。比如排成 $2,3,1$，最后的 $1$ 号能拿 $\lfloor 1\times7\times4/3\rfloor=9$ 个金币。让 $1$ 号紧跟在国王后面，排成 $1,2,3$，最多就只拿 $2$ 个金币。

| 排法 | 1,2,3 | 1,3,2 | 2,1,3 | 2,3,1 | 3,1,2 | 3,2,1 |
| --- | --- | --- | --- | --- | --- | --- |
| 最大奖赏 | 2 | 2 | 2 | 9 | 2 | 9 |

**【数据范围】**

$20\%$ 的数据里 $n\le10$，$40\%$ 的数据里 $n\le20$，这两档都有 $0<a,b<8$。有 $60\%$ 的数据满足 $n\le100$，另有一条保证是 $60\%$ 的数据答案不超过 $10^9$。

全部数据满足 $1\le n\le1000$，$0<a,b<10000$。

**为什么按左右手的乘积从小到大排？**

只换相邻的两个大臣 $i,j$，记他俩前面的左手数之积为 $P$。排在他俩前面的人不受影响，后面的人用到的乘积里，$Pa_i a_j$ 换成了 $Pa_j a_i$，也没变。所以只用比这两个人。

先不取整，把两种排法能拿到的最大值写出来。

$$
\begin{aligned}
i,j\quad & X=\max\left(\frac{P}{b_i},\frac{Pa_i}{b_j}\right),\\
j,i\quad & Y=\max\left(\frac{P}{b_j},\frac{Pa_j}{b_i}\right).
\end{aligned}
$$

盯着 $Y$ 的第二项看。因为 $a_j\ge1$，$X$ 的第一项已经不超过它了。再让第二项也不超过它就行。

$$
\frac{Pa_i}{b_j}\le\frac{Pa_j}{b_i}
\quad\Longleftrightarrow\quad a_ib_i\le a_jb_j.
$$

这就有了 $X\le Y$。先取最大值再向下取整，和各自取整再取最大值一样，所以算到金币上也成立。

从任意排法出发，碰到相邻的乘积逆序就交换，整队的最大奖赏不会变大。一直换到有序，就是最优解。乘积相等时反过来也成立，谁在前面都行。

样例的乘积是 $6,28,24$，排完是 $1,3,2$。依次拿到 $\lfloor1/3\rfloor=0$、$\lfloor2/6\rfloor=0$、$\lfloor8/4\rfloor=2$，答案就是 $2$。

**代码**

排序时只乘两个数，算奖赏时前缀积却要一路乘下去。这里直接用十进制字符串存大数。乘法从右往左进位，除法从左往右带余数。商的前导零去掉以后，先比长度，再比字典序就行。

```cpp
#include <algorithm>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Minister { int a, b; };

string mul(string s, int a) {
    int carry = 0;
    for (int i = int(s.size()) - 1; i >= 0; --i) {
        int t = (s[i] - '0') * a + carry;
        s[i] = char('0' + t % 10);
        carry = t / 10;
    }
    return carry ? to_string(carry) + s : s;
}

string divide(const string& s, int b) {
    string q;
    int rem = 0;
    for (char c : s) {
        int t = rem * 10 + (c - '0');
        if (t / b || !q.empty()) q += char('0' + t / b);
        rem = t % b;
    }
    return q.empty() ? "0" : q;
}

int main() {
    int n, a0, b0;
    cin >> n >> a0 >> b0;
    vector<Minister> v(n);
    for (auto& x : v) cin >> x.a >> x.b;
    sort(v.begin(), v.end(), [](Minister x, Minister y) {
        return 1LL * x.a * x.b < 1LL * y.a * y.b;
    });

    string p = to_string(a0), ans = "0";
    for (auto [a, b] : v) {
        string q = divide(p, b);
        if (q.size() > ans.size() || (q.size() == ans.size() && q > ans))
            ans = q;
        p = mul(p, a);
    }
    cout << ans << '\n';
}
```

国王的右手数读进来就没用了。乘法的进位小于 $a$，除法的余数小于 $b$，所以每一步的 `t` 都不到十万，用 `int` 就够。

算[复杂度](/posts/acm-keywords/#complexity)时还得看位数。记最长的前缀积有 $D$ 位，每次乘、除和比较最多扫 $O(D)$ 位。总时间 $O(n\log n+nD)$，空间 $O(n+D)$。
