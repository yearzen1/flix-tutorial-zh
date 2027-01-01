# resume 的输入和返回值

## 写法

`let answer = resume(值);`。`resume` 也是一个能交出结果的函数。刻意让它的输入和返回值类型不同，就能看清信息流向。

```flix
eff Ask { def ask(): Int32 }
def main(): Unit \ IO =
    let text = run {
        let n = Ask.ask();
        "票数 ${n}"
    } with handler Ask {
        def ask(_, resume) = {
            let answer = resume(3);
            "确认：${answer}"
        }
    };
    println(text)
```
```text
确认：票数 3
```

从操作签名读出 `resume` 的输入：必须交给 `ask()` 一个 `Int32`。从 `run` 块的最后一行读出这次恢复的结果：字符串 `"票数 3"`。这时处理器还没有结束，它把前缀接上，再把整段文字交出去。

`resume`、`k` 都是程序员起的参数名。换名字不改变控制流。确认自己读懂它的方法，是在纸上写出本例的 `Int32 -> String`。

**易错**：把 `answer` 猜成整数 3。整数是送进去的，拿回来的是剩余计算完成后的值。

**小结**：操作的结果类型决定恢复参数，受处理计算的结果类型决定恢复完成后能拿到什么。

## 练习

将块内最后一行换成 `n >= 2`，并让处理器直接返回 `resume(3)`。此时两端的类型和打印结果各是什么？

[官方：Resumable Effects](https://doc.flix.dev/effects-and-handlers.html)
