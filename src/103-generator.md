# 生成器式逐项处理

## 写法

`yield` 的思路可以用 `emit` 请求表达。消费者收到一项后，选择继续索取或立即结束。

```flix
eff Row { def emit(n: Int32): Unit }
def rows(): Unit \ Row =
    Row.emit(3);
    Row.emit(8);
    Row.emit(12)
def firstLarge(): Option[Int32] =
    run { rows(); None } with handler Row {
        def emit(n, k) = if (n >= 5) Some(n) else k()
    }
def main(): Unit \ IO =
    match firstLarge() {
        case Some(n) => println(n)
        case None => println("未找到")
    }
```
```text
8
```

3 太小，调用 `k()` 请求下一项。8 达标，直接交出 `Some(8)`，生产者最后一行根本没执行。若一路恢复到结束，块尾 `None` 才成为结果。

**易错**：以为这里事先创建了包含三项的列表。生产者逐项提出请求，消费者可提前停止；也没有对外保存一个可稍后拉取的迭代器。

**小结**：是否恢复就是这里的继续信号。提前停止可以避免后续计算。

## 练习

把门槛改成 13。生产者会发送几项？哪一处产生最终结果？

[官方：可恢复操作](https://doc.flix.dev/effects-and-handlers.html)
