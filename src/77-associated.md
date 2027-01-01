# 关联效应

## 写法

在 Trait 中写 `type Aef: Eff` 留出效应位置。方法用 `ReadTag.Aef[t]` 引用它，具体实例再决定这个位置填什么。

```flix
trait ReadTag[t] {
    type Aef: Eff
    pub def read(x: t): Int32 \ ReadTag.Aef[t]
}
instance ReadTag[Int32] {
    type Aef = {}
    pub def read(x: Int32): Int32 = x
}
instance ReadTag[Bool] {
    type Aef = { IO }
    pub def read(x: Bool): Int32 \ IO = {
        println("检查标志");
        if (x) 1 else 0
    }
}
def main(): Unit \ IO =
    println(ReadTag.read(7));
    println(ReadTag.read(true))
```
```text
7
检查标志
1
```

先把 `t` 代成 `Int32`。对应实例选空集，只返回数字。再代成 `Bool`，实例选 `IO`，因此能先打印。两个实现的返回类型都保持整数。

**易错**：在 Trait 里直接承诺纯函数，却在某个实例里额外声明 `IO`。实例必须满足原签名；需要在约定中给差异留出位置。

**小结**：第 74 章由回调决定效应，这一章由类型对应的实例决定效应。

## 练习

增加 `ReadTag[String]`，固定返回 0 且不打印。其 `Aef` 应怎样定义？

[官方：Associated Effects](https://doc.flix.dev/associated-effects.html)
