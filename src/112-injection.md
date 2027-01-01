# 用处理器注入依赖

## 写法

`run { checkout() } with handler …` 在入口选定价格来源。让中间函数只传张数。

```flix
eff Catalog { def price(): Int32 }
def subtotal(n: Int32): Int32 \ Catalog = n * Catalog.price()
def checkout(n: Int32): Int32 \ Catalog = subtotal(n) + 2
def using(p: Int32): Int32 =
    run { checkout(2) } with handler Catalog {
        def price(_, k) = k(p)
    }
def main(): Unit \ IO =
    println(using(30));
    println(using(25))
```
```text
62
52
```

从 `using` 到 `subtotal` 隔着一层结算。价格没有逐层传参，`Catalog` 仍沿着签名向外出现。两种价格各乘两张票，再收一次服务费。

**易错**：认为依赖从代码里消失了。删除 `checkout` 的 `\ Catalog`，编译器仍能发现它调用了需要目录服务的函数。

**小结**：输入数据显式传递，服务实现可以由调用边界统一选择。

## 练习

改成每张收 2 元服务费。改哪一个计算式？两笔应收多少？

[官方：效应系统](https://doc.flix.dev/effect-system.html)
