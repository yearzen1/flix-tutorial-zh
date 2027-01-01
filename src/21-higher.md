# 高阶函数

## 写法

`def apply(f: Int32 -> Int32, x: Int32): Int32 = f(x)`

第一个参数位置要求一个函数。能接收函数或返回函数的函数叫高阶函数（higher-order function）。先练接收的情形。

```flix
def twice(f: Int32 -> Int32, x: Int32): Int32 =
    f(f(x))

def main(): Unit \ IO =
    println(twice(n -> n + 3, 10));
    println(twice(n -> n * 2, 10))
```
```text
16
40
```

`twice` 只决定调用次数。第一行的 `f` 是加 3，内层调用从 10 到 13，外层从 13 到 16。第二行的 `f` 是翻倍，路径变成 10、20、40。

为什么把 `f` 写成 `Int32 -> Int32`？看内外两次调用的连接处。内层的结果必须能再次作为外层的输入。若把返回类型改为 `Bool`，第二次就没有整数可用了。

**易错**：把 `twice(n -> n + 3, 10)` 误读成 `2 * (10 + 3)`。拿笔写出两个连续的调用，就能看出差别。

**小结**：高阶函数可以把共用的执行顺序和每次不同的计算规则分开。

## 练习

写 `afterFee(f, price)`，先执行 `f`，再加 2 元。对 30 元先打半价再收费，为什么与先收费再打半价不同？

[官方：Higher-Order Functions](https://doc.flix.dev/functions.html)
