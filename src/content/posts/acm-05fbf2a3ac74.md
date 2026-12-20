---
title: "4继承中同名的成员处理方式"
published: 2026-11-16
category: ACM竞赛模板
tags: ["C++基础补充"]
description: "对于子类和父类同名的成员\r     子类成员直接访问就可以\r"
pinned: false
---

[返回 ACM竞赛模板目录](/posts/acm-index/) · [知识点速查](/posts/acm-keywords/)

## 用途与思路

`son` 和 `base` 各有一个 `a`，两个值都在。写 `s.a` 先找到派生类的，输出 `200`。想看基类里那个，写 `s.base::a`，输出 `100`。

函数也能这样指定。`s.te()` 输出 `2`，`s.base::te()` 输出 `1`。

## 使用说明

再试着写一句 `s.te(5);`。基类明明有个 `te(int)`，为什么还是编译不过？

查找名字时，先在 `son` 里找到了 `te`，基类的同名重载就都被隐藏了。接下来才看参数能不能匹配。派生类里只有无参版本，自然接不了这个 `5`。

要单独调这一次，可以写 `s.base::te(5);`，输出 `3`。要让基类的其他重载也参与匹配，可以在 `son` 的 `public` 区域写 `using base::te;`。静态成员同名时，也能用类名和 `::` 指明要找哪一个。

<!-- ACM_VALIDATION -->

## 代码

```cpp
/*
对于子类和父类同名的成员
    子类成员直接访问就可以
    父类成员要加作用域
*/

/*
对于静态成员也是同理
*/
#include<bits/stdc++.h>
using namespace std;

class base
{
public:

    int a;

    void te()
    {
        cout << 1 << endl;
    }
//子类会隐藏所有父类同名的成员函数，即使你用了重载，都必须加作用域
    void te(int )
    {
        cout << 3;
    }
    base()
    {
        a = 100;
    }

};

class son : public base
{
public:

    int a;

    void te()
    {
        cout << 2 << endl;
    }
    son()
    {
        a = 200;
    }
};

void text01()
{
    son s;
    cout << s.a << endl;
    cout << s.base::a << endl;
    s.te();
    s.base::te();
}

int main(){
    text01();

}
```

## 相关知识点

[迭代器](/posts/acm-keywords/#iterator) · [复杂度](/posts/acm-keywords/#complexity)

- [STL 迭代器](/posts/acm-89b5bc55087e/)
- [STL vector](/posts/acm-e019318b825d/)
- [板子简洁版](/posts/acm-32e5ca0175a7/)
- [01背包问题](/posts/acm-b56927a13e82/)

