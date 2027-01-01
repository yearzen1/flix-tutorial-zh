# 与依赖注入对照

## 写法

把同一个取价依赖分别写在参数列表和效应集合里，比较调用点。

```flix
eff Fare { def get(): Int32 }
def explicit(get: Unit -> Int32): Int32 = get() * 2
def quoted(): Int32 \ Fare = Fare.get() * 2
def main(): Unit \ IO =
    println(explicit(() -> 30));
    let n = run { quoted() } with handler Fare {
        def get(_, k) = k(30)
    };
    println(n)
```
```text
60
60
```

第一种做法可以从实参直接找到实现。第二种要沿调用路径查找处理器，但中间层无需逐个传递函数。显式注入还可以同时传两套同类型的报价器；同名效应则要考虑区分渠道或嵌套范围。

**易错**：因为两次输出一样，就认为替换能力完全相同。这里的普通取价函数拿不到调用者尚未执行的乘法，处理器却能选择恢复两次。

**小结**：只有一层依赖时传参很直观。需要跨越多层并控制后续工作时，再考虑处理器。

## 练习

把处理器改成 `k(30) + k(25)`。是先合并单价还是分别完成两次乘法？

[官方：面向效应编程](https://doc.flix.dev/effect-oriented-programming.html)
