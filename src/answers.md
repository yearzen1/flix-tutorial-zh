# 第一篇答案：基础语法

先对照输出，再看写法。若结果相同但写法不同，可以换一组输入，尤其要试刚好达到门槛的情况。

## 01 入口与返回值

```flix
def main(): Unit \ IO =
    println(7)
```

```text
7
```

改动的是打印函数收到的参数。打印完成后仍返回 `()`，所以第一行保持 `Unit`。

## 02 打印一段看起来像代码的文字

```flix
def main(): Unit \ IO =
    println("println(42)")
```

```text
println(42)
```

外层括号表示调用。内层的左右括号都在双引号里，只是需要显示的两个字符。

## 03 网址里的斜杠

```flix
def main(): Unit \ IO =
    println("https://play.flix.dev/") // 练习地址
```

```text
https://play.flix.dev/
```

扫描到 `https:` 后，字符串还没结束。只有右括号后的双斜杠才开始注释。

## 04 服务费与优惠券

```flix
def main(): Unit \ IO =
    println(3 * (28 + 2) - 6)
```

```text
84
```

每张票含服务费 30 元，三张合计 90 元。若写成 `3 * (28 + 2 - 6)`，每张都用一张券，算出的 72 元比正确结果少 12 元。

## 05 给计算过程命名

```flix
def main(): Unit \ IO =
    let price = 35;
    let count = 3;
    let subtotal = price * count;
    let total = subtotal - 10;
    println(total)
```

```text
95
```

`subtotal` 的右侧第一次同时读取两个名字。随后 `total` 只需读取已经算好的 105。

## 06 整数后缀

```flix
def main(): Unit \ IO =
    println(12i64 * 80i64)
```

```text
960
```

两个操作数都是 `Int64`。打印时显示十进制数值，源码中的类型后缀不会出现。

## 07 推断与约束

```flix
def main(): Unit \ IO =
    let seats: Int64 = 80i64;
    let shows = 12i64;
    let capacity: Int64 = seats * shows;
    println(capacity)
```

```text
960
```

`shows` 省略了冒号和类型名，字面量的后缀仍然提供类型信息。若只写 `12`，它是 `Int32`，与左操作数的 `Int64` 不匹配。

## 08 转义与换行

```flix
def main(): Unit \ IO =
    println("座位 \"A12\"\n请入场")
```

```text
座位 "A12"
请入场
```

两个 `\"` 分别写出座位号两侧的引号。中间的 `\n` 在字符串内部换行，`println` 最后再换一次行。

## 09 插值与金额

```flix
def main(): Unit \ IO =
    let subtotal = 2 * 35;
    let total = subtotal - 8;
    println("原价 ${subtotal} 元，实付 ${total} 元")
```

```text
原价 70 元，实付 62 元
```

先算出两个整数，最后才转换为展示文本。如果票价改变，只需修改小计的计算。

## 10 排除退款

```flix
def main(): Unit \ IO =
    let member = false;
    let subtotal = 60;
    let refunded = true;
    let qualified = member or (subtotal >= 60);
    println(qualified and (not refunded))
```

```text
false
```

金额恰好满 60，`qualified` 为真。退款使 `not refunded` 为假。把 `refunded` 改为 `false` 后，两个条件都为真，输出 `true`。

## 11 检查门槛

```flix
def main(): Unit \ IO =
    let subtotal = 100;
    let discount = if (subtotal >= 100) 15 else 0;
    println(subtotal - discount)
```

```text
85
```

| 小计 | 优惠 | 应付 |
|---|---|---|
| 99 | 0 | 99 |
| 100 | 15 | 85 |
| 101 | 15 | 86 |

101 同时满足 `> 100` 和 `>= 100`。只有刚好 100 时，这两个判断才会得出不同的结果。

## 12 两个独立的作用域

```flix
def main(): Unit \ IO =
    let subtotal = 80;
    let member = false;
    let total = if (member) {
        let discount = 8;
        subtotal - discount
    } else {
        let discount = 2;
        subtotal - discount
    };
    println(total)
```

```text
78
```

两个分支各自拥有一个 `discount`。从第二个分支看不到第一个分支的绑定，所以这里没有遮蔽。两个分支都能读取外层的 `subtotal`。

## 13 把资格判断留在块内

```flix
def main(): Unit \ IO =
    let price = 30;
    let count = 3;
    let member = true;
    let subtotal = price * count;
    let discount = {
        let eligible = member and (subtotal >= 90);
        if (eligible) 12 else 0
    };
    let total = subtotal - discount;
    println("小计：${subtotal} 元");
    println("优惠：${discount} 元");
    println("应付：${total} 元")
```

```text
小计：90 元
优惠：12 元
应付：78 元
```

块内最后的 `if` 交出 12；`eligible` 的作用域到此结束。改成非会员时，小计仍为 90 元，优惠变为 0 元，应付 90 元。三次打印都是外界能观察到的动作。`main` 最终仍返回 `()`。

如果你能分别指出 `eligible`、`discount`、`main()` 的类型（`Bool`、`Int32`、`Unit`），就已经能沿着一段程序追踪值和类型了。
