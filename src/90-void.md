# Void 与不可恢复操作

## 写法

`def reject(reason: String): Void`。`Void` 是没有值的类型。若要正常恢复，就得造出一个 `Void` 给请求点，而这样的值不存在。

```flix
eff Reject { def reject(reason: String): Void }
def price(n: Int32): Int32 \ Reject =
    if (n < 0) Reject.reject("数量为负") else n * 30
def main(): Unit \ IO =
    let bill = run {
        "合计 ${price(-1)}"
    } with handler Reject {
        def reject(reason, _) = "错误：${reason}"
    };
    println(bill)
```
```text
错误：数量为负
```

非法路径不会正常交出一个整数，所以也不会生成“合计”字符串。处理器直接交出另一个字符串，满足外面 `bill` 的需要。

对照 `Unit`：它有唯一值 `()`，能用 `k()` 恢复。`Void` 连这个值也没有。两种操作在源码里都可能没有参数，区别要看冒号后面。

**易错**：把 `Void` 译成“什么都不用传”，从而试图调用 `k()`。这实际是在传 `Unit`。

**小结**：上章是处理器有权决定是否恢复，本章由操作签名排除正常恢复。

## 练习

把输入换成 0。为什么输出能恢复为合计文字，尽管没有修改处理器？

[官方：Non-Resumable Effects](https://doc.flix.dev/effects-and-handlers.html)
