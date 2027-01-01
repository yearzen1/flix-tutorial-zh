# 参数与返回值

## 写法

`def 名字(参数一: 类型, 参数二: 类型): 返回类型 = 函数体`

先按位置连线：第一个实参交给第一个形参，第二个实参交给第二个形参。再看函数体最后的表达式。

```flix
def change(paid: Int32, price: Int32): Int32 =
    let balance = paid - price;
    balance

def main(): Unit \ IO =
    let cash = 100;
    println(change(cash, 72))
```
```text
28
```

`cash` 在入口叫这个名字，进入 `change` 后，传入的 100 由 `paid` 指代。`price` 得到 72。内部的 `let` 引入 `balance`，最后一行取出 28 作为整个函数的结果。熟悉 Java 的读者可以把这里理解成执行到了 `return balance` 的位置。

将最后两行函数体缩成 `paid - price`，求出的值一样。只有在中间名字能表达意思或需要重复使用时，才值得保留它。

**易错**：把两个参数调换，编译仍能通过，因为都是 `Int32`。选减法做测试恰好可以发现次序错误；乘法会把它藏起来。

**小结**：类型检查确认两个位置都收到整数，业务含义靠名字和测试确认。

## 练习

定义 `remaining(capacity, sold)`，先计算剩余座位数，再把负数改成 0。测试 `(80, 78)` 和 `(80, 81)`。

[官方：函数签名](https://doc.flix.dev/functions.html)
