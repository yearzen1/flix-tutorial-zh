# 组合多个效应

## 写法

`\ { Rate, IO }` 表示两种行为都可能出现。花括号内的顺序不指定实际执行顺序。

```flix
eff Rate { def get(): Int32 }
def show(): Unit \ { Rate, IO } =
    println("查价");
    println(Rate.get())
def main(): Unit \ IO =
    run { show() } with handler Rate {
        def get(_, k) = k(28)
    }
```
```text
查价
28
```

第一行打印带来 `IO`。第二行先提出 `Rate` 请求，拿到 28 还要打印。两次打印在集合里只占一项。处理器回答了 `Rate`，两次输出仍然要发生。

**易错**：通过交换 `{ Rate, IO }` 中的名字改变先后。决定顺序的是函数体的求值过程。

**小结**：按动作的种类合并效应，按表达式的次序分析输出。

## 练习

删除第一行打印。`show` 的效应集合会少一项吗？预测标准输出。

[官方：多种效应](https://doc.flix.dev/effect-polymorphism.html)
