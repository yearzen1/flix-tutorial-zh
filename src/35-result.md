# Result：保留错误原因

## 写法

`Result[成功类型, 错误类型]` 的两条路径分别用 `Ok(结果)` 和 `Err(原因)`。先写成功时要交出的类型，再决定调用者需要哪些失败信息。

```flix
def price(n: Int32): Result[Int32, String] =
    if (n < 0) Err("金额不能为负") else Ok(n)

def display(n: Int32): String = match price(n) {
    case Ok(value) => "票价 ${value}"
    case Err(reason) => "拒绝：${reason}"
}

def main(): Unit \ IO =
    println(display(0));
    println(display(-1))
```
```text
票价 0
拒绝：金额不能为负
```

读 `price` 时先看条件。负数进入错误分支，合法的零进入成功分支。两条路径都正常返回一个 `Result`。接下来 `display` 决定如何对人解释它们，最后 `main` 才打印。

`Err` 也携带值。若程序要根据错误做不同处理，可以像第 30 章那样把错误种类写成枚举，显示时再选择对应的中文文案。

**易错**：对 `price(30)` 直接做减法。这个调用返回的仍是可能失败的结果。进入 `Ok` 分支后，才取得可参与运算的整数。

**小结**：`None` 只传达缺失，`Err(reason)` 允许调用者继续使用原因。

## 练习

检查购票数量，只接受 1～6。用不同消息解释数量不足和超过上限。测试 0、6、7。

[官方：Option 与 Result](https://doc.flix.dev/monadic-for-yield.html)
