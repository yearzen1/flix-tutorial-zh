# 效应排除

## 写法

在回调参数类型里写 `\ (ef - IO)`，表达回调不能携带原始 `IO`。这道限制放在接收回调的位置。

```flix
def quiet(f: Unit -> Int32 \ (ef - IO)): Int32 \ (ef - IO) =
    f()
eff Ask { def number(): Int32 }
def main(): Unit \ IO =
    let n = run { quiet(() -> Ask.number()) } with handler Ask {
        def number(_, k) = k(7)
    };
    println(n)
```
```text
7
```

`Ask.number()` 提出的是 `Ask`，满足限制。`quiet` 做的事仅仅是调用回调。真正的显示发生在 `quiet` 返回之后，因此入口仍然可以打印。

**易错**：把排除当作运行时屏蔽输出。回调若直接使用 `println`，类型检查就会阻止这次传参。反过来，排除 `IO` 也不保证其他自定义请求的外层解释一定安静。

**小结**：参数中的差集限制可传入的行为。实现里并没有自动安装处理器。

## 练习

若回调换成 `() -> { println(1); 7 }`，还能通过检查吗？把打印移到外层有什么区别？

[官方：Effect Exclusion](https://doc.flix.dev/effect-polymorphism.html)
