# run 与 with handler

## 写法

`let x = run { 受处理的计算 } with handler Ask { 操作的实现 };`。先圈出左右花括号，区分计算本身、处理器和块外代码。

```flix
eff Ask { def ask(): Int32 }
def main(): Unit \ IO =
    let x = run {
        Ask.ask() + 1
    } with handler Ask {
        def ask(_, k) = k(9)
    };
    println(x * 2)
```
```text
20
```

先填 9，再加 1，`run` 交出 10。分号把它绑定到 `x`。最后乘 2 在处理范围之外。下一章会观察这种边界对打印顺序的影响。

**易错**：在末尾 `println` 里再写一次 `Ask.ask()`，以为前面的处理器还有效。它只包住这一次 `run` 的计算。

**小结**：先确定整个 `run` 交出什么值，再看它在外层怎样被使用。

## 练习

把 `+ 1` 移到乘法之后，改成打印 `x * 2 + 1`。结果是多少？

[官方：处理器作用范围](https://doc.flix.dev/effects-and-handlers.html)
