# 分离业务与基础设施

## 写法

把折扣写成纯函数 `due`，读取与发送各用一个操作。中间的协调函数只安排先后关系。

```flix
eff Source { def price(): Int32 }
eff Sink { def save(p: Int32): Unit }
def due(p: Int32): Int32 = if (p >= 60) p - 5 else p
def settle(): Unit \ { Source, Sink } = Sink.save(due(Source.price()))
def main(): Unit \ IO =
    run { settle() }
        with handler Source { def price(_, k) = k(60) }
        with handler Sink { def save(p, k) = { println("保存 ${p}"); k() } }
```
```text
保存 55
```

先求内层 `price()` 得 60，再应用折扣，最后把 55 交给 `save`。这里的“保存”只打印模拟记录。改优惠门槛时可直接测试 `due`，无需构造任何处理器。

**易错**：在保存处理器中再算一遍优惠。不同存储实现可能因此记下不同金额。

**小结**：规则负责算值，协调函数决定何时调用，处理器负责具体交互。

## 练习

将来源改成 59。要测试门槛两侧，直接调用哪两个表达式即可？

[官方：组合处理器](https://doc.flix.dev/effects-and-handlers.html)
