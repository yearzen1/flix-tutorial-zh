# foreach 遍历

## 写法

`foreach (名字 <- 集合) 动作`。箭头左边是本次取出的一个元素，右边是整个集合。循环体可以像普通函数体那样读取外面的名字。

```flix
def main(): Unit \ IO =
    let seats = List#{"A1", "A2", "B1"};
    foreach (seat <- seats) {
        println("检票：${seat}")
    }
```
```text
检票：A1
检票：A2
检票：B1
```

读到 `seats` 要想到整张 `List[String]`；读到 `seat` 则只想到一个 `String`。每轮打印一张座位标签。换成空列表时打印零次，整个 `foreach` 仍能完成并返回 `Unit`。

这和第 37 章手写递归遍历的分工不同：此处遍历顺序由列表提供，你只写拿到一个元素后要做什么。需要每项执行打印，就可以把 `foreach` 直接放在入口的末尾。

**易错**：期望 `let rows = foreach …` 保存所有打印过的标签。循环没有收集结果。下一章会生成一张可供复用的新表。

**小结**：当目标是执行多次动作，先考虑 `foreach`。

## 练习

遍历三个价格 30、20、10，每次打印加 2 元服务费后的数值。保留原列表，再打印原始第一项（用 `match` 处理空表）。

[官方：Foreach](https://doc.flix.dev/foreach.html)
