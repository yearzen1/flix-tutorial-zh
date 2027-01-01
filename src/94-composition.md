# 处理器组合与次序

## 写法

`run { … } with handler A { … } with handler B { … }`。靠近计算的 A 在内层，B 在外层。用一次分叉和一次中止观察次序。

```flix
eff Pick { def yes(): Bool }
eff Stop { def stop(): Void }
def test(): Int32 \ { Pick, Stop } =
    if (Pick.yes()) 7 else Stop.stop()
def main(): Unit \ IO =
    let a = run { test() }
        with handler Stop { def stop(_) = 0 }
        with handler Pick { def yes(_, k) = k(true) + k(false) };
    let b = run { test() }
        with handler Pick { def yes(_, k) = k(true) + k(false) }
        with handler Stop { def stop(_) = 0 };
    println(a);
    println(b)
```
```text
7
0
```

`a` 中每次恢复都包含内层的 `Stop` 处理。第一条路径给出 7，第二条被本地替换为 0，外面计算 `7 + 0`。

`b` 中，中止处理包在加法外。第二条路径发出 `Stop` 时，尚未完成的加法也落在中止范围内，最外层直接交出 0。第一条路径虽曾算出 7，却没机会参与最后的合计。

**易错**：认为效应集合并集满足交换律，安装处理器也能任意交换。集合描述有哪些请求，处理器嵌套决定捕获哪段计算。

**小结**：中止一个分支与中止整次汇总有不同的业务含义。

## 练习

将两处中止的替代值改成 3。写出 `a` 与 `b`，并说明哪一次执行了加法。

[官方：Multiple Resumptions](https://doc.flix.dev/effects-and-handlers.html)
