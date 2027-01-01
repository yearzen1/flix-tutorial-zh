# 与异常对照

## 写法

同一个缺价请求，分别用 `k(20)` 修复、直接返回 20 中止。让请求后面还有一笔服务费。

```flix
eff Missing { def price(): Int32 }
def bill(): Int32 \ Missing = Missing.price() + 2
def main(): Unit \ IO =
    let a = run { bill() } with handler Missing {
        def price(_, k) = k(20)
    };
    let b = run { bill() } with handler Missing {
        def price(_, _) = 20
    };
    println(a);
    println(b)
```
```text
22
20
```

第一处把 20 当单价，继续加费。第二处把 20 当整单结果，跳过加费。这类似常见 `try/catch`：进入捕获分支后，通常不会回到抛出点继续刚才那条加法。

**易错**：把重新调用 `bill()` 当成恢复。重调会重复请求前的工作，恢复只执行请求之后的部分。

**小结**：比较错误机制时，先问恢复位置，再问能提供哪种替代值。

## 练习

把服务费改成 0。两行相同时怎样用一个额外动作辨认是否恢复？

[官方：可恢复和不可恢复操作](https://doc.flix.dev/effects-and-handlers.html)
