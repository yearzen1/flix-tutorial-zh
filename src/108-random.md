# 随机数：复现一次抽奖

## 写法

约定 `Draw.percent()` 回答 0～99 的整数。测试中指定某次抽取的结果，单独检查中奖规则。

```flix
eff Draw { def percent(): Int32 }
def win(): Bool \ Draw = Draw.percent() < 10
def replay(n: Int32): Bool =
    run { win() } with handler Draw {
        def percent(_, k) = k(n)
    }
def main(): Unit \ IO =
    println(replay(9));
    println(replay(10))
```
```text
true
false
```

从 0 数到 9 恰好十个数。若生产环境均匀抽样，中奖概率就是十分之一。这里固定回答 9、10，故意选中阈值两侧。它只能检验判定逻辑，无法证明随机源均匀。

**易错**：连续两次抽奖都用同一个固定值，漏测一中一失的情形。可以借第 100 章的局部状态依次取出预定样本。

**小结**：先约定取值范围，再分开测试抽样器和消费样本的规则。

## 练习

奖率改为 1%，应使用什么比较？用 0 和 1 验证。

[官方：处理器](https://doc.flix.dev/effects-and-handlers.html)
