# 文件系统：缺失和空文件

## 写法

`read(path: String): Option[String]` 只区分找到与缺失。先用内存映射模拟一个目录。

```flix
eff Files { def read(path: String): Option[String] }
def load(path: String): String \ Files =
    match Files.read(path) {
        case Some(s) => "[${s}]"
        case None => "缺失"
    }
def main(): Unit \ IO =
    let disk = Map#{"note" => ""};
    run {
        println(load("note"));
        println(load("other"))
    } with handler Files {
        def read(path, k) = k(Map.get(path, disk))
    }
```
```text
[]
缺失
```

第一次查到 `Some("")`，空内容仍被括号包住。第二次查不到键，才选择缺失分支。程序没有打开磁盘上的文件。

**易错**：真实文件还可能因权限不足或编码错误读不出来。把所有错误映射为 `None`，会让调用者误以为可以新建文件。

**小结**：让返回类型保留业务需要区分的情况，文件访问细节集中在处理器。

## 练习

改用 `Result[String, String]`，分别表达空文件和拒绝访问。调用者怎样分支？

[官方：效应处理](https://doc.flix.dev/effects-and-handlers.html)
