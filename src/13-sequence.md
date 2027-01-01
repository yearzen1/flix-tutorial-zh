# 表达式与分号

## 写法

```plain
{
    先执行的动作;
    最后交出的值
}
```

先读最后一行，判断这个块能放在什么位置。再从头向下读，判断它求值时还会做什么。两种读法回答不同的问题。

前几章见过两种分号：

- `let price = 30;` 后面是可以使用 `price` 的代码。右侧求出的值保存在绑定里。
- `println("开始");` 后面是接下来要做的事。第一次打印已经完成，后面无需使用它返回的 `()`。

两种写法都还有后文。单纯把代码换到下一行，无法替代这里的分号。

## 先看一个块如何交出整数

```flix
def main(): Unit \ IO =
    let total = {
        let subtotal = 2 * 30;
        subtotal - 5
    };
    println(total)
```

```text
55
```

`let total =` 后面原来可以直接放 `55`。现在放了一整个块。块内第一行给 60 起名，第二行算出 55。紧跟右花括号的分号属于外层的 `let total = …;`。在 `subtotal - 5` 后面没有分号，它正是这个块要交出的值。

## 把前面的知识合到一张小票上

```flix
def main(): Unit \ IO =
    let price = 30;
    let count = 2;
    let member = true;
    let subtotal = price * count;
    let discount = if (member and (subtotal >= 60)) 5 else 0;
    let total = subtotal - discount;
    println("小计：${subtotal} 元");
    println("优惠：${discount} 元");
    println("应付：${total} 元")
```

```text
小计：60 元
优惠：5 元
应付：55 元
```

先从底部往上找：最后一行是 `println`，返回 `Unit`，正好符合入口的要求。然后从顶部往下核对：

1. `price`、`count`、`member` 给出一笔订单的输入。
2. `subtotal` 把单价和数量变成一个金额。
3. `if` 先判断两个条件，再交出优惠金额。`total` 始终用同一条减法计算。
4. 三次插值各自生成文本；三次打印按书写顺序把它们显示出来。

现在把最后三次打印的顺序调换。金额没有变，读者看到的顺序变了。这就是为什么我们关心动作的先后顺序。

## 易错：计算结果去了哪里？

把 `let total = subtotal - discount;` 改成单独的 `subtotal - discount;`，再把末行改为打印 `"结束"`。减法仍然能算出一个整数，但没有任何地方接收它。Flix 会把这种丢弃纯计算结果的写法报告为无用表达式。

类似地，给最后一个表达式习惯性补上分号，也会让读者误以为还有后文。写完一个块时，试着指出它最后交出的那个值。

**小结**：块可以出现在一个值该出现的位置。沿代码向下读动作，看末尾确定整个块的结果。

## 练习

沿用小票程序，把数量改为 3。新规则：只有会员且小计至少 90 元时减 12 元。把判断资格和计算优惠放进一个块，块内的名字叫 `eligible`，块外交给 `discount`。保持三行输出，核对会员和非会员的结果。

做完后回到第 1 章：这次 `main` 在屏幕上写了三行，返回值改变了吗？

查阅：[无用表达式检查](https://doc.flix.dev/redundancy.html) · [入口与效果](https://doc.flix.dev/main.html)
