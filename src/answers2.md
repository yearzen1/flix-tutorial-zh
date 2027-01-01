# 第二篇答案：函数式编程

## 14 边界订单

```flix
def due(amount: Int32): Int32 =
    if (amount >= 65) amount - 8 else amount
def main(): Unit \ IO =
    println(due(64));
    println(due(65))
```
```text
64
57
```

65 恰好满足门槛，贵 1 元却多减 8 元，实际少付 7 元。

## 15 两次调用

```flix
def next(n: Int32): Int32 = n + 1
def main(): Unit \ IO = println(next(next(9)))
```
```text
11
```

内层交出 10，外层再加 1。

## 16 剩余座位

```flix
def remaining(capacity: Int32, sold: Int32): Int32 =
    let left = capacity - sold;
    if (left < 0) 0 else left
def main(): Unit \ IO =
    println(remaining(80, 78));
    println(remaining(80, 81))
```
```text
2
0
```

第二次差值为负，显示时按 0 处理。若还需要追查超售，应另外保留差值。

## 17 有参数的动作

```flix
def showSeat(seat: String): Unit \ IO = println("座位 ${seat}")
def main(): Unit \ IO = showSeat("A3")
```
```text
座位 A3
```

最后的调用已经返回 `Unit`。

## 18 先记录后返回

```flix
def loggedFee(n: Int32): Int32 \ IO =
    println(n);
    n * 2
def main(): Unit \ IO = println(loggedFee(3))
```
```text
3
6
```

外层打印需要先得到参数，所以先看到内层的 3。

## 19 两个参数的函数类型

```flix
def change(paid: Int32, price: Int32): Int32 = paid - price
def main(): Unit \ IO =
    let calc: (Int32, Int32) -> Int32 = change;
    println(calc(50, 32))
```
```text
18
```

等号右边直接使用函数名，直到下一行才传入两笔金额。

## 20 两参数 Lambda

```flix
def main(): Unit \ IO =
    let pay: (Int32, Int32) -> Int32 = (price, cut) -> price - cut;
    println(pay(70, 8))
```
```text
62
```

两对括号位置相同，左边列类型，右边列名字。

## 21 先后顺序

```flix
def afterFee(f: Int32 -> Int32, price: Int32): Int32 = f(price) + 2
def main(): Unit \ IO = println(afterFee(n -> n / 2, 30))
```
```text
17
```

15 加 2 得 17。先收费则连服务费也打折，32 的一半是 16。

## 22 保留门槛

```flix
def atLeast(limit: Int32): Int32 -> Bool = n -> n >= limit
def main(): Unit \ IO =
    let check = atLeast(80);
    println(check(79));
    println(check(80))
```
```text
false
true
```

两次调用共用同一个 `limit`。

## 23 先固定单价

```flix
def cost(price: Int32, count: Int32): Int32 = price * count
def main(): Unit \ IO =
    let standard = cost(25);
    println(standard(2));
    println(standard(4))
```
```text
50
100
```

`standard` 还需要一个参数，表示张数。

## 24 两条管道

```flix
def half(n: Int32): Int32 = n / 2
def fee(n: Int32): Int32 = n + 2
def main(): Unit \ IO =
    30 |> half |> fee |> println;
    30 |> fee |> half |> println
```
```text
17
16
```

第一条管道的中间值为 15，第二条为 32。

## 25 组合后的返回类型

```flix
def half(n: Int32): Int32 = n / 2
def enough(n: Int32): Bool = n >= 20
def main(): Unit \ IO =
    let check: Int32 -> Bool = half >> enough;
    println(check(39));
    println(check(40))
```
```text
false
true
```

最终类型由 `enough` 的结果决定。整数减半后分别是 19 和 20。

## 26 空乘积

```flix
def product(n: Int32, acc: Int32): Int32 =
    if (n == 0) acc else product(n - 1, acc * n)
def main(): Unit \ IO =
    println(product(0, 1));
    println(product(4, 1))
```
```text
1
24
```

初值取乘法的单位元 1。若从 0 开始，后面乘任何整数都只会得到 0。
