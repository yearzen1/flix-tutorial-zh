# 代数效应的三个角色

## 写法

`eff` 约定能问什么；业务函数调用操作；`with handler` 解释请求，并决定如何继续。只跟踪一次读价。

```flix
eff Fare { def read(): Int32 }
def order(n: Int32): Int32 \ Fare = Fare.read() * n
def main(): Unit \ IO =
    let bill = run { order(2) } with handler Fare {
        def read(_, resume) = resume(30)
    };
    println(bill)
```
```text
60
```

第一行规定回答必须是整数。第二行知道如何使用这个整数，却没有选择价格来源。第三段在请求出现时提供 30。恢复后继续做 `30 * 2`，于是整个 `run` 交出 60。

把操作想成一个带类型的问题，把处理器想成回答规则。这里还有一个普通参数传递没有直接表达的选择：处理器可以不继续，也可以从同一处继续多次。第 87、88 章会分别实验。

**易错**：把 `resume(30)` 理解成给 `bill` 直接赋值 30。它填的是 `Fare.read()` 留下的位置。

**小结**：效应把操作的使用与解释分开。回答的去向，是理解处理器的关键。

## 练习

只改处理器，使两个座位共计 50 元。再把张数改成 3，确认规则仍有效。

[官方：效应与处理器](https://doc.flix.dev/effects-and-handlers.html)
