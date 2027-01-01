# 与 Haskell IO 对照

## 写法

观察 `Unit -> Unit \ IO`。把一个打印动作放入无参函数，先传递它，再决定何时调用。

```flix
def twice(action: Unit -> Unit \ IO): Unit \ IO =
    action();
    action()
def main(): Unit \ IO =
    let action = () -> println("出票");
    println("准备");
    twice(action)
```
```text
准备
出票
出票
```

Haskell 的 `putStrLn "出票"` 具有 `IO ()` 类型，表示一个可以组合的动作。把它绑定到名字再用 `action >> action` 顺序组合，运行组合后的动作时会输出两次。

Flix 在调用 `println` 时执行打印，表达式交出 `()`，调用效应为 `IO`。这里为了推迟执行，显式包了一层 Lambda。两边都可以组织动作，但类型中 `IO` 出现的位置不同。

**易错**：把 Flix 的 `let action = println("出票")` 当成保存一个待执行动作。这时已经打印，保存的只是单位值。

**小结**：读跨语言示例时问清名字绑定的是动作、函数还是执行后的值。

## 练习

将 `twice(action)` 改成 `action()`，同时删掉未使用的 `twice`。预测顺序和次数。

[官方：Flix 原始效应](https://doc.flix.dev/primitive-effects.html) · [Haskell IO](https://www.haskell.org/onlinereport/haskell2010/haskellch7.html)
