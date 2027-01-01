# Flix 编程语言：从基础语法到代数效应

[![Flix](https://img.shields.io/badge/Flix-0.82.4-blue)](https://github.com/flix/flix/releases/tag/v0.82.4)
[![mdBook](https://img.shields.io/badge/mdBook-0.5.4-green)](https://github.com/rust-lang/mdBook/releases/tag/v0.5.4)
[![文档 CC BY 4.0](https://img.shields.io/badge/docs-CC_BY_4.0-blue)](LICENSE.md)
[![代码 MIT](https://img.shields.io/badge/code-MIT-green)](LICENSE.md)

**[在线阅读](https://yearzen1.github.io/flix-tutorial-zh/)** · [完整目录](src/SUMMARY.md) · [中英文术语表](src/glossary.md)

一张票只查一次价格，为什么后面的计算可以执行两次？从 [第 86 章的五行输出](src/86-order.md) 开始，分别试试不恢复、恢复一次和恢复两次，再到[订单系统](src/116-orders.md)检查有没有重复扣款。

全书六篇 127 章，包含 186 段独立程序和 127 道练习。前五篇提供完整答案程序，第六篇按原例给出修改方法、推演和预期结果。

为已有编程经验、初学函数式编程的读者编写。以 [Programming Flix](https://doc.flix.dev/) 为参考，重新安排讲解顺序，示例和练习独立编写。直接读 [导读](src/intro.md) 或 [目录](src/SUMMARY.md)。

| 篇 | 范围 | 练习答案 |
|---|---|---|
| [基础语法](src/01-entry.md) | 01～13 | [第一篇](src/answers.md) |
| [函数式编程](src/14-why.md) | 14～26 | [第二篇](src/answers2.md) |
| [类型建模](src/27-tuples.md) | 27～36 | [第三篇](src/answers3.md) |
| [集合与数据处理](src/37-list.md) | 37～46 | [第四篇](src/answers4.md) |
| [高级特性](src/47-modules.md) | 47～58 | [第五篇](src/answers5.md) |
| [代数效应与面向效应编程](src/59-boundary.md) | 59～127 | [第六篇](src/answers6.md) |

## 代数效应专题

| 章节 | 学习目标 |
|---|---|
| [59～66](src/59-boundary.md) | 从纯函数、依赖注入和异常理解请求 |
| [67～78](src/67-types.md) | 读懂效应集、效应多态、关联效应和多态效应 |
| [79～96](src/79-declare.md) | 追踪续延、多次恢复和处理器嵌套 |
| [97～106](src/97-exception.md) | 实现 Reader、Writer、State、回溯和有界重试 |
| [107～116](src/107-clock.md) | 用可重复的内存示例模拟外部服务，测试订单 |
| [117～127](src/117-algebra.md) | 对照 CPS、Monad、Rust、Haskell、Koka 与 OCaml，估算分支成本 |

## 阅读

安装 [mdBook 0.5.4](https://github.com/rust-lang/mdBook/releases/tag/v0.5.4)，在仓库根目录运行：

```sh
mdbook build
```

双击 `book/index.html` 可离线阅读。开发时运行 `mdbook serve --open`，默认地址为 http://localhost:3000/ 。发布静态网站时使用整个 `book/` 目录。Git 只管理源码。

搜索框支持中文连续词组（如「变量遮蔽」）；英文分词无结果时也会按原文查找。代码框右上角可复制。点击「在 Playground 打开」会把示例放进网址，需联网，打开后点击 Run。若浏览器不支持压缩链接，请复制示例到 [Playground](https://play.flix.dev/)。网站编译器可能随时升级。

## 校验

构建后使用 Node.js 22 检查目录、代码高亮和链接编码。执行示例还需 Java 21+ 与 [Flix 0.82.4](https://github.com/flix/flix/releases/tag/v0.82.4)：

```sh
node --test tests/book.cjs
node tests/examples.cjs /path/to/flix.jar
```

可用环境变量 `FLIX_JAVA` 指定 Java 可执行文件。示例测试从正文与答案提取完整程序，按紧随其后的 `text` 块核对标准输出。可在 jar 路径后追加篇号（1～6）只检查一篇，例如 `node tests/examples.cjs flix.jar 6 83 88` 检查第 83～88 章。每段都要独立启动编译器，全量验证需要几分钟。仅说明语法或展示错误的片段用行内代码，避免被当成完整程序。

仓库内的 [Playground 油猴脚本](docs/specs/flix-playground.md) 可选，阅读本书无需安装。其独立测试需要 jsdom 26。

## 许可

原创教程文字使用 CC BY 4.0，示例与仓库代码使用 MIT。详见[许可说明](LICENSE.md)。本书为独立中文教程，外部参考资料的权利归各自作者。
