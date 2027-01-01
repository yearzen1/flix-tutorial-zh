# 数组读写

## 写法

`Array#{值一, 值二} @ rc` 在区域里创建定长数组。`Array.get(下标, 数组)` 读取，`Array.put(新值, 下标, 数组)` 写入。下标从 0 开始。

```flix
def main(): Unit \ IO = region rc {
    let seats = Array#{8, 5} @ rc;
    let before = Array.get(0, seats);
    Array.put(before - 1, 0, seats);
    println(before);
    println(Array.get(0, seats));
    println(Array.get(1, seats))
}
```
```text
8
7
5
```

两个格子保存两场电影的余票。第一次读取把整数 8 绑定给 `before`。写入时只改第 0 格。再次读取第 0 格得到 7，第 1 格依旧是 5。`before` 保留了写入前的整数。

这里可以做一个对照：若 `let alias = seats;`，`alias` 也指向同一个数组。通过它读取第 0 格会看到更新后的 7。复制一个容器的引用和读出一个整数快照，行为不同。

**易错**：`Array.put(0, 7, seats)` 会尝试向第 7 格写入 0。两个参数碰巧都是整数，顺序错误可能到运行时才表现为越界。

**小结**：类型 `Array[Int32, rc]` 同时记录元素类型和所属区域。写入前要确认下标有效、业务数量也允许本次变更。

## 练习

初始余票为 0 和 3。只对第 1 格售出两张，先判断库存是否足够。打印两个格子的结果，再把购票数改为 4 试一次。

[官方：Arrays](https://doc.flix.dev/arrays.html)
