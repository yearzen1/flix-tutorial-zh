# 提前返回

## 写法

`def finish(value: Int32): Void` 把已经找到的答案送到外层。处理器直接返回它，停止本次遍历。

```flix
eff Found { def finish(value: Int32): Void }
def find(xs: List[Int32]): Option[Int32] =
    run {
        foreach (x <- xs) {
            if (x > 0) Found.finish(x) else ()
        };
        None
    } with handler Found {
        def finish(value, _) = Some(value)
    }
def main(): Unit \ IO =
    match find(List#{0, 4, 9}) {
        case Some(n) => println(n)
        case None => println("没有余票")
    }
```
```text
4
```

第一个零被跳过。到 4 时，`finish` 交出答案，处理器产生 `Some(4)`。9 和块尾的 `None` 都不再求值。外部仍能通过 `Option` 区分找到和找不到。

**易错**：在循环体里只构造 `Some(x)` 就期待退出循环。普通值不会改变控制流。本例用中止请求明确指定返回边界。

**小结**：提前返回也能用局部处理器解释。普通列表查找优先考虑现成的集合函数。

## 练习

将列表改为空表，再改为 `List#{-1, 0}`。两次是否进入处理器？为何相同？

[官方：控制结构与遍历](https://doc.flix.dev/foreach.html)
