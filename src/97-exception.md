# 异常处理：在边界恢复为数据

## 写法

`run { Ok(计算) }` 配合失败操作的 `Err(原因)`，可以把中止请求变回第 35 章的普通结果值。

```flix
eff Invalid { def fail(msg: String): Void }
def charge(n: Int32): Int32 \ Invalid =
    if (n <= 0) Invalid.fail("张数无效") else 30 * n
def attempt(n: Int32): Result[String, Int32] =
    run { Ok(charge(n)) } with handler Invalid {
        def fail(msg, _) = Err(msg)
    }
def main(): Unit \ IO =
    foreach (n <- List#{2, 0, 1}) {
        match attempt(n) {
            case Ok(p) => println(p)
            case Err(m) => println(m)
        }
    }
```
```text
60
张数无效
30
```

每次进入 `attempt` 都新建一个处理范围。第二笔失败时，等待中的乘法结果不会交给 `Ok`，处理器直接返回 `Err`。第三笔还能继续，因为循环本身在范围外。

**易错**：把整批订单包在同一个中止边界内，误以为第一笔失败后仍会自然进入下一轮。

**小结**：要先决定一笔失败应该终止一笔还是一批，再选择处理器位置。

## 练习

如果把第二个输入 0 改成 -2，哪条路径发生变化？再给负数单独的错误说明。

[官方：异常式操作](https://doc.flix.dev/effects-and-handlers.html)
