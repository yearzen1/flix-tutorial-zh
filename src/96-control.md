# 自定义控制流

## 写法

令 `Gate.check(ok)` 返回 `Unit`。通过时用 `k()` 继续，不通过时直接交出整段计算的替代值。

```flix
eff Gate { def check(ok: Bool): Unit }
def book(n: Int32): String =
    run {
        Gate.check(n > 0);
        Gate.check(n <= 6);
        "出票 ${n} 张"
    } with handler Gate {
        def check(ok, k) = if (ok) k() else "停止"
    }
def main(): Unit \ IO =
    println(book(2));
    println(book(7));
    println(book(0))
```
```text
出票 2 张
停止
停止
```

2 连续通过两关，最终字符串由业务代码构造。7 通过第一关，在第二关被拦下。0 连第二关都没进入。最后两次显示相同，实际走过的检查次数不同。

**易错**：把这套写法用于每个简单条件。只有多处检查需要共用中止策略、而且策略值得单独替换时，这种拆分才有明显价值。

**小结**：用处理器选择是否恢复，就能定义一组调用点共同遵守的控制规则。

## 练习

让 `check` 再接收一条失败消息。分别说明 0 和 7 为什么停止，成功分支保持原样。

[官方：面向效应编程](https://doc.flix.dev/effect-oriented-programming.html)
