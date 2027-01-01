# 用生成器理解暂停

## 写法

`emit(value)` 交出一项，`resume()` 让生产者继续。可以先想象一个在 `yield` 处停下来的生成器。

```flix
eff Row { def emit(n: Int32): Unit }
def produce(): Unit \ Row =
    Row.emit(10);
    Row.emit(20)
def main(): Unit \ IO =
    run { produce() } with handler Row {
        def emit(n, resume) = {
            println("收到 ${n}");
            resume()
        }
    }
```
```text
收到 10
收到 20
```

第一次请求把 10 送给处理器。处理器打印后恢复，生产者才有机会执行第二次请求。此处操作需要的回答是 `Unit`，所以写 `resume()`。去掉第一次恢复，第二个数字就不会产生。

**易错**：把类比推到所有细节。这里没有返回可供反复调用 `next()` 的对象，也没有自动创建线程。处理器当场决定是否继续。

**小结**：把“交出一项”和“允许生产下一项”看成两个方向的信息。

## 练习

把 `resume()` 移到打印前并给它加分号。两个数字的显示顺序为什么改变？

[官方：可恢复效应](https://doc.flix.dev/effects-and-handlers.html)
