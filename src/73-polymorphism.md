# 效应多态

## 写法

`def visit(f: Int32 -> Unit \ ef): Unit \ ef`。把两处 `ef` 连起来读：这个函数执行回调，承担回调带来的效应。

```flix
def visit(f: Int32 -> Unit \ ef): Unit \ ef =
    f(1);
    f(2)
eff Note { def write(n: Int32): Unit }
def main(): Unit \ IO =
    run { visit(n -> Note.write(n)) } with handler Note {
        def write(n, k) = { println(n * 10); k() }
    }
```
```text
10
20
```

实际传入的函数调用 `Note.write`，所以这次 `ef` 代表 `Note`。`visit` 无需了解记录方式。处理器将数字放大十倍后打印，再恢复下一次回调。`IO` 出现在处理器里。

**易错**：把 `visit` 的效应直接写死为 `IO`，那样无法准确表达“调用者传入的可能是一个自定义请求”。

**小结**：同一段遍历逻辑能服务不同的行为，效应关系保留在签名中。

## 练习

若用 `visit(n -> println(n))` 替换整个 `run`，此时 `ef` 是什么？结果怎样变化？

[官方：Effect Polymorphism](https://doc.flix.dev/effect-polymorphism.html)
