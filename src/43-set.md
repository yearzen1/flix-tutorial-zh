# Set 去重与成员判断

## 写法

`Set#{元素, …}` 创建集合。`Set.memberOf(x, s)` 回答某个值是否属于集合，`Set.insert(x, s)` 返回加入该值后的集合。

```flix
def main(): Unit \ IO =
    let sold = Set#{"A1", "B1"};
    let next = Set.insert("A2", sold);
    println(Set.memberOf("A2", sold));
    println(Set.memberOf("A2", next));
    println(Set.size(Set.insert("A2", next)))
```
```text
false
true
3
```

第一个集合有两个已售座位。第二行生成一份包含 A2 的新集合。前两次查询分别针对旧值和新值，所以得到不同答案。再插入相同的 A2，集合大小仍为 3。

如果要统计一张票被扫描了几次，用列表能保留每次扫描；如果要知道多少个不同座位已经入场，用集合更直接。Flix 的 `Set` 基于有序树，元素需要能比较次序。第 49 章会把这个条件写入函数签名。

**易错**：保留旧变量 `sold` 却期待里面多了 A2。不可变集合的插入结果要显式接住。

**小结**：集合适合唯一性和成员查询，重复出现的次数会丢失。

## 练习

两个入口分别扫描了 A1、A2 和 A2、B1。用 `Set.union` 合并，打印实际入场座位数，并检查 B2 是否已经入场。

[官方：Sets](https://doc.flix.dev/sets-and-maps.html)
