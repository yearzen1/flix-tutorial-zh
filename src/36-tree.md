# 递归数据类型

## 写法

`enum Pack { case Single(Int32), case Pair(Pack, Pack) }`

`Single` 能直接构造一张票。`Pair` 把两个已有的包合成一个新包。定义中再次出现自己的名字，因此可以表达多层嵌套。

```flix
enum Pack { case Single(Int32), case Pair(Pack, Pack) }

def sum(p: Pack): Int32 = match p {
    case Pack.Single(n) => n
    case Pack.Pair(l, r) => sum(l) + sum(r)
}

def main(): Unit \ IO =
    let family = Pack.Pair(Pack.Single(40), Pack.Single(20));
    let order = Pack.Pair(family, Pack.Single(20));
    println(sum(order))
```
```text
80
```

先画出最外层的两部分：左边是家庭包，右边是一张 20 元的票。右边能直接得 20。左边还得拆一次，得到 40 和 20，再合成 60。最后把 60 和 20 相加。

第 26 章用数字递减保证靠近终点。这里每次递归都进入一个更小的子包，遇到 `Single` 就停止。这种沿着数据形状进行的递归叫结构递归。

**易错**：在 `Pair` 分支调用 `sum(p)`。`p` 仍然是整个包，问题规模没有缩小。注意 `sum(l) + sum(r)` 也不是尾调用，两边的结果还要相加。

**小结**：先为每种构造器写一个分支，再看哪些字段需要递归处理。

## 练习

保持包的结构，改写为计算票数。单张免费票也算一张。用 40、20、0 三张票组成嵌套包测试。

[官方：Recursive Types](https://doc.flix.dev/enums.html)
