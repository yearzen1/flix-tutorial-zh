# 类型约束

## 写法

`def f(x: a): 结果类型 with 能力[a] = …`。`with` 后面的条件说明：调用者选择的 `a` 必须已经具备这项能力。

```flix
def same(x: a, y: a): Bool with Eq[a] = x == y

def main(): Unit \ IO =
    println(same(30, 30));
    println(same("A1", "B1"))
```
```text
true
false
```

先看两个 `a`。它们要求本次调用的两个参数类型相同。再看 `Eq[a]`，它要求这种类型支持相等比较。两个条件各管一件事：`same(30, "30")` 连第一关都过不了。

第 33 章的 `first` 只拿出一个值，无需知道怎样比较它。这里函数体真的使用了 `==`，因此泛型声明必须交代相应能力。类似地，向 `Set[a]` 插入元素还需要 `Order[a]`，因为树的组织依赖次序。

**易错**：误以为同一类型的任意两个值都天然可以比较。试着删掉 `with Eq[a]`，看编译器指出缺少的是哪种能力。

**小结**：类型变量负责表达一样或不同，约束负责说明允许执行什么操作。

## 练习

写 `contains(x, s)`，参数类型为 `a` 和 `Set[a]`。使用 `Set.memberOf`，补齐泛型约束，分别查整数和座位名。

[官方：Essential Traits](https://doc.flix.dev/essential-traits.html)
