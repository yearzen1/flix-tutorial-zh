# 数据库访问：用主键查订单

## 写法

`Orders.amount(id)` 描述按编号查金额的操作。把表保存在处理器的环境里，查询者只接触业务数据。

```flix
eff Orders { def amount(id: Int32): Option[Int32] }
def receipt(id: Int32): String \ Orders =
    match Orders.amount(id) {
        case None => "查无订单"
        case Some(p) => "实付 ${p}"
    }
def main(): Unit \ IO =
    let table = Map#{7 => 0, 8 => 60};
    run {
        println(receipt(7));
        println(receipt(9))
    } with handler Orders {
        def amount(id, k) = k(Map.get(id, table))
    }
```
```text
实付 0
查无订单
```

7 号是赠票，行存在，金额为零。9 号没有对应行。若把缺失都补成 0，就无法解释为什么一笔不存在的订单也能开票。

**易错**：把内存表的验证当作真实数据库验证。连接失败、并发修改与事务隔离都要另做集成测试。

**小结**：先定义查询的业务语义，再为数据库驱动写具体处理器。

## 练习

补入 9 号订单，金额为 30。再考虑若数据库离线，能否用 `None` 表示？

[官方：效应与处理器](https://doc.flix.dev/effects-and-handlers.html)
