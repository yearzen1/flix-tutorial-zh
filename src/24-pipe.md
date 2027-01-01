# 管道运算符

## 写法

`x |> f` 等价于 `f(x)`。先把右侧读成“一个还需要某个输入的函数”，再把左侧值送进去。

```flix
def reduceBy(cut: Int32, price: Int32): Int32 = price - cut

def main(): Unit \ IO =
    60 |> reduceBy(5) |> reduceBy(2) |> println
```
```text
53
```

第一步，`reduceBy(5)` 还缺原价，于是接到 60，交出 55。第二步把 55 交给 `reduceBy(2)`，得到 53。最后交给 `println`，整个表达式的结果是 `Unit`。

换回嵌套调用就是 `println(reduceBy(2, reduceBy(5, 60)))`。读嵌套时从里往外，读管道时从左往右。遇到长管道，先写下每个竖线前面的值和类型。

**易错**：把 `println` 放在两次扣减之间，期望它打印后继续传递 55。下一步实际收到 `()`，不能用它做减法。要查看中间值，请用 `let` 保留原值，另起一行打印。

**小结**：管道传递上一步的返回值。参数没给齐的函数正好可以接住它。

## 练习

定义 `half` 和 `fee`，分别做整数减半和加 2。将 30 按两种顺序送入它们，比较输出。

[官方：Pipelines](https://doc.flix.dev/functions.html)
