# 时间：重现过期瞬间

## 写法

`Now.minute()` 读取从同一起点算起的分钟数。把截止时间作为参数，把当前时间留给处理器。

```flix
eff Now { def minute(): Int32 }
def valid(end: Int32): Bool \ Now = Now.minute() < end
def at(t: Int32): Bool =
    run { valid(60) } with handler Now {
        def minute(_, k) = k(t)
    }
def main(): Unit \ IO =
    println(at(59));
    println(at(60))
```
```text
true
false
```

预留到第 60 分钟，恰好到期就失效。测试无需等待一分钟：两次运行各安装一个固定时钟。若把比较符号误写成 `<=`，第二次测试立即暴露问题。

**易错**：同一笔订单分别读两次系统时间，校验时尚有效，提交时已经过期。先决定业务要一个快照还是两次独立检查。真实时钟还须统一单位和时间基准。

**小结**：把时间来源换成可控制的回答，就能复现边界。

## 练习

优惠从第 30 分钟开始，仍在 60 到期。只读一次时钟，判断 29、30、60。

[官方：效应与处理器](https://doc.flix.dev/effects-and-handlers.html)
