# 调用效应操作

## 写法

`let p = Ask.ask();` 的右边可以出现在普通表达式的位置。让提出请求的代码和处理请求的代码相隔一个函数。

```flix
eff Ask { def ask(): Int32 }
def quote(n: Int32): Int32 \ Ask =
    let p = Ask.ask();
    p * n
def main(): Unit \ IO =
    run { println(quote(3)) } with handler Ask {
        def ask(_, k) = k(12)
    }
```
```text
36
```

`quote` 收到 3 后还不知道单价。它先把控制交给本次调用路径上负责 `Ask` 的处理器。`k(12)` 让绑定完成，接下来才计算乘法并打印。

**易错**：期待 `Ask.ask` 不带括号时就请求了数据。只取得操作的函数值和执行它需要分开读，和第 19 章的函数值一样。

**小结**：调用点只需知道回答类型和后续用途，处理策略可以在外面选择。

## 练习

把 `p * n` 换成 `p * n + 2`。处理器是否需要知道服务费的算法？

[官方：调用自定义操作](https://doc.flix.dev/effects-and-handlers.html)
