# 续延的边界

## 写法

把 `run` 里的请求替换成一个空位 `□`。从填上它到本层计算结束，剩余的工作叫作这里的续延（continuation）。

```flix
eff Ask { def ask(): Int32 }
def price(): Int32 \ Ask = Ask.ask() + 2
def main(): Unit \ IO =
    let total = run {
        3 * price()
    } with handler Ask {
        def ask(_, k) = k(10)
    };
    println(total - 1)
```
```text
35
```

不要只看 `price` 的最后一行。请求发生时有两件工作正在等：

1. `price` 要给回答加 2。
2. 调用它的 `run` 还要把结果乘 3。

因此这一处可以在纸上把 `k` 写成 `x -> 3 * (x + 2)`。`k(10)` 交出 36。减 1 在 `run` 外面，等到 `total` 已经绑定才做。

**易错**：把续延缩成当前函数的末尾，或者扩大成程序剩余全部代码。这里的处理边界恰好位于这两者之间。

**小结**：沿调用栈向外列出等待中的工作，停在对应处理边界。

## 练习

若处理器返回 `k(10) + k(20)`，外层减 1 会做几次？先写出两次 `k` 各自的结果。

[官方：续延与恢复](https://doc.flix.dev/effects-and-handlers.html)
