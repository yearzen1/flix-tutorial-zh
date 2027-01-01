# 可测试的订单系统

## 写法

把第 58 章的计价规则接到两个操作上：`left()` 读取余票，`charge(p)` 提交金额。测试同时记录订单结果和全部扣款请求，检查失败时是否仍发出了请求。

```flix
eff Inventory { def left(): Int32 }
eff Pay { def charge(p: Int32): Unit }
def quote(n: Int32): Int32 =
    let raw = n * 30;
    if (raw >= 60) raw - 5 else raw
def order(n: Int32): String \ { Inventory, Pay } =
    if (n < 1 or n > 6) "数量无效"
    else if (n > Inventory.left()) "余票不足"
    else {
        Pay.charge(quote(n));
        "已受理"
    }
def simulate(n: Int32, stock: Int32): (String, List[Int32]) =
    run { (order(n), Nil) }
        with handler Inventory { def left(_, k) = k(stock) }
        with handler Pay {
            def charge(p, k) = {
                let (status, rest) = k();
                (status, p :: rest)
            }
        }
def main(): Unit \ IO =
    println(simulate(2, 2) == ("已受理", List#{55}));
    println(simulate(2, 1) == ("余票不足", Nil));
    println(simulate(0, 9) == ("数量无效", Nil))
```
```text
true
true
true
```

## 沿一笔订单核账

第一笔请求两张，库存刚好够。`quote(2)` 得到 55。执行 `charge` 后，处理器先调用 `k()`，让 `order` 返回“已受理”。块尾把它与空表配对。处理器拿回这对值，才把 55 放到表头。因此若代码误扣两次，测试会看见两项。

第二笔库存不足，根本走不到 `Pay`。第三笔连库存也不需要读取。空扣款表只能证明没有收费；要证明第三笔没有查库存，还得给 `Inventory` 增加观察记录。

**易错**：把模拟测试通过理解成能直接上线。这里没有真实支付、锁库存或持久化。并发订单可能同时看到余票，支付超时也可能已经扣款。真实系统需要原子预留、幂等订单号和失败后的对账策略。

**小结**：把业务结果和请求记录放在一起断言，能发现只核对最终文字时漏掉的错误。

## 练习

增加 6 张库存充足和 7 张库存充足两条断言，再故意在成功分支重复扣款。哪几条断言应当失败？

[官方：处理器组合](https://doc.flix.dev/effects-and-handlers.html)
