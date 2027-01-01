# 定义与调用

## 写法

`def double(x: Int32): Int32 = x * 2` 定义函数；`double(4)` 调用函数。定义时，冒号把参数名和类型分开；右括号之后的冒号引出整个调用的结果类型。

```flix
def double(x: Int32): Int32 = x * 2

def main(): Unit \ IO =
    let seats = double(4);
    println(double(seats))
```
```text
16
```

在第一处调用，把 `x * 2` 中的 `x` 换成 4，得到 8。`seats` 保存这个值。第二处调用给 `x` 一个新的值 8，所以得到 16。两次调用的 `x` 各自有效。

删掉中间名字，可以写成 `println(double(double(4)))`。由内向外读括号，最里面的 `double(4)` 先交出 8，外面才有数可乘。

**易错**：在 `main` 里直接写 `println(x)`。`x` 只在 `double` 的函数体内可见。若要在入口继续使用结果，像示例一样绑定它。

**小结**：定义给出规则，调用给出本次输入。一次调用求出的值可以直接充当另一次调用的参数。

## 练习

定义 `next`，让输入增加 1。用嵌套调用从 9 得到 11。只写一处加法。

[官方：函数定义](https://doc.flix.dev/functions.html)
