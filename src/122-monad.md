# 与 Monad 对照

## 写法

先用 `Option` 写出一种具体的 `bind`：接收可能缺失的值，再接收一个可能失败的下一步。

```flix
def nextStep(x: Option[a], f: a -> Option[b]): Option[b] =
    match x {
        case None => None
        case Some(v) => f(v)
    }
def discount(p: Int32): Option[Int32] =
    if (p >= 5) Some(p - 5) else None
def main(): Unit \ IO =
    println(nextStep(Some(30), discount) == Some(25));
    println(nextStep(None, discount) == None)
```
```text
true
true
```

`Some` 把普通值放入上下文，`nextStep` 连接两段计算。对 `Option`，缺失时跳过下一步。可以手算一条 Monad 定律：`nextStep(Some(x), f)` 应等于 `f(x)`，展开匹配即可验证。完整约定还包括右单位律和结合律。

第 97 章用处理器中止，业务代码中间仍可直接使用整数，到边界再变成 `Result`。这里每一步都显式交出 `Option`。两种写法把决定是否继续的规则放在不同位置。

**易错**：把 Monad 等同于错误处理。列表也可以定义连接操作，用于表达多个候选结果。

**小结**：从具体的包装与连接规则入手，再比较控制权由谁掌握。

## 练习

展开 `nextStep(Some(3), discount)`。它与第一个参数为 `None` 时都返回什么？执行过程有何区别？

[官方：函数](https://doc.flix.dev/functions.html)
