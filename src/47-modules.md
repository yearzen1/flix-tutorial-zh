# 模块与可见性

## 写法

`mod 名字 { … }` 把一组定义放进同一个命名空间。`pub def` 允许外部调用一个函数；普通 `def` 留给模块内部使用。先在单个文件中观察边界。

```flix
mod BoxOffice {
    def fee(n: Int32): Int32 = n * 2
    pub def total(n: Int32): Int32 = n * 30 + fee(n)
}

def main(): Unit \ IO =
    println(BoxOffice.total(3))
```
```text
96
```

从入口读：点号前面的 `BoxOffice` 找到模块，点号后面的 `total` 找到公开函数。传入 3，模块内部计算票价 90，再调用同一模块里的 `fee` 得到 6。

如果外部只需要最终报价，把服务费规则留在内部，以后从每张收费改成按订单收费，调用者仍然可以写 `BoxOffice.total(3)`。

还可以在文件开头写 `use BoxOffice.total`，让后面的 `main` 直接用 `total(3)`。`use` 只缩短引用路径，不会改变可见性。

**易错**：从 `main` 调用 `BoxOffice.fee(3)`。即使知道完整路径，这个内部函数也没有 `pub`。先决定外部确实需要哪个操作，再开放相应函数。

**小结**：模块限定名字属于哪里，`pub` 决定哪些定义可以从外部使用。

## 练习

新建 `Counter` 模块，保留内部函数 `discount`，满 60 减 5。对外提供 `due`。用 `use` 缩短调用，测试 59 和 60。

[官方：声明模块](https://doc.flix.dev/declaring-modules.html) · [引用模块成员](https://doc.flix.dev/using-modules.html)
