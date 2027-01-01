# 记录与字段更新

## 写法

`{ seat = "B2", price = 35 }` 创建记录（record）。`ticket#price` 按字段名读取。`{ price = 30 | ticket }` 从旧记录生成一条替换了票价的新记录。

```flix
def main(): Unit \ IO =
    let ticket = { seat = "B2", price = 35 };
    let sale = { price = 30 | ticket };
    println(ticket#price);
    println("${sale#seat}：${sale#price}")
```
```text
35
B2：30
```

把竖线右边的 `ticket` 看作起点。左边只说明哪个字段换值，因此 `seat` 仍然是 `"B2"`。先打印原票价 35，能验证更新没有覆盖旧值。

记录的类型写作 `{ seat = String, price = Int32 }`。类型位置仍然用等号，右边换成类型名。将字段顺序颠倒，按名字访问的结果不变。

**易错**：用更新语法添加还没有的字段。已有字段用 `price = …`，新增字段用 `+paid = true`，删除字段写 `{-price | ticket}`。增加或删除字段会改变记录的类型。

**小结**：元组靠位置，记录靠名字。更新得到新值，可以保留修改前的快照。

## 练习

从只含 `seat` 的记录扩展出一个 `paid` 字段，初始为 `false`，再生成一张已付款的票。打印两次状态。

[官方：Records](https://doc.flix.dev/records.html)
