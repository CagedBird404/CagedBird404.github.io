---
title: "数学符号"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法"]
description: "数学符号的学习实现与使用笔记。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

取整方向一忘，拿负数试一下就清楚了。`ceil(-2.5)` 往大了取，得到 `-2`。`floor(-2.5)` 往小了取，得到 `-3`。`round` 取最近的整数，刚好卡在一半时往远离零的方向取，所以 `round(-2.5)` 也是 `-3`。

## 使用说明

`sqrt` 求平方根，在实数范围里参数要非负。`abs` 有整数和浮点数的重载，`fabs` 返回浮点结果。求整数幂还得留意精度，`pow(整数, 整数)` 用的是浮点计算。

这页只记函数名。下面写的是 `mainn`，变量也没赋初值，单独拿去运行还缺入口和实际数据。函数的返回值要自己接住或者输出。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include<bits/stdc++.h>
using namespace std;
int mainn(){
    int x,a,b;
    //根号
    sqrt(x);
    //绝对值
    abs(x);
    fabs(x);//输出浮点数
    //向上取整
    ceil(x);
    //向下取整
    floor(x);
    //四舍五入
    round(x);
    //幂函数
    pow(a,b);
}
```

## 相关知识点

[复杂度](/posts/acm-keywords/#complexity)

- [板子简洁版](/posts/acm-32e5ca0175a7/)
- [01背包问题](/posts/acm-b56927a13e82/)

