# Reader：环境读取

## 写法

`eff Config { def fee(): Int32 }` 把只读配置暴露为请求。在处理器中捕获一个固定参数，每次都交回同一个值。

```flix
eff Config { def fee(): Int32 }
def ticket(p: Int32): Int32 \ Config = p + Config.fee()
def bill(extra: Int32): Int32 =
    run { ticket(30) + ticket(20) } with handler Config {
        def fee(_, k) = k(extra)
    }
def main(): Unit \ IO =
    println(bill(2));
    println(bill(0))
```
```text
54
50
```

第一次处理范围内，两张票各查一次配置，单张加 2。第二次运行重新建立环境，每次都回答 0。Reader 模型的关键约定是同一环境内读取稳定；这个性质来自处理器实现。

**易错**：把 `extra` 加到整单一次。先数请求次数，再看每个回答用于哪张票。

**小结**：需要多处读取同一个配置时，可以在外层固定它，业务函数只声明读取能力。

## 练习

增加第三张 10 元的票。分别算出 `bill(2)` 和 `bill(0)`，说明变化来自哪里。

[官方：面向效应编程](https://doc.flix.dev/effect-oriented-programming.html)
