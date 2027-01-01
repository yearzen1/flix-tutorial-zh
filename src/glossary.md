# 中英文术语表

读 `def call(f: Int32 -> Int32 \ ef): Int32 \ ef = f(3)` 时，先认两层箭头和返回位置，再看反斜杠。这里 `ef` 代表调用 `f` 时的效应。把 `f` 传进来和实际调用它是两步。

| 英文 | 本书用语 | 读代码时问什么 |
|---|---|---|
| Effect | 效应 | 求值时可能提出什么请求或发生什么行为？ |
| Side effect | 副作用 | 是否真的打印、写入文件或改变了可观察状态？ |
| Effect system | 效应系统 | 编译器怎样检查这些行为？ |
| Algebraic effects | 代数效应 | 计算提出哪些操作，谁可以解释它们？ |
| Effect handler | 效应处理器 | 遇到操作时如何回答，是否继续？ |
| Operation | 操作 | 请求带什么参数，调用点期待什么类型？ |
| Continuation | 续延 | 从请求处到当前处理边界还有哪些计算？ |
| Resumption | 恢复 | 用什么值让续延继续执行？ |
| Multi-shot | 多次恢复 | 同一个续延会被调用几次？ |
| Deep handler | 深层处理器 | 恢复后的同类请求是否仍归这个处理器管？ |
| Dynamic scope | 动态作用域 | 当前调用路径上哪一层处理器接到请求？ |
| Effect set | 效应集合 | 哪些效应可能出现？集合不记录顺序和次数。 |
| Effect variable | 效应变量 | `ef` 在本次调用中代表什么集合？ |
| Effect inference | 效应推断 | 编译器从表达式推导出了什么？ |
| Effect exclusion | 效应排除 | 回调明确不允许具有哪项效应？ |
| Associated effect | 关联效应 | 哪个 Trait 实例决定了效应？ |
| Effect polymorphism | 效应多态 | 函数是否随回调的效应变化？ |
| Polymorphic effect | 多态效应 | 效应声明本身是否接受类型参数，如 `Emit[t]`？ |
| Effectful function | 有效应的函数 | 调用它需要哪些效应？ |
| Effect-oriented programming | 面向效应编程 | 哪些决定留给调用边界？ |
| Continuation-passing style | 续延传递风格（CPS） | 下一步是否被写成显式函数参数？ |

一个 `Ask` 请求可以由纯处理器提供常数，整个程序不必访问网络。相反，处理器若在回答时打印，处理了 `Ask` 之后仍会留下 `IO`。遇到这两个词时，把“可能提出的请求”和“实际发生的外部动作”分开想。
