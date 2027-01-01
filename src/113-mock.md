# Mock 测试：验证扣款次数

## 写法

`1 + k()` 统计一次请求，再加上后续请求数。用它检查一笔订单会尝试扣款几次。

```flix
eff Pay { def charge(p: Int32): Unit }
def submit(p: Int32): Unit \ Pay =
    if (p > 0) Pay.charge(p) else ()
def calls(p: Int32): Int32 =
    run { submit(p); 0 } with handler Pay {
        def charge(_, k) = 1 + k()
    }
def main(): Unit \ IO =
    println(calls(30) == 1);
    println(calls(0) == 0)
```
```text
true
true
```

正常结束贡献 0。正价订单进入一次处理器，得到 `1 + 0`；免费订单没有请求，直接得到 0。整个测试没有支付凭据，也不会移动资金。

**易错**：金额错成 300 时，这两个检查仍可能通过。次数验证和参数验证需要分别设计。

**小结**：固定回答适合模拟输入，记录请求适合核对交互。

## 练习

让处理器累计实际请求金额，检查 30 元订单。为什么仍要保留原来的次数断言？

[官方：处理器](https://doc.flix.dev/effects-and-handlers.html)
