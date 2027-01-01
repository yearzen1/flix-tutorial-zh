# 代数数据类型

## 写法

`case 名字(类型)` 允许构造器携带数据。构造时写 `Price.Paid(30)`，匹配时写 `case Price.Paid(n) => …`。外形相似，数据流向相反。

```flix
enum Price { case Free, case Paid(Int32) }

def amount(p: Price): Int32 = match p {
    case Price.Free => 0
    case Price.Paid(n) => n
}

def main(): Unit \ IO =
    println(amount(Price.Free));
    println(amount(Price.Paid(35)))
```
```text
0
35
```

构造 `Paid(35)` 时把整数装进去。匹配时先确认来自 `Paid`，再把里面的 35 绑定给 `n`。在 `Free` 分支里没有这个名字，因为免费票不携带金额。

“代数”可以从数可能性理解。两个布尔字段组成元组时，选择数相乘，得到四种组合。`Free` 或 `Paid` 这种互斥选择，可能性相加。把“同时拥有”和“任选一种”嵌套起来，就能准确表达许多业务状态。

**易错**：以为 `Paid(Int32)` 自带金额校验。它仍允许 `Paid(-1)`，需要在接收外部输入时检查范围。

**小结**：每个分支只携带自己需要的数据，使用时通过匹配取出。

## 练习

增加 `Discounted(Int32, Int32)`，两个位置分别放原价和优惠。构造原价 50、减 8 的票，求应付金额。

[官方：带参数的枚举](https://doc.flix.dev/enums.html)
