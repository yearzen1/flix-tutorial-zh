# 列表推导

## 写法

`forM (x <- xs; if 条件) yield 表达式`。先从列表里取值，再筛选，最后决定往结果列表里放什么。这里仅讨论输入是列表的情形。

```flix
def main(): Unit \ IO =
    let rows = List#{"A", "B"};
    let nums = List#{1, 2};
    let seats = forM (r <- rows; n <- nums; if n == 2)
        yield "${r}${n}";
    foreach (s <- seats) println(s)
```
```text
A2
B2
```

先临时遮住 `if`。第一个生成器取到 A 时，第二个生成器会依次取 1、2。再换到 B，同样走一遍。这样得到四个候选组合：A1、A2、B1、B2。

再读 `if n == 2`，这是守卫条件，只让两项进入 `yield`。最后一行的 `foreach` 专门负责展示。把 `yield` 换成 `n`，结果就会是两个整数 2。

**易错**：以为两个生成器会按相同下标配对。这里每个排号都会和每个座位号组合，筛选前的数量是两个长度相乘。

**小结**：生成器列候选，守卫决定去留，`yield` 构造输出项。

## 练习

给定两个相同的列表 1、2、3，生成所有 `x < y` 的配对，按 `1-2` 的形式输出。为什么没有 `2-1`？

[官方：Monadic For-Yield](https://doc.flix.dev/monadic-for-yield.html)
