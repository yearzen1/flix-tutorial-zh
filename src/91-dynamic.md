# 动态作用域

## 写法

`run { f() } with handler …` 在执行 `f()` 的这段时间内提供解释。即使请求写在文件开头，也可以由调用时安装的处理器回答。

```flix
eff Venue { def name(): String }
def label(): String \ Venue = "影院：${Venue.name()}"
def at(site: String): String =
    run { label() } with handler Venue {
        def name(_, k) = k(site)
    }
def main(): Unit \ IO =
    println(at("北站"));
    println(at("南站"))
```
```text
影院：北站
影院：南站
```

`label` 的定义在两次调用之间完全不变。请求发生时，沿当前执行路径寻找对应处理器。这就是本例的动态作用域。处理器体内部的 `site` 又遵守普通词法作用域，来自 `at` 的参数。

**易错**：在 `label` 内直接使用 `site`。可以沿调用路径找到处理器，并不意味着可以读取调用者的局部变量。

**小结**：普通名字看定义位置，效应请求看执行时经过的处理边界。

## 练习

将 `label` 包在另一个 `def card(): String \ Venue = label()` 中并由 `at` 调用。处理器还找得到吗？

[官方：Dynamic Scope](https://doc.flix.dev/effects-and-handlers.html)
