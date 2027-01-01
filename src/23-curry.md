# 柯里化与部分应用

## 写法

对 `def reduceBy(cut: Int32, price: Int32): Int32`，可以一次给齐两个参数，也可以只传第一个，留下 `Int32 -> Int32`。

```flix
def reduceBy(cut: Int32, price: Int32): Int32 =
    price - cut

def main(): Unit \ IO =
    let coupon: Int32 -> Int32 = reduceBy(5);
    println(coupon(60));
    println(reduceBy(5, 60))
```
```text
55
55
```

第 22 章显式写了返回 Lambda 的函数。这里保留常规的两个参数，Flix 允许把它们分批给出。理解这种调用方式时，可以把“接收两个参数”拆成“先接收一个，返回接收下一个的函数”。这个思路叫柯里化（currying）。

`reduceBy(5)` 是一次具体的**部分应用**（partial application）：它已经固定 `cut`，剩下 `price`。两次打印验证分开传和一起传得到同样的金额。

**易错**：以为编译器能猜中你想固定哪个参数。部分应用从前向后填。若希望先固定原价 60，可显式写 `cut -> reduceBy(cut, 60)`。

**小结**：参数的顺序决定能方便地预先固定哪些值。

## 练习

定义 `cost(price, count)`，先固定单价 25，分别计算 2 张、4 张的金额。

[官方：Curried by Default](https://doc.flix.dev/functions.html)
