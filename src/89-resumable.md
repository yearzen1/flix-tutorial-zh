# 可恢复效应

## 写法

让一个操作返回 `Bool`。处理器回答真假，业务代码根据回答决定走哪条路径。

```flix
eff Confirm { def allow(n: Int32): Bool }
def request(n: Int32): String \ Confirm =
    if (Confirm.allow(n)) "出票" else "拒绝"
def main(): Unit \ IO =
    run {
        println(request(2));
        println(request(7))
    } with handler Confirm {
        def allow(n, k) = k(n <= 6)
    }
```
```text
出票
拒绝
```

第二次请求得到 `false`，仍然完成了一次恢复。正因为执行继续，`else` 才有机会生成“拒绝”。随后外层 `println` 把这项业务决定显示出来。

**易错**：把回答“否”和放弃续延混为一谈。这里若不恢复，第二次 `println` 连参数都拿不到。

**小结**：可恢复表示能够提供一个合法回答。具体回答的业务含义由调用点解释。

## 练习

让处理器总是 `k(false)`。与实现为 `()` 的处理器相比，屏幕上会多出几行？

[官方：可恢复操作](https://doc.flix.dev/effects-and-handlers.html)
