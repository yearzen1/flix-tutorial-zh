# State：状态管理

## 写法

用 `get(): Int32` 和 `put(n: Int32): Unit` 描述一次读取和一次替换。处理器用第 45 章的局部区域保存当前值。

```flix
eff Stock {
    def get(): Int32
    def put(n: Int32): Unit
}
def buy(): Int32 \ Stock =
    let old = Stock.get();
    Stock.put(old - 1);
    Stock.get()
def simulate(start: Int32): Int32 = region rc {
    let cell = Ref.fresh(rc, start);
    run { buy() } with handler Stock {
        def get(_, k) = k(Ref.get(cell))
        def put(n, k) = { Ref.put(n, cell); k() }
    }
}
def main(): Unit \ IO =
    println(simulate(3));
    println(simulate(3))
```
```text
2
2
```

第一次读取为 3。写入处理器先更新单元，再恢复，后续读取才看见 2。第二次 `simulate` 会创建新单元，初始值又是 3。函数外只收到一个整数。

**易错**：把 `Ref.put` 放到 `k()` 之后。这会先执行后续读取，读出旧值。这个模型也没有提供跨线程的原子扣减。

**小结**：状态语义来自处理器对请求的解释。先写入再恢复，才能保证后续计算读到更新。

## 练习

怎样让库存为 0 时保持 0？把检查放到业务函数里，然后推演 `simulate(0)`。

[官方：References](https://doc.flix.dev/references.html)
