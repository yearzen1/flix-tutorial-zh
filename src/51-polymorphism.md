# 效果多态

## 写法

`f: Int32 -> Int32 \ ef` 把回调的效果命名为 `ef`。外层结果后面也写 `\ ef`，表达“调用这个回调需要什么效果，我就需要什么效果”。

```flix
def applyOnce(f: Int32 -> Int32 \ ef, n: Int32): Int32 \ ef = f(n)

def plusOne(n: Int32): Int32 = n + 1
def pureTotal(n: Int32): Int32 = applyOnce(plusOne, n)

def logged(n: Int32): Int32 \ IO =
    println("输入 ${n}");
    n + 1

def main(): Unit \ IO =
    println(pureTotal(5));
    println(applyOnce(logged, 5))
```
```text
6
输入 5
6
```

先看纯路径：`plusOne` 没有效果，代入后 `ef` 为空。编译器允许 `pureTotal` 保持纯函数签名。再看日志路径：传入 `logged` 时 `ef` 取 `IO`，这次调用需要放在允许输出的环境中。

与第 33 章对照：`a` 表示待确定的值类型，`ef` 表示待确定的效果。这里输入和输出从头到尾都是整数，变化的是执行回调需要的权限范围。

**易错**：认为 `ef` 能覆盖外层额外添加的所有动作。如果 `applyOnce` 自己也要打印，就得另行计入 `IO`，因为回调仍有可能是纯的。

**小结**：效果多态把高阶函数的效果和传入函数联系起来。相同的实现可以同时服务两类调用者。

## 练习

把 `applyOnce` 改成 `applyTwice`。传入记录输入并加 1 的函数，从 5 开始，打印两次记录和最后的数。

[官方：Effect Polymorphism](https://doc.flix.dev/effect-polymorphism.html)
