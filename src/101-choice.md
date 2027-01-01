# 非确定性选择

## 写法

`k(true) ::: k(false)` 把两个可能回答分别交给同一个续延，再拼接两张结果列表。这里的目标是枚举可能性。

```flix
eff Pick { def left(): Bool }
def seat(): String \ Pick =
    if (Pick.left()) "A1" else "A2"
def options(): List[String] =
    run { seat() :: Nil } with handler Pick {
        def left(_, k) = k(true) ::: k(false)
    }
def main(): Unit \ IO =
    foreach (s <- options()) println(s)
```
```text
A1
A2
```

`seat` 每次只会返回一个字符串。最外面的 `:: Nil` 将该路径的结果包装为单项表。处理器分别探索两条路径，再用三个冒号连接列表，最终得到两个候选座位。

**易错**：误以为每次运行会随机出现其中一个。处理器明确选择了两次恢复，且先真后假。随机抽一个候选需要另一种解释。

**小结**：调用点描述一个选择，处理器决定是取一个、取全部还是跳过。

## 练习

交换两次恢复的先后，再把两次都改为 `k(true)`。分别预测顺序和重复次数。

[官方：多次恢复](https://doc.flix.dev/effects-and-handlers.html)
