# 与协程对照

## 写法

用 `offer(n): Bool` 表达双向交接。生产者给出数字，消费者回答是否还需要下一项。

```flix
eff Feed { def offer(n: Int32): Bool }
def produce(): Unit \ Feed =
    if (Feed.offer(1)) {
        if (Feed.offer(2)) () else ()
    } else ()
def main(): Unit \ IO =
    run { produce() } with handler Feed {
        def offer(n, k) = { println(n); k(false) }
    }
```
```text
1
```

第一次交接时生产者暂停。处理器回答 `false`，生产者恢复后选择外层 `else`。许多协程接口也能在两端传值，但常由持有协程句柄的一方决定下次何时推进。这里直接在处理器中调用续延，没有事件循环。

**易错**：认为能暂停就自动获得并行执行。这个程序只描述控制交接；并发任务另见第 53 章。

**小结**：比较两种机制时，分别标出谁能暂停、谁能继续、控制状态保存在哪里。

## 练习

处理器改为 `k(n == 1)`。第二次回答是什么？生产者会不会再次发送 1？

[官方：处理器](https://doc.flix.dev/effects-and-handlers.html)
