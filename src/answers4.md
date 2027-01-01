# 第四篇答案：集合与数据处理

## 37 首项可能缺席

```flix
def firstPrice(xs: List[Int32]): Option[Int32] = match xs {
    case Nil => None
    case x :: _ => Some(x)
}
def show(xs: List[Int32]): String = match firstPrice(xs) {
    case Some(p) => "${p}"
    case None => "空表"
}
def main(): Unit \ IO =
    println(show(List#{0}));
    println(show(Nil))
```
```text
0
空表
```

`x :: _` 只要求至少有一项，尾部的具体内容可以忽略。

## 38 加价后打印

```flix
def main(): Unit \ IO =
    let prices = List#{30, 20, 10};
    foreach (p <- prices) println(p + 2);
    match prices {
        case Nil => println("空表")
        case first :: _ => println(first)
    }
```
```text
32
22
12
30
```

打印 `p + 2` 没有重写原列表，所以第一项仍为 30。

## 39 映射为布尔值

```flix
def main(): Unit \ IO =
    let flags = List.map(p -> p >= 40, List#{20, 40, 60});
    foreach (flag <- flags) println(flag)
```
```text
false
true
true
```

第三项结果与第二项相同，两项都保留。

## 40 先筛选再展示

```flix
def main(): Unit \ IO =
    let labels = List#{0, 40, -1, 20}
        |> List.filter(p -> p > 0)
        |> List.map(p -> "票价 ${p}");
    foreach (s <- labels) println(s)
```
```text
票价 40
票价 20
```

管道中途仍为整数列表，最后才变为字符串列表。

## 41 双重累计

```flix
def add(acc: (Int32, Int32), p: Int32): (Int32, Int32) =
    let (sum, count) = acc;
    (sum + p, count + 1)
def main(): Unit \ IO =
    let (money, tickets) = List.foldLeft(add, (0, 0), List#{30, 0, 20});
    println(money);
    println(tickets)
```
```text
50
3
```

经过第二项后是 `(30, 2)`。零金额不会阻止张数增长。

## 42 筛掉反向组合

```flix
def main(): Unit \ IO =
    let nums = List#{1, 2, 3};
    let pairs = forM (x <- nums; y <- nums; if x < y) yield "${x}-${y}";
    foreach (p <- pairs) println(p)
```
```text
1-2
1-3
2-3
```

`2-1` 也会成为候选，但 2 小于 1 为假。

## 43 合并两处记录

```flix
def main(): Unit \ IO =
    let all = Set.union(Set#{"A1", "A2"}, Set#{"A2", "B1"});
    println(Set.size(all));
    println(Set.memberOf("B2", all))
```
```text
3
false
```

两处都有 A2，合并时只计一次。

## 44 保存两个版本

```flix
def adult(prices: Map[String, Int32]): String = match Map.get("成人", prices) {
    case Some(p) => "${p}"
    case None => "无价格"
}
def main(): Unit \ IO =
    let old = Map#{"成人" => 40};
    let current = Map.insert("成人", 45, old);
    println(adult(old));
    println(adult(current))
```
```text
40
45
```

查询逻辑一致，传入的映射版本不同。

## 45 区域内排序

```flix
def minimum(xs: List[Int32]): Option[Int32] = region rc {
    let work = List.toArray(rc, xs);
    Array.sort(work);
    match Array.toList(work) {
        case Nil => None
        case x :: _ => Some(x)
    }
}
def show(xs: List[Int32]): String = match minimum(xs) {
    case None => "空表"
    case Some(n) => "${n}"
}
def main(): Unit \ IO =
    println(show(Nil));
    println(show(List#{40, 10, 25}))
```
```text
空表
10
```

离开区域的是 `Option[Int32]`。若只为求最小值，直接遍历即可省去排序。

## 46 库存检查

```flix
def main(): Unit \ IO = region rc {
    let seats = Array#{0, 3} @ rc;
    let count = 2;
    let left = Array.get(1, seats);
    if (count > 0 and count <= left)
        Array.put(left - count, 1, seats)
    else
        ();
    println(Array.get(0, seats));
    println(Array.get(1, seats))
}
```
```text
0
1
```

改成 4 时走 `else`，`()` 表示不执行写入，两个格子仍为 0 和 3。
