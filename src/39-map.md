# map 逐项转换

## 写法

`List.map(转换函数, 原列表)`。本章用纯函数理解它：把 `a -> b` 和 `List[a]` 交进去，得到 `List[b]`。先写“一个元素怎样变化”，再考虑整张表。

```flix
def label(price: Int32): String = "${price} 元"

def main(): Unit \ IO =
    let prices = List#{30, 20, 30};
    let labels = List.map(label, prices);
    foreach (line <- labels) println(line)
```
```text
30 元
20 元
30 元
```

第一项从整数 30 变成字符串 `"30 元"`。第二项和第三项独立转换。原表的三个位置在新表中都有对应项，重复的 30 也保留下来。

`labels` 在打印之前已经可以传给其他函数。这里把“准备标签”和“展示标签”拆成两步，便于改成只展示其中一部分。结合部分应用，第二个 `let` 右侧也能写成 `prices |> List.map(label)`。

**易错**：传入 `label(30)`。这是一个具体字符串，而 `map` 需要能接收任意一个价格的函数。

**小结**：`map` 可以改变元素类型，保留列表长度与次序。

## 练习

用一条 Lambda 把 20、40、60 变成三个“是否满 40”的布尔值，先保存新列表，再逐个打印。

[官方：List.map](https://doc.flix.dev/lists.html)
