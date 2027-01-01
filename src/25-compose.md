# 函数组合

## 写法

`f >> g` 得到一个新函数，等价于 `x -> g(f(x))`。中间的类型必须对得上：`f` 的结果能交给 `g`。

```flix
def half(n: Int32): Int32 = n / 2
def fee(n: Int32): Int32 = n + 2

def main(): Unit \ IO =
    let settle = half >> fee;
    println(settle(30));
    println(settle(50))
```
```text
17
27
```

创建 `settle` 时没有票价参与。它保存了先减半再加 2 的顺序。传入 30 时经过 15 得到 17；传入 50 时经过 25 得到 27。两笔订单复用同一个组合。

对照上一章，`30 |> half |> fee` 此刻已经算出整数；`half >> fee` 仍是函数。判断该用哪个运算符，可以先看最左边写的是原始输入还是处理规则。

**易错**：`fee >> half` 类型相同，但顺序变了。以 30 为例，先加 2 再减半得到 16。

**小结**：管道适合追踪一笔输入，组合适合保存一套处理步骤。

## 练习

把 `half` 和判断金额是否至少为 20 的函数组合。标出新函数类型，输入 39、40。

[官方：Function Composition](https://doc.flix.dev/functions.html)
