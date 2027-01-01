# 深层处理器

## 写法

在一次 `run` 内连续请求同一效应。第一次恢复后，续延里的下一次请求仍由这个处理器处理，这叫深层处理。

```flix
eff Step { def read(n: Int32): Int32 }
def main(): Unit \ IO =
    run {
        let x = Step.read(1);
        let y = Step.read(x);
        println(y)
    } with handler Step {
        def read(n, k) = {
            println("进入 ${n}");
            k(n + 1);
            println("退出 ${n}")
        }
    }
```
```text
进入 1
进入 2
3
退出 2
退出 1
```

第一次恢复填入 2，随后直接遇到 `Step.read(2)`。第一次处理还在等自己的 `k` 返回，第二次处理已经开始。它填入 3，打印完最终值，才依次执行两条退出日志。

**易错**：把深层处理理解成要为每次请求手动再包一层 `run`。本例只有一个安装点，两次进入来自恢复后仍生效的处理规则。

**小结**：在续延内部再次请求时，处理边界仍在。进入顺序和退出顺序可能相反。

## 练习

在打印前再执行 `let z = Step.read(y);`，最后打印 `z`。写出三条退出日志的顺序。

[官方：Deep Handlers](https://doc.flix.dev/effects-and-handlers.html)
