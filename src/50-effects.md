# 效应系统

## 写法

`返回类型 \ {}` 表示空效应集，可以省略；`返回类型 \ IO` 允许输入输出。效应描述函数执行时可能发生的行为，和结果类型分开记录。

```flix
def amount(n: Int32): Int32 \ {} = 30 * n

def audit(n: Int32): Int32 \ IO =
    let value = amount(n);
    println("记录 ${value}");
    value

def main(): Unit \ IO =
    println(audit(2))
```
```text
记录 60
60
```

两个函数都接收整数、返回整数。`amount` 只有乘法。`audit` 先调用它，再打印，最后交出相同的整数。调用 `audit` 时，日志会在外层打印之前出现。

沿调用关系往回看：`amount` 的效应集为空；加上打印，`audit` 需要 `IO`；`main` 也需要允许这个动作。把 `audit` 的 `\ IO` 删掉，签名就承诺纯计算，函数体中的打印会破坏承诺。

把计算放进 `if` 也不会自动获得纯度。即使某次运行走了不打印的分支，签名仍要覆盖函数可能走的路径。

**易错**：认为 `Unit` 本身代表副作用。返回 `()` 的函数可以完全纯净，示例中返回 `Int32` 的 `audit` 也可以打印。

**小结**：读签名时分两栏记录“交出什么”和“允许做什么”。

## 练习

写 `maybeLog(enabled, n)`，开启时才打印，始终返回 `n`。在一次运行中先关闭再开启，外层都打印结果。预测一共有几行。

[官方：Effect System](https://doc.flix.dev/effect-system.html)
