# 控制权转移

## 写法

在请求之前、处理器入口、请求之后各插入一个输出。先按源码位置标 A、B、C，再预测执行顺序。

```flix
eff Ask { def ask(): Int32 }
def main(): Unit \ IO =
    run {
        println("A");
        let x = Ask.ask();
        println("B");
        println(x)
    } with handler Ask {
        def ask(_, k) = {
            println("C");
            k(42)
        }
    }
```
```text
A
C
B
42
```

读到 A 时，程序仍在普通顺序中。`let x` 的右侧还没有值，B 必须等。处理器接手后打印 C，执行 `k(42)`，这才完成先前悬着的绑定。B 和 42 都在恢复后出现。

可以用笔尖指在 `Ask.ask()` 上，另一只手追踪处理器。读到 `k` 时再回到原来的指尖位置。

**易错**：把处理器当作块结束后统一执行的回调。C 出现在 B 之前，说明控制转移发生在操作调用处。

**小结**：跟踪执行时，遇到操作先去找处理器，遇到恢复再回请求处。

## 练习

在 `let x` 前加 `println("准备");`。它位于 C 的前面还是后面？为什么？

[官方：控制转移](https://doc.flix.dev/effects-and-handlers.html)
