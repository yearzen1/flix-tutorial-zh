# 读懂函数类型

## 写法

`Int32 -> Bool` 从左向右读：“接收一个整数，交出一个布尔值”。`(Int32, Int32) -> Int32` 表示接收两个整数的函数。

```flix
def full(sold: Int32): Bool = sold >= 80

def main(): Unit \ IO =
    let check: Int32 -> Bool = full;
    println(check(79));
    println(check(80))
```
```text
false
true
```

`full` 已经有一个参数和一个结果类型，把这两部分用箭头连起来就得到 `check` 的类型。等号右边没有括号，这一行只把函数交给另一个名字。到下一行写出 `check(79)` 时，才执行比较。

把 `full` 想成一个可传递的值，就能理解为什么它能像整数一样放在 `let` 右边。区别在于使用方式：对整数可以做加法，对函数可以传入参数。

**易错**：写成 `let check: Int32 -> Bool = full(80);`。右边已经得到 `true`，无法再给它传入 79。

**小结**：名字 `full` 和调用 `full(80)` 的类型分别是函数类型和 `Bool`。

## 练习

把两参数函数 `change` 绑定到 `calc`，显式标注 `calc` 的类型，再用它计算 50 元买 32 元的票应找多少钱。

[官方：Function Type Syntax](https://doc.flix.dev/functions.html)
