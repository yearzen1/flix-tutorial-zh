# 定义效应操作

## 写法

给 `ask` 增加 `key: String`。请求者向处理器送出一个字符串，处理器通过恢复函数送回整数。

```flix
eff Ask { def ask(key: String): Int32 }
def main(): Unit \ IO =
    run {
        println(Ask.ask("成人"));
        println(Ask.ask("儿童"))
    } with handler Ask {
        def ask(key, resume) =
            resume(if (key == "成人") 40 else 20)
    }
```
```text
40
20
```

第 79 章的 `_` 现在换成了 `key`。第一次进入处理器它是“成人”，第二次是“儿童”。两个请求使用相同操作，携带的数据不同。

请把 `key` 和 `resume` 分开标记。前者是调用者显式给出的值；后者由处理机制提供，描述问题得到回答以后还要做什么。

**易错**：把所有非成人票都定成 20。示例限定输入只有两种；开放输入应返回 `Option` 或先验证票种。

**小结**：操作参数决定发出什么，返回类型决定能收回什么。

## 练习

增加“老年”价格 25 的判断。这个变化是否需要新建一个效应？

[官方：操作参数](https://doc.flix.dev/effects-and-handlers.html)
