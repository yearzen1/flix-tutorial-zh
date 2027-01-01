# 布尔值与逻辑运算

## 写法

```plain
数值 >= 门槛
条件一 and 条件二
条件一 or 条件二
not 条件
```

先单独看第一行。`60 >= 50` 是一个表达式，结果为 `true`。把 `60` 换成 `40`，结果变为 `false`。这两个值构成 `Bool` 类型。

| 想问的问题 | 写法 |
|---|---|
| 两个值相等吗？不同吗？ | `a == b`、`a != b` |
| 比门槛高吗？低吗？ | `a > b`、`a < b` |
| 达到下限了吗？有没有超过上限？ | `a >= low`、`a <= high` |

最后一个 `a <= high` 问的是「是否在上限以内」。写规则时要把等于门槛的情况单独拿出来试一次。

## 把两个问题合成一个

优惠规则是「会员且小计满 60 元」。先把两个条件都写成能回答是或否的名字。

```flix
def main(): Unit \ IO =
    let member = true;
    let subtotal = 60;
    let enough = subtotal >= 60;
    let eligible = member and enough;
    println(eligible)
```

```text
true
```

`member` 直接绑定一个布尔值。`subtotal` 是整数，第三行把它和门槛比较，得到另一个布尔值。第四行用 `and` 把两次判断合在一起。最后一行只打印判断结果，暂时不计算价格。

## 改一个词，规则怎样变化？

把 `and` 换成 `or`，会员和金额只需满足其一。`or` 也允许两者都满足。

| 会员 | 满额 | `member and enough` | `member or enough` |
|---|---|---|---|
| 是 | 是 | true | true |
| 是 | 否 | false | true |
| 否 | 是 | false | true |
| 否 | 否 | false | false |

`not` 只接收一个条件，翻转真假。例如 `not member` 表示非会员。对整个组合取反时写 `not (member and enough)`，先读括号内部。

## 易错：把整数直接放进条件

在 Python 中可以用非零整数表示真。Flix 的 `and` 要求两边都是 `Bool`，所以 `member and subtotal` 少了一个比较。先问清楚「大于零」还是「满 60」，再补上相应运算符。

**小结**：比较把数值变成判断，逻辑运算把判断组合成规则。

## 练习

规则改为「会员或满 60 元均可优惠，但已退款的订单除外」。设 `member` 为 `false`，小计为 60，`refunded` 为 `true`。请先用括号写出资格条件，再排除退款订单。把退款状态改成 `false` 后结果是什么？

查阅：[Quick Reference：Primitive types](https://doc.flix.dev/quick-reference.html)
