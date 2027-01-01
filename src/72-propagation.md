# 效应传播与处理边界

## 写法

在调用链中间插入 `run { … } with handler …`。先读内层需要什么，再读外层还承担什么。

```flix
eff Fee { def read(): Int32 }
def single(): Int32 \ Fee = 30 + Fee.read()
def pair(): Int32 \ Fee = 2 * single()
def fixed(): Int32 =
    run { pair() } with handler Fee {
        def read(_, k) = k(2)
    }
def main(): Unit \ IO = println(fixed())
```
```text
64
```

`single` 请求 2，算出 32，`pair` 接着翻倍。`pair` 自己没有写 `Fee.read()`，仍要声明依赖。`fixed` 在内部给出固定回答，无需外界再次处理，所以能保持纯签名。

**易错**：误以为声明 `\ Fee` 就提供了一个默认费率。标注只把需求告诉调用者，回答来自处理器。

**小结**：向外传播到哪里，取决于请求在哪里被解释。

## 练习

把 `fixed` 里的计算从 `pair()` 换成 `single()`，删去未用的 `pair`。`fixed` 的签名需要改吗？

[官方：效应与处理器](https://doc.flix.dev/effects-and-handlers.html)
