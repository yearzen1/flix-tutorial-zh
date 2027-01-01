# 第五篇答案：高级特性

## 47 公开结算入口

```flix
use Counter.due

mod Counter {
    def discount(n: Int32): Int32 = if (n >= 60) 5 else 0
    pub def due(n: Int32): Int32 = n - discount(n)
}

def main(): Unit \ IO =
    println(due(59));
    println(due(60))
```
```text
59
55
```

`use` 把已公开的 `due` 引入当前作用域。内部的 `discount` 只需要在 `Counter` 中使用。

## 48 为布尔值实现标签

```flix
trait Tag[t] {
    pub def label(x: t): String
}
instance Tag[Bool] {
    pub def label(x: Bool): String =
        if (x) "已支付" else "待支付"
}
def main(): Unit \ IO =
    println(Tag.label(true));
    println(Tag.label(false))
```
```text
已支付
待支付
```

先由参数类型 `Bool` 选择实例，再由实际的真假值选择文本。两次选择发生在不同层面。

## 49 泛型成员查询

```flix
def contains(x: a, s: Set[a]): Bool with Order[a] =
    Set.memberOf(x, s)

def main(): Unit \ IO =
    println(contains(3, Set#{1, 3}));
    println(contains("B2", Set#{"A1", "A2"}))
```
```text
true
false
```

`Set.memberOf` 需要能为元素排序。泛型函数把同一个要求交给它的调用者，整数和字符串都有对应实例。

## 50 有条件地打印

```flix
def maybeLog(enabled: Bool, n: Int32): Int32 \ IO =
    if (enabled) println("记录 ${n}") else ();
    n

def main(): Unit \ IO =
    println(maybeLog(false, 3));
    println(maybeLog(true, 5))
```
```text
3
记录 5
5
```

`if` 两个分支都返回 `Unit`，随后 `n` 决定函数的返回值。关闭日志时仍会执行外层打印。

## 51 重复调用有副作用的函数

```flix
def applyTwice(f: Int32 -> Int32 \ ef, n: Int32): Int32 \ ef =
    f(f(n))
def logged(n: Int32): Int32 \ IO =
    println("输入 ${n}");
    n + 1
def main(): Unit \ IO = println(applyTwice(logged, 5))
```
```text
输入 5
输入 6
7
```

两次调用都需要 `IO`。效果集合描述可能出现的效果种类，无法从集合中读出打印的次数。

## 52 按金额回复请求

```flix
eff Coupon {
    def discount(price: Int32): Int32
}
def settle(price: Int32): Int32 \ Coupon =
    price - Coupon.discount(price)
def main(): Unit \ IO =
    run {
        println(settle(59));
        println(settle(60))
    } with handler Coupon {
        def discount(price, resume) =
            resume(if (price >= 60) 5 else 0)
    }
```
```text
59
55
```

处理器收到 59 时把 0 传给 `resume`，收到 60 时传入 5。最终减法依旧由调用点执行。

## 53 通过区域固定顺序

```flix
def main(): Unit \ IO =
    region first {
        spawn println("打印") @ first;
        ()
    };
    region second {
        spawn println("装袋") @ second;
        ()
    };
    println("交付")
```
```text
打印
装袋
交付
```

第一个区域结束前打印必已完成。第二个区域随后才创建，所以两项工作不能重叠。若只做这三个动作，顺序写三次打印更简单；此处用来观察等待边界。

## 54 接收两个金额

```flix
def main(): Unit \ { Chan, NonDet, IO } = region rc {
    let (tx, rx) = Channel.unbuffered();
    spawn Channel.send(30, tx) @ rc;
    spawn Channel.send(40, tx) @ rc;
    let a = Channel.recv(rx);
    let b = Channel.recv(rx);
    println(a + b)
}
```
```text
70
```

两个发送者都能先到。加法交换两个输入仍得到 70。换成 `a - b`，可能观察到两个不同的结果。

## 55 场次和座位一起查询

```flix
def sold(showId: Int32, seat: Int32): Bool =
    let facts = inject Set#{(1, 7), (2, 8)} into Sold/2;
    let hits = query facts select true from Sold(showId, seat);
    not Vector.isEmpty(hits)
def main(): Unit \ IO =
    println(sold(1, 7));
    println(sold(1, 8))
```
```text
true
false
```

关系中出现过 8 号座位，但那一行的场次为 2。两个条件必须在同一条事实中成立。

## 56 环路中的可达关系

```flix
def reachable(src: Int32, dst: Int32): Bool =
    let facts = inject Set#{(1, 2), (2, 3), (3, 1)} into Link/2;
    let rules = #{
        Reach(x, y) :- Link(x, y).
        Reach(x, z) :- Reach(x, y), Link(y, z).
    };
    let hits = query facts, rules select true from Reach(src, dst);
    not Vector.isEmpty(hits)
def main(): Unit \ IO =
    println(reachable(1, 1));
    println(reachable(1, 4))
```
```text
true
false
```

由 1 到 2，再到 3，最后回到 1，路径长度为三。这个规则要求至少走一条边；若删除 `(3, 1)`，第一行也将为假。4 没出现在任何通道中。

## 57 两段路径

```flix
import java.io.File

def main(): Unit \ IO =
    let file = new File("archive", "orders.csv");
    println(file.getParent());
    println(file.getName())
```
```text
archive
orders.csv
```

这里明确给出了父路径，因此能读到 `archive`。分开检查避免了完整路径在 Windows 和其他系统上分隔符不同的问题。

## 58 一份可核对的账本

先写三个字段。下面的 `type alias` 只给已有记录类型取一个短名字，便于在参数和返回位置重复使用。把所有 `Ledger` 换成等号右边的记录类型，含义不变。

```flix
type alias Ledger = { money = Int32, accepted = Int32, rejected = Int32 }

def quote(n: Int32): Result[String, Int32] =
    if (n < 1 or n > 6) Err("数量无效")
    else {
        let raw = n * 30;
        Ok(if (raw >= 60) raw - 5 else raw)
    }

def addOrder(acc: Ledger, item: Result[String, Int32]): Ledger =
    match item {
        case Ok(p) =>
            { money = acc#money + p, accepted = acc#accepted + 1 | acc }
        case Err(_) =>
            { rejected = acc#rejected + 1 | acc }
    }

def report(orders: List[Int32]): Unit \ IO =
    let start = { money = 0, accepted = 0, rejected = 0 };
    let r = orders |> List.map(quote) |> List.foldLeft(addOrder, start);
    println("收入 ${r#money} 元，成功 ${r#accepted} 笔，拒单 ${r#rejected} 笔");
    println(r#accepted + r#rejected == List.length(orders))

def main(): Unit \ IO =
    report(List#{1, 2, 6, 7, 0});
    report(Nil)
```
```text
收入 260 元，成功 3 笔，拒单 2 笔
true
收入 0 元，成功 0 笔，拒单 0 笔
true
```

三笔有效订单分别收入 30、55、175 元。无效的 7 和 0 各增加一次拒单计数。每次处理恰好有一个计数器加 1，所以两个计数的和始终等于已经处理的订单数。空表直接交出初始账本，也满足这个条件。

最后两次 `true` 只检查了订单有没有被遗漏。若把优惠金额错写成 6 元，数量检查仍会通过。因此还要单独核对第一行的 260 元。两个检查分别保护两条不同的业务要求。

[延伸阅读：类型别名](https://doc.flix.dev/type-aliases.html)
