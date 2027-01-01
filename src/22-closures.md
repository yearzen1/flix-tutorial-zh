# 闭包：记住定义处的值

## 写法

`def make(cut: Int32): Int32 -> Int32 = price -> price - cut`

先遮住等号右边。返回位置写着箭头，表示调用 `make` 后还会得到一个可调用的值。

```flix
def make(cut: Int32): Int32 -> Int32 =
    price -> price - cut

def main(): Unit \ IO =
    let small = make(5);
    let large = make(12);
    println(small(60));
    println(large(60))
```
```text
55
48
```

Lambda 只声明了 `price`。另一个名字 `cut` 来自外层函数。创建 `small` 时，外层参数是 5；创建 `large` 时是 12。两次 `make` 都已经结束，但各自生成的函数还能使用当时的值。

把一段函数代码和它需要保留的外部绑定放在一起，就是闭包（closure）。可以把 `small` 在纸上展开为 `price -> price - 5`，再代入 60。

**易错**：期待在 `main` 里直接使用 `cut`。闭包保留了对这个值的访问，调用者能用的是返回的函数，外层参数名不会进入调用者的作用域。

**小结**：定义时确定 `cut`，使用时传入 `price`。分清两个时间点就能跟踪闭包。

## 练习

写 `atLeast(limit)` 生成资格判断函数。固定门槛为 80，分别检查 79、80。

[官方：函数值](https://doc.flix.dev/functions.html)
