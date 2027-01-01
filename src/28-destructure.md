# 解构绑定

## 写法

`let (名字一, 名字二) = 二元组;` 把右边的值按位置分给左侧的名字。等号左边描画出数据的形状，这种写法叫模式（pattern）。

```flix
def main(): Unit \ IO =
    let order = ("B2", 35, 2);
    let (seat, price, count) = order;
    println("${seat}：${price * count}")
```
```text
B2：70
```

第一行把三个值合在一起。第二行反过来沿三个位置拆开：`seat` 得到 `"B2"`，后两个名字分别拿到 35 和 2。最后一行只用拆出来的局部名字，原来的 `order` 仍然有效。

若只需要金额，可以写 `let (_, price, count) = order;`。下划线占着第一个位置，表示明确忽略这一项。这样可以避免声明一个永远用不到的名字。

**易错**：写 `let (price, count) = order;` 试图跳过第一项。二元组和三元组是两种类型，解构时位置必须一一对应。

**小结**：用 `let` 解构时，给定类型的每个可能值都必须能匹配这个形状。

## 练习

解构 `("A1", (30, 5))`，忽略座位，直接在一行 `let` 中取出原价和优惠，打印差额。

[官方：Let Pattern Match](https://doc.flix.dev/pattern-matching.html)
