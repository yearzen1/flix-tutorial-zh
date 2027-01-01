# 可恢复错误

## 写法

`def missing(key: String): Int32` 表示一个可以修补的缺口。调用者需要一个整数，处理器决定采用哪种替代值。

```flix
eff Repair { def missing(key: String): Int32 }
def ticket(key: String): Int32 \ Repair =
    let p = match Map.get(key, Map#{"成人" => 40}) {
        case Some(n) => n
        case None => Repair.missing(key)
    };
    p + 2
def main(): Unit \ IO =
    run { println(ticket("儿童")) } with handler Repair {
        def missing(key, k) = {
            println("补价：${key}");
            k(20)
        }
    }
```
```text
补价：儿童
22
```

缺失发生在读取单价的地方。处理器只填上单价 20，恢复后原来的服务费计算仍会执行。若输入是“成人”，整个处理过程无需触发，直接得到 42。

**易错**：处理器交回已经含服务费的价格。调用点还会加一次，变成重复收费。操作名和文档要说清回答的单位与阶段。

**小结**：先确定缺失的最小值，再在那个位置恢复，可以保留后续正常路径。

## 练习

成人票和儿童票各结算一次。哪个请求触发补价？两张票分别支付多少？

[官方：可恢复效应](https://doc.flix.dev/effects-and-handlers.html)
