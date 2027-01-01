# foldLeft 逐步归并

## 写法

`List.foldLeft((累计值, 当前项) -> 新累计值, 初值, 列表)`。第 26 章手写的累加器在这里变成第一个参数。每一步的结果会成为下一步的累计值。

```flix
def balance(costs: List[Int32]): Int32 =
    List.foldLeft((left, cost) -> left - cost, 100, costs)

def main(): Unit \ IO =
    println(balance(List#{30, 20, 10}));
    println(balance(Nil))
```
```text
40
100
```

从 100 元余额开始，依次扣款。把本轮结果抄到下一行的第一列。

| 进入本轮的余额 | 扣款 | 交给下一轮 |
|---|---|---|
| 100 | 30 | 70 |
| 70 | 20 | 50 |
| 50 | 10 | 40 |

没有消费记录时，更新函数一次也不会被调用，因此返回初值 100。初值应表达开始遍历之前的状态。

**易错**：写成 `cost - left`。用加法练习时不容易发现两个位置写反，减法第一轮就会算出负数。

**小结**：`map` 为每项留下一个结果；`foldLeft` 将整张表交给一个不断更新的累计值。

## 练习

用二元组 `(总额, 张数)` 当累计值，一次遍历 30、0、20。免费票也要计入张数。打印总额和张数。

[官方：List.foldLeft](https://doc.flix.dev/lists.html)
