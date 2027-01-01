# 递归规则与不动点

## 写法

`结论 :- 前提一, 前提二.` 从右往左读：“若右边的前提同时成立，就补上左边的结论。”每条规则以句点结束，多条规则放进 `#{ … }`。

```flix
def reachable(src: Int32, dst: Int32): Bool =
    let facts = inject Set#{(1, 2), (2, 3), (3, 4)} into Link/2;
    let rules = #{
        Reach(x, y) :- Link(x, y).
        Reach(x, z) :- Reach(x, y), Link(y, z).
    };
    let hits = query facts, rules select true from Reach(src, dst);
    not Vector.isEmpty(hits)

def main(): Unit \ IO =
    println(reachable(1, 4));
    println(reachable(4, 1))
```
```text
true
false
```

第一条规则建立起点：直达的地方一定能到。第二条规则两边都提到 `Reach`，产生递归。右侧的两个 `y` 要取同一个值，这样前一段的终点才接得上后一段的起点。

在纸上按轮次推导，每轮只列新增事实：

| 轮次 | 新增的 `Reach` |
|---|---|
| 1 | `(1,2)`、`(2,3)`、`(3,4)` |
| 2 | `(1,3)`、`(2,4)` |
| 3 | `(1,4)` |
| 4 | 没有新增 |

继续应用同一套规则，集合已经不再变化。这就是这里的**不动点**（fixpoint）。程序描述关系如何增长，由求解器安排计算。对这个有限图，重复推导出同一对节点不会增加新事实。

**易错**：只写第二条规则。开始时没有任何 `Reach`，也就找不到第一段路径。另一个细节是方向：1 能走到 4，不保证 4 能走回 1。

**小结**：找到初始事实、扩展规则和停止条件，就能手工核对一个小型递归查询。

## 练习

用 `1 → 2 → 3 → 1` 的环替换原图。查询 `1 → 1` 和 `1 → 4`。图中没有自环边，为什么仍能回到 1？

[官方：Fixpoint computations](https://doc.flix.dev/fixpoints.html)
