# 类型与效应

## 写法

把 `def f(): Int32 \ Ask` 分成两栏：左边是完成时得到的整数，右边是运行时可能出现的请求。

```flix
eff Ask { def count(): Int32 }
def double(): Int32 \ Ask = Ask.count() * 2
def main(): Unit \ IO =
    let n = run { double() } with handler Ask {
        def count(_, k) = k(4)
    };
    println(n)
```
```text
8
```

这里把恢复函数简写成 `k`。`count()` 等待一个整数；`double()` 把它翻倍。`run` 找到了回答该请求的方法，因此外部只需要为打印声明 `IO`。

**易错**：在 `k` 中传 `"4"`。即使最终只是展示文字，现场等待的仍然是能做乘法的整数。

**小结**：返回类型约束交出的值，效应标注约束取得值的过程。两栏要分别核对。

## 练习

把乘法换成 `Ask.count() > 2`。哪些类型要改？请求本身的类型变吗？

[官方：Effect System](https://doc.flix.dev/effect-system.html)
