# Flix、Koka 与 OCaml

## 写法

用一个问题比较三种语言：拿到一次请求的续延后，可否连续调用两次？先运行 Flix 版本。

```flix
eff Pick { def number(): Int32 }
def square(): Int32 \ Pick =
    let n = Pick.number();
    n * n
def main(): Unit \ IO =
    let result = run { square() } with handler Pick {
        def number(_, k) = k(2) + k(3)
    };
    println(result)
```
```text
13
```

这里只有一次请求，等待的工作是平方。两次恢复分别得 4 与 9。移植这段程序时要分开核对两个问题：

| 语言 | 怎样追踪效应 | 怎样恢复 |
|---|---|---|
| Flix | 函数签名中的效应集合 | 本例同一续延可以多次恢复 |
| Koka | 类型中的效应行（effect row） | 一般操作可用多次恢复，受限操作需按声明使用 |
| OCaml 5 | 普通函数类型没有内建的效应行 | 原生续延至多恢复一次，提供深层和浅层处理接口 |

在 OCaml 5 中直接对同一个续延执行两次 `continue`，第二次会触发 `Continuation_already_resumed`。可以把纯平方写成普通函数，再分别传 2 和 3。若请求前已有动作，重新运行整个程序可能重复那些动作。

**易错**：把深层处理和多次恢复看成同一个开关。深层说的是恢复后由谁处理新请求，多次说的是同一个续延能用几次。

**小结**：比较语言时分别检查静态追踪、处理范围和恢复次数。

## 练习

若只能恢复一次，把平方抽成普通函数后，怎样计算同样的 13？为什么不能先相加再平方？

[Flix](https://doc.flix.dev/effects-and-handlers.html) · [Koka](https://koka-lang.github.io/koka/doc/book.html) · [OCaml 5](https://ocaml.org/manual/5.3/effects.html)
