# 切换运行环境

## 写法

让同一个 `publish` 在两个 `run` 中执行。一个处理器收集内容，另一个立即显示。

```flix
eff Notify { def send(s: String): Unit }
def publish(): Unit \ Notify = Notify.send("A7 已锁定")
def preview(): List[String] =
    run { publish(); Nil } with handler Notify {
        def send(s, k) = s :: k()
    }
def main(): Unit \ IO =
    println(List.length(preview()));
    run { publish() } with handler Notify {
        def send(s, k) = { println(s); k() }
    }
```
```text
1
A7 已锁定
```

预览保留一条记录，调用者只打印数量。第二次执行才把文字交给控制台。业务函数无需读取“测试模式”标志，运行环境在两个调用点选择。

**易错**：把预览和发送同时放进生产路径并让两个处理器都发送。这里第一条路径是纯计算，第二条才有 `IO`。

**小结**：同一请求可解释为数据，也可解释为外部动作。

## 练习

让 `publish` 连续发送两条不同消息。预览长度和控制台顺序如何变化？

[官方：处理器与恢复](https://doc.flix.dev/effects-and-handlers.html)
