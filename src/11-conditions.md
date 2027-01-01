# 条件表达式

## 写法

```plain
if (条件) 成立时的值 else 不成立时的值
```

先把整个 `if` 当作一个空位。条件的类型必须是 `Bool`。为真时求第一个分支的值，为假时求第二个分支的值。选中的结果填回这个空位。

从最短的形式开始：`if (true) 5 else 0` 得到 `5`。把 `true` 换成上一章算出的 `eligible`，就能让资格判断决定优惠金额。

## 先决定减多少，再做一次减法

```flix
def main(): Unit \ IO =
    let subtotal = 60;
    let member = true;
    let eligible = member and (subtotal >= 60);
    let discount = if (eligible) 5 else 0;
    println(subtotal - discount)
```

```text
55
```

前两个名字是本次输入。第三行先得出 `true`。第四行可以分三步在纸上化简：

```plain
let discount = if (eligible) 5 else 0;
let discount = if (true) 5 else 0;
let discount = 5;
```

最后只剩 `60 - 5`。如果把 `member` 改为 `false`，第四行就相当于 `let discount = 0;`。后续代码沿用同一个公式。

如果你写过 Java 的 `eligible ? 5 : 0`，这里的 `if` 在表达式中可以占据相同的位置。Flix 也允许把分支换行写，下一章会用花括号把多行分支围起来。

## 易错：只考虑会执行的分支

试读 `if (eligible) 5 else "无优惠"`。当会员满足条件时，看起来可以顺利减去 5。但编译器要为整个表达式确定一种一致的类型。一个分支是 `Int32`，另一个是 `String`，这样的组合无法通过类型检查。

即使你把条件写死为 `true`，另一个分支也要符合类型要求。要参与减法，就用 `0` 表示没有优惠。需要显示「无优惠」时，再用另一个两边都返回字符串的条件表达式。

**小结**：给 `if` 左边加上 `let 名字 =`，通常就能看清两个分支应该交出怎样的值。

## 练习

售票规则改为满 100 减 15，否则减 0。写一个绑定优惠金额的程序，分别代入 99、100、101。先预测三种应付金额，再运行。为什么只测 101 发现不了 `>` 和 `>=` 的差别？

查阅：[If-Then-Else](https://doc.flix.dev/if-then-else.html)
