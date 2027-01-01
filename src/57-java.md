# Java 互操作

## 写法

`import 包名.类名` 引入 Java 类，`new 类名(参数)` 创建对象，`对象.方法名(参数)` 调用方法。这里选择 `java.io.File`，只拆分路径文字，无需实际读写磁盘。

```flix
import java.io.File

def leaf(path: String): String \ IO =
    let file = new File(path);
    file.getName()

def main(): Unit \ IO =
    println(leaf("tickets/A12.txt"))
```
```text
A12.txt
```

第一行告诉编译器 `File` 对应哪个 JVM 类。`new File(path)` 构造一个路径对象。`getName()` 只取最后一段，包含扩展名。即使当前目录里没有 `tickets` 文件夹，这个示例也能完成。

对照第 47 章：`use` 引用 Flix 模块成员，`import` 在这里引入 Java 类。再对照第 29 章：记录字段写 `ticket#price`，对象方法调用写 `file.getName()`。

调用 Java 代码要考虑 Flix 类型系统看不到的行为。这里给 `leaf` 标出 `IO`，把跨语言调用集中放在一个函数里。若换成真实文件读取，还要考虑路径不存在和 Java 异常等情况。

**易错**：用 `getName()` 的结果推断文件一定存在。它只处理路径。在线环境还可能限制 Java API；本章可直接使用本地 JDK 或 JRE 验证。

**小结**：先核对类名、参数和返回类型，再明确哪些检查需要调用者自己完成。

## 练习

用 `new File("archive", "orders.csv")` 构造两段路径，分别打印 `getParent()` 和 `getName()`。为什么不用断言完整路径中的分隔符？

[官方：创建对象](https://doc.flix.dev/creating-objects.html) · [调用方法](https://doc.flix.dev/calling-methods.html)
