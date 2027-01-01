# 空效应集合

## 写法

在顶层签名中，`Int32 \ {}` 明确写出空集，省略这部分也要求纯计算。试着把约束写在回调的位置。

```flix
def check(f: Int32 -> Bool \ {}, x: Int32): Bool =
    f(x) and f(x)
def main(): Unit \ IO =
    println(check(n -> n >= 2, 3))
```
```text
true
```

两处 `f(x)` 获得同一个参数。这里可以把结果存入一个局部名字再复用，外界不会少看到一行日志。因为参数签名已经明确要求纯谓词，调用者不能传进一个每次都要打印的版本。

**易错**：从空集推出计算一定很快或者一定终止。效应签名没有给出时间上限。

**小结**：空集也能约束传进来的函数。只在确实依赖纯度时使用这种限制。

## 练习

将 Lambda 改为 `n -> { println(n); n >= 2 }`。为什么只给 `main` 标 `IO` 还不够？

[官方：空效应集](https://doc.flix.dev/effect-polymorphism.html)
