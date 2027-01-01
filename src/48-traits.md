# Trait 与 Instance

## 写法

`trait 名字[t] { pub def 操作(x: t): 返回类型 }` 描述一种能力。`instance 名字[具体类型] { … }` 给出该类型的实际做法。

```flix
trait Tag[t] {
    pub def label(x: t): String
}

instance Tag[Int32] {
    pub def label(x: Int32): String = "编号 ${x}"
}

instance Tag[String] {
    pub def label(x: String): String = "座位 ${x}"
}

def main(): Unit \ IO =
    println(Tag.label(7));
    println(Tag.label("A7"))
```
```text
编号 7
座位 A7
```

第一段只约定操作名称、参数和返回类型，没有函数体。第二段把 `t` 具体化为 `Int32`，第三段对应 `String`。两段都承诺返回一段文字。

看调用点 `Tag.label(7)`：编译器从实参知道 `t` 为 `Int32`，据此选中整数实例。传入 `"A7"` 时，选择字符串实例。调用者没有写判断输入类型的分支。

什么时候值得这样做？如果多种类型都有“生成标签”这个共同操作，而且接下来要让同一段泛型代码处理它们，Trait 可以把这一要求写清楚。

**易错**：把 `Tag` 当作能直接创建的票。它描述类型支持的操作；实际传给 `label` 的仍是整数或字符串。

**小结**：Trait 写共同约定，Instance 为某个类型补上实现。

## 练习

为 `Bool` 定义 `Tag` 实例，真值返回“已支付”，假值返回“待支付”。分别测试两个值。

[官方：Traits](https://doc.flix.dev/traits.html)
