# 暂停与恢复的顺序

## 写法

在第 83 章的恢复调用后面再加一行 D。与原版逐行对照，找出处理器自己的后续工作。

```flix
eff Ask { def ask(): Int32 }
def main(): Unit \ IO =
    run {
        println("A");
        let x = Ask.ask();
        println("B");
        println(x)
    } with handler Ask {
        def ask(_, resume) = {
            println("C");
            resume(42);
            println("D")
        }
    }
```
```text
A
C
B
42
D
```

| 时刻 | 正在执行 | 等待完成的工作 |
|---|---|---|
| A 之后 | `Ask.ask()` | 绑定 `x`、打印 B 和 `x` |
| C 之后 | `resume(42)` | 处理器还要打印 D |
| B 之后 | 打印 `x` | D 仍在等 |
| 输出 42 后 | `resume` 返回 `()` | 处理器现在可以打印 D |

这个例子里有两次交接。第一次从业务代码交给处理器；第二次从处理器进入续延。续延正常完成后，处理器也有自己的下一行。

**易错**：一看到 `resume` 就把处理器后面的代码划掉。恢复调用在这里会返回。

**小结**：遇到嵌套的控制转移，可以另列一栏写下“谁还在等”。

## 练习

把 D 放到 `resume(42)` 之前。再想想，如果删除恢复调用并把参数改成 `_`，哪些行还会出现？

[官方：处理器](https://doc.flix.dev/effects-and-handlers.html)
