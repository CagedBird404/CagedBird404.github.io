---
title: "分治 排序"
published: 2026-11-16
category: ACM竞赛模板
tags: ["基础算法·搜索与分治"]
description: "分治 排序的学习实现与使用笔记。"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

拿代码里的 `5 2 9 1 6 3` 来看。先从中间分开，左右分别排成 `2 5 9` 和 `1 3 6`。合并时只盯着两边还没取走的第一个数就行。

先比 2 和 1，取 1。再比 2 和 3，取 2。每次只移动取走了数的那一边。一直取到右边用完，左边剩下的 9 直接接上，得到 `1 2 3 5 6 9`。

## 使用说明

递归用闭区间，分成 `[left, mid]` 和 `[mid + 1, right]`。合并时若两边相等，`<=` 会先取左边的数，原本在前面的就还在前面，所以归并排序是稳定的。

每层一共合并 `n` 个元素，时间 `O(n log n)`，临时数组占用的峰值是 `O(n)`。样例数组非空。换成空数组时别直接拿无符号的 `size()` 减 1，可以先判断 `empty()`。

<!-- ACM_VALIDATION -->

## 代码

```cpp
#include <iostream>
#include <vector>
using namespace std;

// 合并两个有序子数组
void merge(vector<int>& arr, int left, int mid, int right) {
    int n1 = mid - left + 1;   // 左半部分长度
    int n2 = right - mid;      // 右半部分长度

    // 临时数组
    vector<int> L(n1), R(n2);
    for (int i = 0; i < n1; i++) L[i] = arr[left + i];
    for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];

    // 合并两个临时数组到原数组
    int i = 0, j = 0, k = left;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) {
            arr[k++] = L[i++];
        } else {
            arr[k++] = R[j++];
        }
    }

    // 处理剩余的元素
    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];
}

// 递归归并排序
void mergeSort(vector<int>& arr, int left, int right) {
    if (left >= right) return;  // 递归结束条件

    int mid = left + (right - left) / 2;
    mergeSort(arr, left, mid);       // 排序左半部分
    mergeSort(arr, mid + 1, right);  // 排序右半部分
    merge(arr, left, mid, right);    // 合并左右两部分
}

int main() {
    vector<int> arr = {5, 2, 9, 1, 6, 3};

    cout << "排序前：";
    for (int x : arr) cout << x << " ";
    cout << endl;

    mergeSort(arr, 0, arr.size() - 1);

    cout << "排序后：";
    for (int x : arr) cout << x << " ";
    cout << endl;

    return 0;
}
```

## 相关知识点

[DFS](/posts/acm-keywords/#dfs) · [BFS](/posts/acm-keywords/#bfs) · [二分查找](/posts/acm-keywords/#binary-search)

- [最长上升子序列](/posts/acm-30bcfb439008/)
- [ST表](/posts/acm-227c4f00c3c6/)
- [Tarjan](/posts/acm-18decad757c7/)
- [树型dp](/posts/acm-cde7944003fd/)
- [bfs 多源找最近最大值](/posts/acm-addc6cc81933/)

