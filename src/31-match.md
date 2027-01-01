# 模式匹配

## 写法

`match 要检查的值 { case 模式 => 结果 }`。从上往下试，每个 `case` 提供一个模式，第一条匹配成功的分支产生结果。

```flix
enum Ticket { case Adult, case Child }

def fare(ticket: Ticket): Int32 = match ticket {
    case Ticket.Adult => 40
    case Ticket.Child => 20
}

def main(): Unit \ IO =
    println(fare(Ticket.Child) + fare(Ticket.Adult))
```
```text
60
```

第一次调用中，成人票模式不匹配，继续到第二行，取得 20。第二次调用第一行就成功，取得 40。两次调用的结果能相加，因为两条分支都交出 `Int32`。

试着删掉成人分支。即使只在入口调用儿童票，`fare` 的参数类型仍允许成人票。编译器会检查所有合法输入是否有去处，这叫穷尽性（exhaustiveness）。

**易错**：用 `case _ => 20` 表示儿童票。下划线接受所有尚未匹配的值。以后加入老年票时，它也会得到 20，编译器不会再提醒补规则。

**小结**：封闭票种适合逐项列出。如果确实要求所有其余输入采用同一规则，再用通配符。

## 练习

为成人、儿童和老年三类票分别定价 40、20、25。打印两张老年票加一张儿童票的总价。

[官方：Pattern Matching](https://doc.flix.dev/pattern-matching.html)
