# 性能与局限性

## 写法

用 `k(true) + k(false)` 统计探索的叶子数。每走完一条路径返回 1。先数工作量，避免把一次运行的墙钟时间当成普遍结论。

```flix
eff Branch { def bit(): Bool }
def paths(n: Int32): Int32 \ Branch =
    if (n <= 0) 1
    else if (Branch.bit()) paths(n - 1)
    else paths(n - 1)
def count(n: Int32): Int32 =
    run { paths(n) } with handler Branch {
        def bit(_, k) = k(true) + k(false)
    }
def main(): Unit \ IO =
    println(count(0));
    println(count(3));
    println(count(5))
```
```text
1
8
32
```

没有选择时也有一条空路径。每增加一层，两次恢复各探索剩余的所有选择，所以 `T(0) = 1`，`T(n) = 2 × T(n - 1)`。五层只有 32 个叶子，二十层已超过一百万。这里的增长来自穷举策略，普通递归枚举也会遇到。

## 真要比较速度时

先用相同输入和相同结果校验两份实现。再让两份实现探索相同数量的分支，关闭每步打印，排除编译和 JVM 启动时间，预热后重复测量，分别记录耗时和分配量。把只算 `2ⁿ` 的公式与逐项枚举混在一起，测到的主要是算法差异。

**易错**：把 `n` 改到很大做压力测试。除了分支爆炸，`Int32` 也装不下 `2³¹`。真实搜索应先限制深度，提前剪去不可能成立的路径。扣款和发信应移到选定结果之后。

**小结**：读到一个处理器时，先问它会恢复几次、重复哪段工作、留下哪些外部动作。回看[第 116 章](116-orders.md)，尝试说明为什么支付处理器只恢复一次。

## 练习

深度 4 时有几个叶子、几次 `Branch.bit()` 请求？若每次只执行 `k(true)`，两个数字各是多少？

[官方：多次恢复](https://doc.flix.dev/effects-and-handlers.html) · [核对解答](answers6.md#127-工作量)
