---
title: "ACM竞赛模板"
published: 2026-11-16
category: ACM竞赛模板
tags: ["目录"]
description: "按专题查找竞赛模板，点击关键词可跳到相关知识点。"
pinned: true
---

我把平时写的模板、做题时的推导和踩过的坑放在这里。记得题型就往下翻，想查某个符号或算法名，可以先看知识点速查。有些页只留了当时的片段，复制前先看清下标、输入格式和适用范围。

[知识点速查与关联索引](/posts/acm-keywords/)

## STL与常用容器

队头、队尾都要改，可以先看 deque。只想随时拿到最大值，就看优先队列。

- [deque双端队列](/posts/acm-e88f707e15b5/)
- [STL set（去重）](/posts/acm-bf29767ec11b/)
- [STL list](/posts/acm-1af5f99849dc/)
- [STL map](/posts/acm-caef5d5ff057/)
- [STL pair](/posts/acm-ca1ea7cf85cf/)
- [STL priority（排序优化）](/posts/acm-a4adadab1a7a/)
- [STL queue](/posts/acm-ea8949e1b890/)
- [STL search](/posts/acm-4e7a7687cff6/)
- [STL stack](/posts/acm-180ffcf6ad81/)
- [STL string](/posts/acm-38d37e315da5/)
- [STL unordered_set](/posts/acm-e83591064ec3/)
- [STL vector](/posts/acm-e019318b825d/)
- [STL 迭代器](/posts/acm-89b5bc55087e/)

## C++基础补充

从引用和对象的生存期看起。遇到拷贝以后两个对象指向同一块内存的情况，再翻深拷贝、赋值和析构。

- [单向链表](/posts/acm-ef563ba9329e/)
- [c++的引用](/posts/acm-8437146479ff/)
- [内存分区模型](/posts/acm-9b1a4a84b5af/)
- [函数提高](/posts/acm-3370f88172e0/)
- [函数重载](/posts/acm-ee450ae042f0/)
- [封装1](/posts/acm-87d98874a9d9/)
- [封装2](/posts/acm-f73017574536/)
- [私有的便捷](/posts/acm-8a157b7a98b3/)
- [初始化列表](/posts/acm-bbb348798ff5/)
- [拷贝构造函数调用时机](/posts/acm-9afa3a16b971/)
- [构造函数和析构函数](/posts/acm-a82d48a7d96f/)
- [构造函数的分类及调用](/posts/acm-b6e0035b7134/)
- [构造函数的调用规则](/posts/acm-7fb15eb6f636/)
- [深拷贝和浅拷贝](/posts/acm-1f903150e60a/)
- [类对象作为类成员](/posts/acm-dd6d254ec360/)
- [静态成员](/posts/acm-d7244aec3315/)
- [1成员变量和成员函数分开储存](/posts/acm-b43eccb88b5e/)
- [2this指针概念](/posts/acm-c49f1c70229c/)
- [3空指针判断成员函数](/posts/acm-b028a9269c40/)
- [4const修饰成员函数](/posts/acm-abeaba740cbe/)
- [1全局函数做友元](/posts/acm-a0678921d339/)
- [2类做友元](/posts/acm-b81aae3761fe/)
- [3成员函数做友元](/posts/acm-4f6915df0f40/)
- [1加号运算符重载](/posts/acm-66909e6efc67/)
- [2左移运算符重载](/posts/acm-18bfb4d65154/)
- [3递增运算符重载](/posts/acm-bcd85814d02b/)
- [4递减运算符](/posts/acm-494c81c58587/)
- [5赋值重载运算符](/posts/acm-f4fc77b03492/)
- [6关系运算符重载](/posts/acm-a5bb359d2726/)
- [7函数调用运算符重载](/posts/acm-b9bdd14e4c34/)
- [1继承基本语法](/posts/acm-0ab13d91c84a/)
- [2继承方式](/posts/acm-ef0a8afa1b36/)
- [3继承中的对象模型](/posts/acm-2b4b0fabd387/)
- [4继承中同名的成员处理方式](/posts/acm-05fbf2a3ac74/)
- [5多继承语法](/posts/acm-0c4f71c4969d/)
- [6菱形继承](/posts/acm-9bfdb3c52b82/)
- [多态基本概念](/posts/acm-356a8fdfc4a9/)

## 基础算法

这里有比赛开头常用的板子，也有小例子。归并排序和求逆序对可以挨着看，区别就在合并两段时多算了什么。

- [板子](/posts/acm-2b33a686b7c3/)
- [板子简洁版](/posts/acm-32e5ca0175a7/)
- [测试](/posts/acm-c8aaeff17543/)
- [STL 算法](/posts/acm-a4212b5419fc/)
- [三分](/posts/acm-d8bf632f60fe/)
- [二进制小问题](/posts/acm-cff4939f14aa/)
- [二进制小问题2](/posts/acm-90a738d0267b/)
- [二进制暴力组合数组的数](/posts/acm-decba90bda9a/)
- [八个方向数组](/posts/acm-380c5af94145/)
- [双堆动态维护第k大值](/posts/acm-0d7479879343/)
- [基本算法](/posts/acm-279dd25c0d85/)
- [归并排序](/posts/acm-23db3f18f06d/)
- [归并排序（逆序对）](/posts/acm-9ed0e941ee5b/)
- [数学符号](/posts/acm-765e44eea36b/)
- [栈](/posts/acm-fd9ac9d6ed8d/)
- [栈2](/posts/acm-b5da442c9c5f/)
- [队列](/posts/acm-6f93c397422c/)
- [欧拉路径](/posts/acm-a010c6e66c78/)
- [离散化天际线](/posts/acm-eed522332a27/)
- [移动窗口](/posts/acm-a6a6589b46ce/)
- [题](/posts/acm-c1719c2b19fd/)

## 图论·连通性

有向图里要看谁和谁能互相到达，先看 Tarjan。要按依赖顺序递推，先看拓扑排序。

- [2-sat问题](/posts/acm-921f68f2aebd/)
- [P_4017_最大食物链(拓扑排序)](/posts/acm-bb016f9e4308/)
- [Tarjan](/posts/acm-18decad757c7/)

## 基础算法·搜索与分治

迷宫里试一条路再退回来，看 DFS。要找离多个起点中最近的一个有多远，看多源 BFS。

- [bfs 剪枝（待补）](/posts/acm-7114cfaaefbe/)
- [bfs 多源找最近最大值](/posts/acm-addc6cc81933/)
- [dfs 迷宫问题](/posts/acm-a6768b10bc32/)
- [二分搜索](/posts/acm-c39b0f67aec5/)
- [分治 平面最近点对](/posts/acm-aa2a28254adf/)
- [分治 排序](/posts/acm-4aa6ddcc6023/)
- [分治 逆序对](/posts/acm-ce0d70bb2f63/)
- [分治 静态区间子区间最大和](/posts/acm-4e39c1dce2c9/)
- [回溯 分数字](/posts/acm-2ee4aadf32e0/)
- [深化-斐波那契](/posts/acm-dad2c0b27b46/)
- [简单-阶乘函数](/posts/acm-c5cef7a738d1/)
- [经典递归-汉诺塔](/posts/acm-6689057fd0fa/)

## 动态规划

背包先分清每件能选几次。看子序列的几篇时，留意状态有没有要求以当前元素结尾。

- [01背包问题](/posts/acm-b56927a13e82/)
- [分组背包问题](/posts/acm-27e808eb9dd4/)
- [完全背包问题](/posts/acm-b65b14491a4a/)
- [数位dp](/posts/acm-927f6f82d7ce/)
- [最大连续子区间去掉最大值](/posts/acm-9696f1e7e4eb/)
- [最长上升公共子序列](/posts/acm-2e8a4d2cc700/)
- [最长上升子序列](/posts/acm-30bcfb439008/)
- [最长公共子序列](/posts/acm-512dff358491/)
- [有依赖的背包](/posts/acm-b91b37bcbab1/)
- [期望dp](/posts/acm-95f75c628fe0/)
- [树形dp](/posts/acm-cde7944003fd/)
- [状压dp](/posts/acm-48022e812913/)

## 图论·树上问题

链式前向星用来存边，倍增表用来往上跳。找两个点的公共祖先时，先把深度对齐。

- [LCA共同祖先问题（倍增）](/posts/acm-6355aeace8f7/)
- [二叉树](/posts/acm-9f527cf89d61/)
- [链式前向星](/posts/acm-7002429c6f6c/)

## 数据结构·区间查询

只查区间和，先看前缀和。静态最值可以用 ST 表。还有修改时，再比较树状数组和线段树。

- [ST表](/posts/acm-227c4f00c3c6/)
- [st表求gcd](/posts/acm-2086585b015c/)
- [st表求给定区间最大元素差值](/posts/acm-a850bc5c07c1/)
- [倍增st表](/posts/acm-d220d01d12c1/)
- [1块状数组，链表](/posts/acm-756969486b98/)
- [前缀，差分](/posts/acm-018da06c2817/)
- [1树状数组（范围查询，单点修改）](/posts/acm-1b60614dae05/)
- [2树状数组（单点查询，范围修改）](/posts/acm-c444e166551c/)
- [3树状数组（范围查询，范围修改）](/posts/acm-9a6738cce8bd/)
- [树上差分](/posts/acm-181d67d85ef4/)
- [1线段树基础加法](/posts/acm-d8256bf91c8f/)
- [2线段树加法和乘法](/posts/acm-2091698e6dfc/)
- [线段树(废物版)](/posts/acm-f23510f1cc10/)

## 图论·匹配与网络流

染色看图能否分成两边，匹配看最多能配成几对。边上还有容量限制时，可以从最大流看起。

- [km算法](/posts/acm-2a7b3b0f82ce/)
- [二分图最大匹配法](/posts/acm-4a92e17f027c/)
- [最大匹配法dfs](/posts/acm-2e047f003844/)
- [染色法](/posts/acm-7c5906bc4539/)
- [最大流EK](/posts/acm-d5f52484032e/)
- [最小路覆盖问题](/posts/acm-8830d80818b6/)

## 计算几何

Andrew 求二维凸包。题目要不要保留边上的共线点，会影响弹栈条件。

- [Andrew](/posts/acm-142302a2b446/)

## 数学与数论

先看题目要精确值还是余数。模意义下遇到除法，先确认分母有没有逆元。

- [分解质因数](/posts/acm-b62aede718e4/)
- [天空数](/posts/acm-5826f80a5d24/)
- [01裴蜀定理](/posts/acm-6a724df7489d/)
- [02拓展欧几里得算法](/posts/acm-0df06f54651e/)
- [03二元一次方程](/posts/acm-f1fa26c2d4a3/)
- [大数取余](/posts/acm-ec29aa65cfdd/)
- [大数次方取模](/posts/acm-2a2ca15d0897/)
- [拉格朗日插值法](/posts/acm-4c18ba3facc3/)
- [欧拉函数](/posts/acm-fe9d3ad89533/)
- [欧拉降幂](/posts/acm-e7ceeddced74/)
- [求逆](/posts/acm-efd4aac231ba/)
- [判断质数](/posts/acm-991269747200/)
- [欧拉筛n](/posts/acm-3b98945f9ab7/)
- [质数筛(埃氏筛)nlgn](/posts/acm-2aa6f42551e6/)
- [费马小定理判断素数](/posts/acm-3e49a74959bd/)
- [异或线性基](/posts/acm-962e840790d0/)
- [贪心法求第k小线性基](/posts/acm-2b14ac9d1695/)
- [高斯消元异或线性基](/posts/acm-d790b03ddf46/)
- [大数组合数](/posts/acm-51bdf9fde205/)
- [高斯消元法](/posts/acm-44b3164718f4/)
- [高精度](/posts/acm-d581e576e8ff/)
- [高精度阉割](/posts/acm-f5bca8ed871d/)
- [1逆元](/posts/acm-00eb98730042/)
- [2前后缀积求多个数逆元](/posts/acm-01b733699ae5/)

## 数学·博弈论

先列出当前局面能走到哪些局面，再看 SG 函数如何把几个独立的游戏合在一起。

- [P_6639_JYLOI_Round_1_让](/posts/acm-8d64603dcd89/)
- [sg函数](/posts/acm-8d17feedae0d/)

## 字符串

一个模式串找出现位置，看 KMP 或 Sunday。多个模式串一起找，看 AC 自动机。要找最长回文子串，看马拉车。

- [AC自动机](/posts/acm-774260652a67/)
- [KMP算法字符串](/posts/acm-e8086e7e153a/)
- [sunday](/posts/acm-330a951a2d66/)
- [后缀自动机](/posts/acm-17cf51dc4e49/)
- [哈希前缀字符串双](/posts/acm-c3a6c2d6240d/)
- [最小表示法](/posts/acm-0bd63d098ff8/)
- [马拉车](/posts/acm-db49be7c8dd3/)

## 图论·最短路

从一个点出发，先看有没有负边。要查任意两点，再看点数和图的稠密程度，比较 Floyd 和 Johnson。

- [差分约束](/posts/acm-67eb16b713f6/)
- [Bellman–Ford](/posts/acm-dce7821d1c99/)
- [Dijkstra](/posts/acm-38c0561d770b/)
- [Floyd](/posts/acm-395c87c5d92e/)
- [Johnson](/posts/acm-c0539a530149/)

## 图论·并查集

只问是否连通，普通并查集就够。还要维护两个点之间的差值，再看带权并查集。

- [并查集](/posts/acm-3d2063ca1841/)
- [最小生成树（Kruskal + 并查集）](/posts/acm-7739952a2dae/)
- [权值并查集](/posts/acm-8e4ae3249e68/)

## 数学·快速幂

把指数拆成二进制，乘法可以换成矩阵乘法。只求斐波那契数时，还可以直接用倍增公式。

- [快速幂](/posts/acm-48c8db93529d/)
- [矩阵快速幂](/posts/acm-89a27b6cbc0e/)
- [快速递增](/posts/acm-2ba8d45d6050/)

## 数据结构·离线算法

莫队先收齐询问再换顺序处理。区间中间穿插了修改，或删掉一个数以后很难维护答案，都要换写法。

- [1普通莫队](/posts/acm-ec9347e15883/)
- [1普通莫队概率类](/posts/acm-8ac8fa4d3177/)
- [2带修莫队](/posts/acm-29befa368137/)
- [3只增回滚莫队](/posts/acm-cd676791c6e8/)

## 扩展练习

贪吃蛇这段可以跟着走两步，看看蛇身按什么顺序更新，吃到食物时原来的尾巴放在哪。

- [贪吃蛇](/posts/acm-fdc30c87b1e7/)

## 竞赛题解

传智杯中间数可以对照二分和前缀和看。另一篇只留下了程序，按实际输入输出读就好。

- [B_XOR_Array](/posts/acm-4429e5a88f48/)
- [传智杯中间数](/posts/acm-d5b526c8a877/)

## 原有文字笔记

这几篇保留了推导和手算的过程。想看回滚莫队怎么处理同块询问，可以翻《纪念我的第一个紫题》。

- [链表](/posts/notes-0de953b92684/)
- [国王游戏](/posts/notes-3ec9a4a7f705/)
- [纪念我的第一个紫题](/posts/notes-bea7b19eccec/)
- [C++ 零散知识点](/posts/notes-da090d609a9b/)
- [二维前缀和](/posts/notes-ddcd61e7e3a4/)
- [折半搜索](/posts/notes-f6ce55dee7eb/)
