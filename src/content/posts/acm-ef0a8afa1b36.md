---
title: "2继承方式"
published: 2026-11-16
category: ACM竞赛模板
tags: ["C++基础补充"]
description: "三种方式：\r     公共继承\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

`class B : public A` 里的 `public` 管的是继承方式。要判断一个成员能不能用，先看它在 `A` 里是什么权限，再看 `B` 怎么继承。

## 使用说明

| `B` 继承 `A` 的方式 | `A` 的 `public` 成员在 `B` 中 | `A` 的 `protected` 成员在 `B` 中 |
| --- | --- | --- |
| `public` | `public` | `protected` |
| `protected` | `protected` | `protected` |
| `private` | `private` | `private` |

比如 `A` 有个公有函数 `f()`。三种继承方式下，`B` 的成员函数里都能调用它。换到类外，拿 `B b;` 直接写 `b.f();`，在没有另行声明的情况下，只有公有继承能通过。

`A` 的私有成员没有列进表里。只靠继承，`B` 不能直接访问它们，但可以通过 `A` 提供的可访问接口读写。

还有个容易漏的地方，省略继承方式时，`class B : A` 默认私有继承，`struct B : A` 默认公有继承。下面只记了规则，`main` 没有输出。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
三种方式：
    公共继承
    保护继承
    私有继承

对于父类的private的数据无论哪种方式都不能访问

对于共有继承，会将父类的数据和访问权限不变的继承下来，
保护继承会将父类的public变成protect
私有继承会将其变成private
*/


#include<bits/stdc++.h>
using namespace std;
int main(){
    
}
```

## 相关知识点

[迭代器](/posts/acm-keywords/#iterator) · [复杂度](/posts/acm-keywords/#complexity)

- [STL 迭代器](/posts/acm-89b5bc55087e/)
- [STL vector](/posts/acm-e019318b825d/)
- [板子简洁版](/posts/acm-32e5ca0175a7/)
- [01背包问题](/posts/acm-b56927a13e82/)

