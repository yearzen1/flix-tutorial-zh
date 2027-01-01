# 效应变量

## 写法

`a -> b \ e` 中，`a`、`b` 代表值类型，`e` 代表效应集。将它们分别代入，先别把两类变量混起来。

```flix
def pass(f: a -> b \ e, x: a): b \ e = f(x)
def name(n: Int32): String = "A${n}"
def show(s: String): Unit \ IO = println(s)
def main(): Unit \ IO =
    let seat = pass(name, 3);
    pass(show, seat)
```
```text
A3
```

| 调用 | `a` | `b` | `e` |
|---|---|---|---|
| `pass(name, 3)` | Int32 | String | `{}` |
| `pass(show, seat)` | String | Unit | `IO` |

两次调用各自确定一组参数。同一个 `e` 在一次签名里表达关联，不会让后续所有调用永久固定到同一效应。

**易错**：认为 `e` 是运行时能拿来打印的值。它只占据类型签名中的效应位置。

**小结**：把一次调用的具体类型和具体效应各写一列，有助于定位不匹配的地方。

## 练习

为 `pass(x -> x >= 3, 4)` 写出三列，并判断结果能否交给 `show`。

[官方：效应变量](https://doc.flix.dev/effect-polymorphism.html)
