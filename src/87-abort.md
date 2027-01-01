# 不恢复：中止

## 写法

`def ask(_, _) = 替代结果`。第二个 `_` 表示放弃续延。此刻要提供整个受处理计算的结果。

```flix
eff Ask { def ask(): Int32 }
def main(): Unit \ IO =
    let text = run {
        println("开始");
        let n = Ask.ask();
        println("计算");
        "票数 ${n}"
    } with handler Ask {
        def ask(_, _) = "取消"
    };
    println(text)
```
```text
开始
取消
```

请求前的“开始”已经发生。处理器没有给 `n` 送回任何整数，因此“计算”与插值都不会执行。它直接交出字符串，外层的 `text` 仍然有值可用。

与第 85 章对照：同一条 `Int32` 操作既可以正常回答，也可以在这个范围内中止。后面会看到 `Void` 从签名上排除了正常回答。

**易错**：把中止理解成回滚。“开始”仍在屏幕上，已经发送出去的外部请求也不会自动撤销。

**小结**：放弃续延会跳过剩余计算，之前已发生的动作保留。

## 练习

把处理器换成 `def ask(_, k) = k(0)`。输出为何与取消不同？

[官方：中止与恢复](https://doc.flix.dev/effects-and-handlers.html)
