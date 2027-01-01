# 消除请求与剩余效应

## 写法

`def supply(f: Unit -> a \ ef): a \ (ef - Ask)` 表示包装函数会处理 `Ask`，其余效应仍由外层负责。

```flix
eff Ask { def read(): Int32 }
def supply(f: Unit -> a \ ef): a \ (ef - Ask) =
    run { f() } with handler Ask {
        def read(_, k) = k(8)
    }
def pureValue(): Int32 = supply(() -> Ask.read() + 1)
def main(): Unit \ IO =
    println(pureValue());
    supply(() -> println(Ask.read()))
```
```text
9
8
```

第一次代入 `ef = {Ask}`，减去 `Ask` 后为空，因此 `pureValue` 可以声明纯。第二次代入 `{Ask, IO}`，剩下 `IO`，所以第二行打印仍然发生。

**易错**：只在签名中写减法，函数体仍直接执行 `f()`。差集说明对外承诺，实际消除要靠 `run` 与处理器。若处理器自身还要打印，则还要加上它带来的 `IO`。

**小结**：输入位置的排除限制回调；输出位置的差集可以表达内部已承担的责任。

## 练习

把 `pureValue` 内的回调改成 `() -> 9`。此时空集减 `Ask` 还剩什么？

[官方：集合差与效应变量](https://doc.flix.dev/effect-polymorphism.html)
