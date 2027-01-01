# Datalog 事实与查询

## 写法

`inject 集合 into 关系名/列数` 把普通数据变成一组事实。`query 事实 select 结果 from 关系名(条件)` 取出满足要求的结果。先把关系看成一张没有重复行的小表。

```flix
def direct(src: Int32, dst: Int32): Bool =
    let links = Set#{(1, 2), (2, 3)};
    let facts = inject links into Link/2;
    let hits = query facts select true from Link(src, dst);
    not Vector.isEmpty(hits)

def main(): Unit \ IO =
    println(direct(1, 2));
    println(direct(1, 3))
```
```text
true
false
```

把影院的三个厅看成节点。`(1, 2)` 表示能从 1 号厅直接走到 2 号厅。`Link/2` 的数字 2 指每条事实有两列。即使有一百条通道记录，它也仍然写 2。

第一次查询要求两列分别等于 1 和 2，匹配成功，向结果向量放入 `true`。第二次没有 `(1, 3)` 这行，所以结果向量为空。`Vector.isEmpty` 先判断是否为空，`not` 再把它翻转成“是否找到”。

注意 `select true` 只说明**匹配时**选出什么；没找到时不会自动产生一个 `false`。这里只关心是否存在，不依赖返回次序。

**易错**：把两条连续通道当作一条直达记录。要从已知事实推导间接连通关系，需要下一章的规则。

**小结**：先确定一行代表什么，再写关系的列数和查询条件。查询结果还要转换为业务需要的值。

## 练习

用二列关系 `Sold` 保存 `(场次, 座位)`，售出的组合为 `(1, 7)` 和 `(2, 8)`。判断第 1 场的 7 号和 8 号分别是否售出。

[官方：Fixpoints 与关系](https://doc.flix.dev/fixpoints.html)
