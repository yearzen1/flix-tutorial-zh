# 用 eff 声明请求

## 写法

`eff Ask { def ask(): Int32 }`。先只看这一行：`Ask` 是效应名，`ask` 是操作名，空括号表示提问时不必附加信息，冒号后是提问者期待的回答。

```flix
eff Ask { def ask(): Int32 }
def main(): Unit \ IO =
    run {
        println(Ask.ask())
    } with handler Ask {
        def ask(_, resume) = resume(42)
    }
```
```text
42
```

第一次读时，把最后三行当作一个固定回答 42 的环境。现在试着只读第一行：能猜出 42 吗？不能。它规定的是回答的类型。换一个处理器可以让同一请求得到不同的数。

**易错**：在声明里写 `def ask(): Int32 = 42`。普通函数的等号给出算法；这里的操作声明只规定交互方式。

**小结**：设计请求时先从调用点出发，问那里还缺什么类型的值。

## 练习

改为请求座位号 `"A2"`。分别找出需要改的类型和常量。

[官方：声明效应](https://doc.flix.dev/effects-and-handlers.html)
