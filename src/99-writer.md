# Writer：日志收集

## 写法

`消息 :: k()` 把当前消息接在后续消息之前。让正常结束时的值为 `Nil`，作为空日志。

```flix
eff Trace { def note(s: String): Unit }
def book(): Unit \ Trace =
    Trace.note("查座");
    Trace.note("锁座")
def collect(): List[String] =
    run { book(); Nil } with handler Trace {
        def note(s, k) = s :: k()
    }
def main(): Unit \ IO =
    foreach (line <- collect()) println(line)
```
```text
查座
锁座
```

从最后一次请求倒推。锁座之后只剩 `Nil`，因此它交回一张单项表。查座拿到这张表，把自己的消息放到表头。最后得到一张按业务顺序排列的日志表。

**易错**：在 `collect` 中直接打印。这样就把“产生记录”和“显示记录”绑在一起，无法在纯测试里直接比较日志列表。

**小结**：Writer 把运行期间产生的信息积累为普通数据。这里用列表作为载体。

## 练习

若 `book` 只执行 `()`，`collect` 返回什么？在锁座后再记录“确认”，新日志排在何处？

[官方：收集操作的返回值](https://doc.flix.dev/polymorphic-effects.html)
