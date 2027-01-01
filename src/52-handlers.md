# 自定义效应与处理器

## 写法

`eff 名字 { def 操作(): 类型 }` 声明一个请求。`run { 计算 } with handler 名字 { … }` 指定如何回应这次计算中的请求。先从一个只需返回整数的请求开始。

```flix
eff Coupon {
    def discount(): Int32
}

def settle(price: Int32): Int32 \ Coupon =
    price - Coupon.discount()

def main(): Unit \ IO =
    run {
        println(settle(60))
    } with handler Coupon {
        def discount(_, resume) = resume(5)
    }
```
```text
55
```

先遮住处理器。`settle(60)` 要完成 `60 - …`，缺一个扣减金额。它发出 `Coupon.discount()` 请求，暂停在减法这里。`settle` 的签名把可能提出的请求写出来。

再读最后三行。`_` 忽略无参数操作传来的单位值；`resume` 代表接下来尚未完成的计算。执行 `resume(5)`，相当于把请求处的空位填成 5，于是减法得到 55，外层 `println` 随后打印。

处理器已经在这里处理了 `Coupon`，入口只需声明仍然存在的 `IO`。如果你只需要一个固定折扣，普通函数参数更简单。多个深层调用都要读取同一策略时，效应和处理器可以把决定集中在调用边界。

**易错**：直接在这里返回 `5`。当前 `run` 块的最终结果是 `Unit`，请求本身才需要一个整数。要把整数送回请求处，就使用 `resume`。

**小结**：效应声明说明缺什么，调用点说明在哪里用，处理器决定本次提供什么。

## 练习

把请求改成 `discount(price: Int32)`。由处理器判定满 60 减 5，否则减 0。在同一 `run` 块中结算 59 和 60。

[官方：Effects and Handlers](https://doc.flix.dev/effects-and-handlers.html)
