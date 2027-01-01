# 从异常理解控制转移

## 写法

先看 `Stop.fail("原因")`，把它读成“交给外层决定怎样结束”。`Void` 表示这个操作无法正常交回一个值。下面先观察执行顺序，声明细节留到第 79 章。

```flix
eff Stop { def fail(msg: String): Void }
def main(): Unit \ IO =
    run {
        println("验票");
        if (2 > 1) Stop.fail("余票不足") else ();
        println("已出票")
    } with handler Stop {
        def fail(msg, _) = println(msg)
    };
    println("下一单")
```
```text
验票
余票不足
下一单
```

请求买 2 张，库存只有 1 张。执行到 `fail` 时，外层处理器收到消息，打印后结束本次 `run`。块内的出票语句被跳过，块外仍有下一单。这和熟悉的异常跳转很像。

**易错**：认为处理器结束时总会回到请求下一行。此处没有恢复动作，所以不会出票。

**小结**：先找中止的范围。外层程序继续，不能据此判断内层也继续了。

## 练习

只把 `2 > 1` 改成 `1 > 1`。哪一行消失？哪一行出现？

[官方：不可恢复效应](https://doc.flix.dev/effects-and-handlers.html)
