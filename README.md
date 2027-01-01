# Flix 编程语言：从基础语法到函数式编程

为已有编程经验、初学函数式编程的读者编写。以 [Programming Flix](https://doc.flix.dev/) 为参考，重新安排讲解顺序，示例和练习独立编写。直接读 [导读](src/intro.md) 或 [目录](src/SUMMARY.md)。

| 篇 | 范围 | 练习答案 |
|---|---|---|
| [基础语法](src/01-entry.md) | 01～13 | [第一篇](src/answers.md) |
| [函数式编程](src/14-why.md) | 14～26 | [第二篇](src/answers2.md) |
| [类型建模](src/27-tuples.md) | 27～36 | [第三篇](src/answers3.md) |
| [集合与数据处理](src/37-list.md) | 37～46 | [第四篇](src/answers4.md) |
| [高级特性](src/47-modules.md) | 47～58 | [第五篇](src/answers5.md) |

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

可用环境变量 `FLIX_JAVA` 指定 Java 可执行文件。示例测试从正文与答案提取完整程序，按紧随其后的 `text` 块核对标准输出。可在 jar 路径后追加篇号（1～5）只检查一篇。每段都要独立启动编译器，全量验证需要几分钟。仅说明语法或展示错误的片段用行内代码，避免被当成完整程序。

仓库内的 [Playground 油猴脚本](docs/specs/flix-playground.md) 可选，阅读本书无需安装。其独立测试需要 jsdom 26。
