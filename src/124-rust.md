# 与 Rust Result 对照

## 写法

Rust 的 `Result<T, E>` 先写成功类型；Flix 的 `Result[e, t]` 先写错误类型。对照一段手动传播失败的 Flix 程序。

```flix
def price(n: Int32): Result[String, Int32] =
    if (n > 0) Ok(n * 30) else Err("张数无效")
def bill(n: Int32): Result[String, Int32] =
    match price(n) {
        case Err(msg) => Err(msg)
        case Ok(p) => Ok(p + 2)
    }
def main(): Unit \ IO =
    println(bill(2) == Ok(62));
    println(bill(0) == Err("张数无效"))
```
```text
true
true
```

Rust 中对应的成功路径可写成 `Ok(price(n)? + 2)`。对 `Result` 使用 `?` 时，失败会提前返回并按需要转换错误，成功才继续相加。这里把两条路径用 `match` 展开。

若希望外层临时提供一个替代单价并继续加 2，第 104 章的恢复操作可以直接做到。已经从 `bill` 返回的错误值没有自带那段等待中的加法。

**易错**：从这个例子推断两门语言的所有错误处理都一样。这里只比较返回 `Result` 的路径。

**小结**：错误值能被保存与传递，续延则让处理器有机会继续当前计算。

## 练习

写出 Rust 中“成功为 `i32`，失败为 `String`”的类型，再写 Flix 对应类型。

[官方：Flix 枚举](https://doc.flix.dev/enums.html) · [Rust Result](https://doc.rust-lang.org/std/result/)
