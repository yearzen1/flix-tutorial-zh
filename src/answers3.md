# 第三篇答案：类型建模

## 27 取二元组的后项

```flix
def ticket(): (String, Int32) = ("B2", 35)
def main(): Unit \ IO = println(snd(ticket()))
```
```text
35
```

`snd` 选择第二项，因此返回类型是 `Int32`。

## 28 嵌套解构

```flix
def main(): Unit \ IO =
    let (_, (price, cut)) = ("A1", (30, 5));
    println(price - cut)
```
```text
25
```

外层第二项本身是二元组，左边也要保留第二层括号。

## 29 扩展和更新

```flix
def main(): Unit \ IO =
    let seat = { seat = "A1" };
    let before = { +paid = false | seat };
    let after = { paid = true | before };
    println(before#paid);
    println(after#paid)
```
```text
false
true
```

第一次新增字段要写 `+`，第二次已有字段只更新值。

## 30 增加合法选项

```flix
enum Ticket { case Adult, case Child, case Senior }
def issue(): Ticket = Ticket.Senior
def main(): Unit \ IO =
    let child = match issue() {
        case Ticket.Adult => false
        case Ticket.Child => true
        case Ticket.Senior => false
    };
    println(child)
```
```text
false
```

发放的票种变化了，判断儿童票的标准仍然不变。

## 31 分支定价

```flix
enum Ticket { case Adult, case Child, case Senior }
def fare(t: Ticket): Int32 = match t {
    case Ticket.Adult => 40
    case Ticket.Child => 20
    case Ticket.Senior => 25
}
def main(): Unit \ IO =
    println(2 * fare(Ticket.Senior) + fare(Ticket.Child))
```
```text
70
```

乘法在调用完成后作用于整数票价。

## 32 同时取出两个数

```flix
enum Price { case Free, case Paid(Int32), case Discounted(Int32, Int32) }
def amount(p: Price): Int32 = match p {
    case Price.Free => 0
    case Price.Paid(n) => n
    case Price.Discounted(n, cut) => n - cut
}
def main(): Unit \ IO = println(amount(Price.Discounted(50, 8)))
```
```text
42
```

只在折扣票分支需要 `cut`，其他构造器无需提供它。

## 33 交换类型位置

```flix
def swapPair(pair: (a, b)): (b, a) =
    let (x, y) = pair;
    (y, x)
def main(): Unit \ IO =
    let result = swapPair(("C7", 12));
    println(fst(result));
    println(snd(result))
```
```text
12
C7
```

参数和结果都是二元组，但两个类型变量的位置发生交换。

## 34 保留缺失

```flix
def discounted(p: Option[Int32]): Option[Int32] = match p {
    case Some(n) => Some(n - 5)
    case None => None
}
def show(p: Option[Int32]): String = match discounted(p) {
    case Some(n) => "${n}"
    case None => "未知"
}
def main(): Unit \ IO =
    println(show(Some(40)));
    println(show(None))
```
```text
35
未知
```

减价函数只改变已有金额；缺失值直到显示时才变成文字。

## 35 检查两个边界

```flix
def check(n: Int32): Result[String, Int32] =
    if (n < 1) Err("至少一张")
    else if (n > 6) Err("最多六张")
    else Ok(n)
def show(n: Int32): String = match check(n) {
    case Ok(count) => "${count} 张"
    case Err(msg) => msg
}
def main(): Unit \ IO =
    println(show(0));
    println(show(6));
    println(show(7))
```
```text
至少一张
6 张
最多六张
```

6 恰好合法，因此上限错误条件必须写成 `> 6`。

## 36 按叶子计数

```flix
enum Pack { case Single(Int32), case Pair(Pack, Pack) }
def count(p: Pack): Int32 = match p {
    case Pack.Single(_) => 1
    case Pack.Pair(l, r) => count(l) + count(r)
}
def main(): Unit \ IO =
    let family = Pack.Pair(Pack.Single(40), Pack.Single(20));
    println(count(Pack.Pair(family, Pack.Single(0))))
```
```text
3
```

单张票一律贡献 1。通配符明确说明票价对计数没有影响。
