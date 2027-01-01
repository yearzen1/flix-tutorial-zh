# 沿调用链追踪副作用

## 写法

`入口 → 订单 → 单价` 表示调用方向。检查需要声明的效应时，从实际执行动作的那一端往回读。

```flix
def unitPrice(): Int32 \ IO =
    println("查询单价");
    30
def order(n: Int32): Int32 \ IO = unitPrice() * n
def main(): Unit \ IO = println(order(3))
```
```text
查询单价
90
```

`order` 的函数体只出现调用和乘号。要得到乘法的左操作数，仍要先执行 `unitPrice()`，所以它也承担了 `IO`。外层 `println` 要等 `order` 交出 90，才会显示第二行。

可以把取价移到入口，让订单函数改收两个整数。这样计算能恢复纯度，取价的责任也移到了入口。第 72 章会用处理器试另一种边界划分。

**易错**：数函数体有几个 `println` 来判断纯度。还要追踪它调用的函数。

**小结**：一行很短的调用也可能带来一整段外部行为。

## 练习

把 `order` 改成 `order(price, n)`，保留两行输出。现在谁需要标注 `IO`？

[官方：效应系统](https://doc.flix.dev/effect-system.html)
