# Region 与局部可变性

## 写法

`region rc { … }` 建立一段有边界的可变存储区域。`rc` 是区域句柄，创建可变容器时用它指定归属。本章先用排序观察边界，下一章再逐项读写数组。

```flix
def cheapestFirst(xs: List[Int32]): List[Int32] =
    region rc {
        let work = List.toArray(rc, xs);
        Array.sort(work);
        Array.toList(work)
    }

def main(): Unit \ IO =
    let prices = List#{40, 10, 25};
    foreach (p <- cheapestFirst(prices)) println(p);
    foreach (p <- prices) println(p)
```
```text
10
25
40
40
10
25
```

把块读成三步。第一步创建工作数组，第二步原地排序，第三步把排好序的值转回不可变列表。头三行输出来自返回值，后三行来自原输入，顺序保持原样。

`work` 这个名字始终绑定同一个数组，改变的是数组里面的元素。函数外部没有保存这个临时数组的途径。区域内的读写可以留在本地，因此 `cheapestFirst` 仍能使用纯函数签名。

**易错**：直接用 `work` 作为区域最后一个表达式交给外面。其类型包含局部区域，离开区域后不能继续使用。还要注意，区域也不能消除打印等对外可见的动作。

**小结**：先决定允许带出什么值，再决定计算期间是否需要可变存储。

## 练习

写 `minimum`，沿用工作数组排序，再对转回的列表做模式匹配。返回 `Option[Int32]`，分别处理空表和 40、10、25。这里只练习区域边界，无需追求最低计算成本。

[官方：Regions](https://doc.flix.dev/regions.html)
