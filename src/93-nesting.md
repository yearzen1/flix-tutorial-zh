# 嵌套处理器

## 写法

在外层 `run` 内嵌入第二个 `run`，两者都解释同名请求。沿当前调用路径，先遇到的匹配处理器先接手。

```flix
eff Rate { def get(): Int32 }
def main(): Unit \ IO =
    run {
        println(Rate.get());
        let local = run { Rate.get() } with handler Rate {
            def get(_, k) = k(20)
        };
        println(local);
        println(Rate.get())
    } with handler Rate {
        def get(_, k) = k(30)
    }
```
```text
30
20
30
```

第一处请求还没进入内层范围，取外层价 30。第二处请求先遇到提供 20 的规则。最后一次已经离开内层，外层的 30 仍在。两个处理器可以分别理解成常规价与局部促销价。

**易错**：把临时处理器当作修改了全局配置。内层返回以后，没有需要手动改回的价格。

**小结**：嵌套解决“同类请求优先找谁”，深层处理解决“恢复后下一次请求归谁”。

## 练习

把内层的 `Rate.get()` 改成 `Rate.get() + Rate.get()`。三个输出各是什么？

[官方：处理器的动态范围](https://doc.flix.dev/effects-and-handlers.html)
