# Option：值可能缺席

## 写法

`Option[a]` 表示“可能有一个 `a`”。有值写 `Some(值)`，没有写 `None`。方括号内放类型，圆括号里放实际数据。

```flix
def show(price: Option[Int32]): String = match price {
    case Some(n) => "${n} 元"
    case None => "未找到票价"
}

def main(): Unit \ IO =
    println(show(Some(0)));
    println(show(None))
```
```text
0 元
未找到票价
```

第一次，外层 `Some` 已经确认查到了价格。内层 `n` 恰好为零，仍然是一次成功查询。第二次，不存在能绑定给 `n` 的整数，因此单独提供缺失时的文本。

把“没有价格”也写成 0 会丢失信息。到展示时再决定如何处理缺失，就能让不同调用者自由选择提示、重试或使用默认价。

**易错**：直接写 `let Some(n) = price;`。第 28 章的元组只有一种形状；这里还有 `None`，需要在 `match` 里接住。

**小结**：`Option` 只回答有没有值。缺失的具体原因由下一章处理。

## 练习

写 `discounted`，把 `Some(40)` 减 5，缺失时仍返回 `None`。使用 `match` 打印新金额或“未知”。

[官方：Option 的匹配](https://doc.flix.dev/quick-reference.html)
