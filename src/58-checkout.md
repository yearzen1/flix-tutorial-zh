# 综合练习：结算一批订单

## 写法

最后一章只组合已经见过的写法。先写出每一步的类型，再把函数接起来。

| 步骤 | 输入 | 输出 |
|---|---|---|
| 检查并计价 | 张数 `Int32` | `Result[String, Int32]` |
| 更新账本 | `(收入, 拒单数)` 和一条计价结果 | 新的 `(收入, 拒单数)` |
| 报表 | 最终二元组 | `Unit \ IO` |

票价 30 元，只接受 1～6 张的订单。每笔满 60 减 5。错误订单不产生收入，仍要计入拒单数。先用纸笔算一遍 `2、0、1、7` 的结果。

```flix
def quote(n: Int32): Result[String, Int32] =
    if (n < 1 or n > 6) Err("数量无效")
    else {
        let raw = n * 30;
        Ok(if (raw >= 60) raw - 5 else raw)
    }

def addOrder(acc: (Int32, Int32), item: Result[String, Int32]): (Int32, Int32) =
    let (money, errors) = acc;
    match item {
        case Ok(p) => (money + p, errors)
        case Err(_) => (money, errors + 1)
    }

def main(): Unit \ IO =
    let orders = List#{2, 0, 1, 7};
    let (total, rejected) = orders
        |> List.map(quote)
        |> List.foldLeft(addOrder, (0, 0));
    println("收入 ${total} 元，拒单 ${rejected} 笔")
```
```text
收入 85 元，拒单 2 笔
```

## 怎样核对一条长管道

先沿 `map` 走：四笔输入仍对应四条结果。第二笔和第四笔虽无效，但被 `Err` 保留。再沿 `foldLeft` 走：

| 张数 | 这一笔 | 更新后的账本 |
|---|---|---|
| 2 | 满额，实付 55 | `(55, 0)` |
| 0 | 无效 | `(55, 1)` |
| 1 | 实付 30 | `(85, 1)` |
| 7 | 无效 | `(85, 2)` |

如果最后数字不符，先单独检查 `quote` 的边界 0、1、2、6、7，再拿一个已知账本和一条 `Ok` 或 `Err` 核对 `addOrder`。两个函数都不打印，容易分开验证。只有最后一行需要决定中文报表的格式。

## 易错：太早丢掉失败记录

先用 `filter` 删除不合法的订单，收入仍然是 85 元，但后面再也数不出两笔失败。选择数据结构之前，先把最终报表需要的信息列完整。

**小结**：用类型描述每一步需要什么、承诺交出什么。让计算单独成立，再在入口把结果交给外界。读到这里，可以带着这些问题回看[官方导读](https://doc.flix.dev/)中的完整程序。

## 练习

保留计价规则，将账本换成记录，增加成功笔数 `accepted`。用 `1、2、6、7、0` 验证，并加一组空列表。要求成功数与拒单数之和等于输入长度，空表各项均为零。先只改累计函数，再改报表。

[核对最终账本](answers5.md#58-一份可核对的账本) · [官方：列表操作](https://doc.flix.dev/lists.html) · [记录](https://doc.flix.dev/records.html)
