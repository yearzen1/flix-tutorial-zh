# 列表的头与尾

## 写法

`List#{30, 20, 10}` 和 `30 :: 20 :: 10 :: Nil` 表示同一张列表。`Nil` 表示空表；`x :: xs` 在已有列表 `xs` 前面放一个元素 `x`。类型 `List[Int32]` 表示每一项都是整数。

```flix
def total(xs: List[Int32]): Int32 = match xs {
    case Nil => 0
    case x :: rest => x + total(rest)
}

def main(): Unit \ IO =
    let prices = List#{30, 20, 10};
    println(total(prices));
    println(total(Nil))
```
```text
60
0
```

和第 36 章的包类似，列表也只有两种形状。第一次拆开，`x` 是 30，`rest` 是由 20、10 组成的列表。再拆两次，剩下 `Nil`。沿原路相加得到 `30 + (20 + (10 + 0))`。

`::` 在构造时把头接到尾上，在 `case` 中把它们拆开。尾部仍是一张列表，所以可以继续递归。这里的加法留在返回之后；长列表求和可以改用第 41 章的归并。

**易错**：对 `[30, 20, 10]` 这样的直观写法照搬其他语言的列表语法。Flix 用 `List#{…}`；单独的方括号常出现在类型参数位置。

**小结**：一张列表要么空，要么有一个头和一张更短的尾表。

## 练习

写 `firstPrice` 返回 `Option[Int32]`。比较只有一个零的列表和空表，让屏幕显示 `0` 和 `空表`。

[官方：Lists](https://doc.flix.dev/lists.html)
