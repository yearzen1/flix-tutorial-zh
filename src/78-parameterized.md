# 多态效应

## 写法

`eff Emit[t]` 让操作携带的值类型成为参数。这个特性在官方文档中标为实验性，使用前应核对编译器版本。

```flix
eff Emit[t] { def send(x: t): Unit }
def seats(): Unit \ Emit[String] =
    Emit.send("A2");
    Emit.send("A5")
def main(): Unit \ IO =
    run { seats() } with handler Emit {
        def send(x, k) = { println("收到 ${x}"); k() }
    }
```
```text
收到 A2
收到 A5
```

看 `seats` 的反斜杠后面：效应名已经确定为 `Emit`，传送内容是 `String`。调用操作时不用再写 `[String]`，编译器从座位号推断。处理器里的 `x` 因此也具有确定类型。

**易错**：把 `Emit[t]` 的 `t` 和 `\ ef` 的 `ef` 当成同一种变量。前者问“发送什么类型的值”，后者问“函数执行时携带哪些效应”。

**小结**：多态效应给效应本身加类型参数；效应多态给函数加效应参数。

## 练习

让 `seats` 改为发送两个整数 2、5。要修改哪一个签名？处理器名后需要手写类型参数吗？

[官方：Polymorphic Effects](https://doc.flix.dev/polymorphic-effects.html)
