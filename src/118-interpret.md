# 操作与解释

## 写法

让 `plan` 固定选择结构，分别用两个处理器求候选总价和最低价。

```flix
eff Pick { def bit(): Bool }
def plan(): Int32 \ Pick = if (Pick.bit()) 30 else 20
def main(): Unit \ IO =
    let total = run { plan() } with handler Pick {
        def bit(_, k) = k(true) + k(false)
    };
    let best = run { plan() } with handler Pick {
        def bit(_, k) = {
            let a = k(true);
            let b = k(false);
            if (a < b) a else b
        }
    };
    println(total);
    println(best)
```
```text
50
20
```

在纸上画两个叶子 30、20，上面写一个问号。第一个处理器把问号换成加法，第二个换成取小。若分支里还有选择，深层处理会继续应用同一规则。

**易错**：写成 `if (k(true) < k(false)) k(true) else k(false)`。被选中的分支又执行了一遍，代价可能很大。

**小结**：操作给出分支结构，解释决定怎样汇总每个分支返回的数据。

## 练习

保留两次绑定，只改比较符号求最高价。总共恢复几次？

[官方：处理器](https://doc.flix.dev/effects-and-handlers.html)
