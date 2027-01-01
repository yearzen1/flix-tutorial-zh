# 回溯搜索

## 写法

在两次选择之后，用 `Nil` 表示这条路径没有合法答案。处理器会继续拼接其余路径的结果。

```flix
eff Pick { def first(): Bool }
def plans(): List[String] =
    run {
        let a = if (Pick.first()) 1 else 2;
        let b = if (Pick.first()) 1 else 2;
        if (a == b) Nil else "${a}-${b}" :: Nil
    } with handler Pick {
        def first(_, k) = k(true) ::: k(false)
    }
def main(): Unit \ IO =
    foreach (p <- plans()) println(p)
```
```text
1-2
2-1
```

第一人选 1 时，第二人分别选 1、2。相同座位被丢弃，只留下 `1-2`。第一人的另一条路径也重新遇到第二次选择，得到 `2-1`。这就是从一个决定点返回再尝试另一种回答。

**易错**：假定分支失败会自动撤销前面已经发生的写入。这个搜索只计算不可变候选值，真正写入座位表应放在选定方案后。

**小结**：选择负责分叉，空结果负责剪掉无效路径，拼接负责汇总。

## 练习

仅保留 `a < b` 的组合。哪条原先合法的路径被剔除？两次二选一总共有多少条候选路径？

[官方：回溯与恢复](https://doc.flix.dev/effects-and-handlers.html)
