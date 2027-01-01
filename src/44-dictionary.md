# Map 按键查找

## 写法

`Map#{键 => 值}` 创建映射。`Map.get(键, 映射)` 返回 `Option`。先看大写 `Map`：它保存键值对应关系，和第 39 章的 `List.map` 是两个概念。

```flix
def lookup(key: String, prices: Map[String, Int32]): String =
    match Map.get(key, prices) {
        case Some(p) => "${p} 元"
        case None => "未知票种"
    }

def main(): Unit \ IO =
    let prices = Map#{"成人" => 40, "赠票" => 0};
    println(lookup("赠票", prices));
    println(lookup("学生", prices))
```
```text
0 元
未知票种
```

按类型读 `Map[String, Int32]`：拿字符串作键，成功时取得整数。赠票对应的 0 会被包在 `Some` 中；学生票没有记录，查询得到 `None`。这正是第 34 章区分的两种情况。

若新增学生票，可写 `let next = Map.insert("学生", 25, prices);`。同一个键再次插入会在新映射中替换旧值，旧映射保持不变。

**易错**：把键和值的位置写反。`Map.get(40, prices)` 询问的是整数键，不能倒过来查到所有 40 元的票种。

**小结**：需要查一个键对应的具体数据时选 `Map`；只问键存不存在时，也可以考虑 `Set`。

## 练习

旧表成人票 40 元，更新为 45 元。分别查询新旧表并打印金额；缺失时显示“无价格”。

[官方：Maps](https://doc.flix.dev/sets-and-maps.html)
