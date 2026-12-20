---
title: "STL priority（排序优化）"
published: 2026-11-16
category: ACM竞赛模板
tags: ["STL与常用容器"]
description: "优先队列始终提供当前优先级最高的元素。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

要一边加数，一边取出当前最大的数，用[优先队列](/posts/acm-keywords/#heap)就不用每次重新排序。默认的 `priority_queue<int>` 是大顶堆，能直接看到堆顶，堆里其余位置不保证有序。

## 使用前提与[复杂度](/posts/acm-keywords/#complexity)

`1、3、6、2、8` 入堆后，`top()` 读到 `8`。它恰好也是最后放进去的。要是再放个 `4`，堆顶照样是 `8`。示例里打印 `8` 后弹出它，这时再看堆顶就是 `6`。

`pop()` 只删除，不返回数值。取堆顶、弹出堆顶之前都要判空。下面的 `pque2` 用 `greater<int>` 建了小顶堆，还没放入元素。

如果存的是 `pair<int,int>`，默认先比第一项，相等再比第二项。看堆顶的[复杂度](/posts/acm-keywords/#complexity)是 `O(1)`，入堆和出堆调整堆序需要 `O(log n)` 次比较。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include<bits/stdc++.h>
using namespace std;
int main(){
    priority_queue<int> pque;//默认大顶堆：只能保证堆顶最大，并非所有位置有序
    pque.push(1);
    pque.push(3);
    pque.push(6);
    pque.push(2);
    pque.emplace(8);
    //如果里面是两个，优先排第一个
    cout<<pque.top()<<endl;//输出最大值（最后的）
    pque.pop();//删去最大元素
    priority_queue<int,vector<int>,greater<int>> pque2;//变为小顶堆，所有都与普通的相反，堆顶为最小值
    //其中元素不可修改，只可以操作堆顶
    //储存int类型元素，底层用vector作为容器
}
```

## 相关知识点

[迭代器](/posts/acm-keywords/#iterator) · [优先队列](/posts/acm-keywords/#heap) · [复杂度](/posts/acm-keywords/#complexity)

- [Dijkstra](/posts/acm-38c0561d770b/)
- [STL 迭代器](/posts/acm-89b5bc55087e/)
- [STL vector](/posts/acm-e019318b825d/)
- [板子简洁版](/posts/acm-32e5ca0175a7/)
- [01背包问题](/posts/acm-b56927a13e82/)

