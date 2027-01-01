# 作用域与变量遮蔽

## 写法

```plain
let 外层名字 = 初始值;
let 结果 = if (条件) {
    let 内层名字 = 利用外层名字做计算;
    内层名字
} else {
    另一个值
};
使用结果
```

花括号把多行组织成一个块（block）。本章先记一条读法：从左花括号进入，到右花括号离开；块中最后一个表达式把值交给外面。

**作用域**（scope）描述在源码的哪些位置能使用一个名字。读到 `let` 时，先找出它所在的块，再看从绑定之后到块结束的范围。

## 一张只有会员能用的券

```flix
def main(): Unit \ IO =
    let subtotal = 60;
    let member = true;
    let total = if (member) {
        let coupon = 5;
        subtotal - coupon
    } else {
        subtotal
    };
    println(total)
```

```text
55
```

先只沿 `true` 的路径走一遍：

1. `subtotal` 和 `member` 都在外层，进入分支后仍能读取它们。
2. 分支内引入 `coupon`，这时才有了券金额。
3. `subtotal - coupon` 求出 55。离开分支时，外面能接到这个数。
4. `total` 绑定 55。最后一行能读 `total`，已经不能读 `coupon`。

把 `member` 改为 `false`。另一条路径上没有创建 `coupon`，但仍会交出 `subtotal` 的值 60。无论选哪一条路径，`total` 都有一个整数可用。

## 易错：沿用外层的名字

在上面的会员分支中，把两行替换为 `let subtotal = 55;` 和 `subtotal`。很多语言允许内层同名变量暂时挡住外层变量，这叫**变量遮蔽**（shadowing）。Flix 会拒绝这里的重名。把新名字改为 `discounted` 可以明确它代表折后价。

判断两个同名绑定是否冲突，可以问：定义第二个名字时，第一个名字还看得见吗？如果它们分别定义在互相独立的两个分支内部，彼此看不见。下面的练习就检验这一点。

**小结**：分支能交出计算结果。分支内的局部名字留在原来的作用域里。

## 练习

小计 80 元，会员减 8 元，普通用户减 2 元。在两个分支中各定义一个 `discount`，分别返回折后价。设 `member` 为 `false`，打印最终结果。为什么两个 `discount` 可以同名？

查阅：[Redundancy：Shadowed Local Variables](https://doc.flix.dev/redundancy.html)
