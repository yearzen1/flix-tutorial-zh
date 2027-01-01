# 目录

[导读：每次只改一处](intro.md)

# 第一部分　基础语法

- [认识 Flix：读懂程序的外框](01-entry.md)
- [Hello World：第一次输出](02-hello.md)
- [注释与代码结构](03-comments.md)
- [数字与数学运算](04-numbers.md)
- [用 let 给结果命名](05-let.md)
- [数据类型：读懂字面量](06-types.md)
- [类型推断与类型标注](07-inference.md)
- [字符与字符串](08-strings.md)
- [字符串插值](09-interpolation.md)
- [布尔值与逻辑运算](10-logic.md)
- [条件表达式](11-conditions.md)
- [作用域与变量遮蔽](12-scope.md)
- [表达式与分号](13-sequence.md)

# 第二部分　函数式编程

- [为什么需要函数](14-why.md)
- [定义与调用](15-call.md)
- [参数与返回值](16-parameters.md)
- [Unit 的唯一值](17-unit.md)
- [纯函数与副作用](18-purity.md)
- [读懂函数类型](19-signatures.md)
- [匿名函数与 Lambda](20-lambda.md)
- [高阶函数](21-higher.md)
- [闭包：记住定义处的值](22-closures.md)
- [柯里化与部分应用](23-curry.md)
- [管道运算符](24-pipe.md)
- [函数组合](25-compose.md)
- [递归与尾递归](26-recursion.md)

# 第三部分　数据结构与类型建模

- [元组](27-tuples.md)
- [解构绑定](28-destructure.md)
- [记录与字段更新](29-records.md)
- [枚举与构造器](30-enums.md)
- [模式匹配](31-match.md)
- [代数数据类型](32-adt.md)
- [泛型与类型参数](33-generics.md)
- [Option：值可能缺席](34-option.md)
- [Result：保留错误原因](35-result.md)
- [递归数据类型](36-tree.md)

# 第四部分　集合与数据处理

- [列表的头与尾](37-list.md)
- [foreach 遍历](38-foreach.md)
- [map 逐项转换](39-map.md)
- [filter 保留一部分](40-filter.md)
- [foldLeft 逐步归并](41-fold.md)
- [列表推导](42-comprehension.md)
- [Set 去重与成员判断](43-set.md)
- [Map 按键查找](44-dictionary.md)
- [Region 与局部可变性](45-region.md)
- [数组读写](46-array.md)

# 第五部分　高级特性

- [模块与可见性](47-modules.md)
- [Trait 与 Instance](48-traits.md)
- [类型约束](49-constraints.md)
- [效应系统](50-effects.md)
- [效应多态](51-polymorphism.md)
- [自定义效应与处理器](52-handlers.md)
- [结构化并发](53-concurrency.md)
- [通道与消息传递](54-channels.md)
- [Datalog 事实与查询](55-facts.md)
- [递归规则与不动点](56-rules.md)
- [Java 互操作](57-java.md)
- [综合练习：结算一批订单](58-checkout.md)

# 第六部分　代数效应与面向效应编程

## 为什么需要代数效应

- [纯函数的边界](59-boundary.md)
- [如何观察副作用](60-observe.md)
- [函数签名隐藏了什么](61-hidden.md)
- [沿调用链追踪副作用](62-chain.md)
- [依赖注入](63-injection.md)
- [从异常理解控制转移](64-exceptions.md)
- [用生成器理解暂停](65-pause.md)
- [代数效应的三个角色](66-roles.md)

## Flix 效应系统

- [类型与效应](67-types.md)
- [空效应集合](68-empty.md)
- [IO 效应](69-io.md)
- [组合多个效应](70-combine.md)
- [效应推断](71-inference.md)
- [效应传播与处理边界](72-propagation.md)
- [效应多态](73-polymorphism.md)
- [效应变量](74-variables.md)
- [效应集合运算](75-sets.md)
- [效应排除](76-exclusion.md)
- [关联效应](77-associated.md)
- [多态效应](78-parameterized.md)

## 代数效应核心机制

- [用 eff 声明请求](79-declare.md)
- [定义效应操作](80-operations.md)
- [调用效应操作](81-invoke.md)
- [run 与 with handler](82-run.md)
- [控制权转移](83-transfer.md)
- [续延的边界](84-continuation.md)
- [resume 的输入和返回值](85-resume.md)
- [暂停与恢复的顺序](86-order.md)
- [不恢复：中止](87-abort.md)
- [多次恢复](88-multishot.md)
- [可恢复效应](89-resumable.md)
- [Void 与不可恢复操作](90-void.md)
- [动态作用域](91-dynamic.md)
- [深层处理器](92-deep.md)
- [嵌套处理器](93-nesting.md)
- [处理器组合与次序](94-composition.md)
- [消除请求与剩余效应](95-residual.md)
- [自定义控制流](96-control.md)

## 经典编程模型

- [异常处理](97-exception.md)
- [Reader 环境读取](98-reader.md)
- [Writer 日志收集](99-writer.md)
- [State 状态管理](100-state.md)
- [非确定性选择](101-choice.md)
- [回溯搜索](102-search.md)
- [生成器式逐项处理](103-generator.md)
- [可恢复错误](104-recovery.md)
- [提前返回](105-return.md)
- [有界重试](106-retry.md)

## 工程实践

- [时间](107-clock.md)
- [随机数](108-random.md)
- [文件系统](109-files.md)
- [HTTP 请求](110-http.md)
- [数据库访问](111-database.md)
- [用处理器注入依赖](112-injection.md)
- [Mock 测试](113-mock.md)
- [分离业务与基础设施](114-boundaries.md)
- [切换运行环境](115-environments.md)
- [可测试的订单系统](116-orders.md)

## 理论与语言对比

- [为什么叫代数](117-algebra.md)
- [操作与解释](118-interpret.md)
- [续延传递风格 CPS](119-cps.md)
- [与异常对照](120-compare-errors.md)
- [与协程对照](121-coroutines.md)
- [与 Monad 对照](122-monad.md)
- [与依赖注入对照](123-compare-di.md)
- [与 Rust Result 对照](124-rust.md)
- [与 Haskell IO 对照](125-haskell.md)
- [Flix、Koka 与 OCaml](126-languages.md)
- [性能与局限性](127-cost.md)

---

[第一篇答案：基础语法](answers.md)
[第二篇答案：函数式编程](answers2.md)
[第三篇答案：类型建模](answers3.md)
[第四篇答案：集合](answers4.md)
[第五篇答案：高级特性](answers5.md)
[第六篇答案：代数效应](answers6.md)
[中英文术语表](glossary.md)
