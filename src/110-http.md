# HTTP 请求：状态码与正文

## 写法

`get(path: String): (Int32, String)` 把 HTTP 响应缩小到状态码和正文。用固定路由表演练两种响应。

```flix
eff Web { def get(path: String): (Int32, String) }
def status(path: String): String \ Web =
    let (code, body) = Web.get(path);
    if (code == 200) body else "失败 ${code}"
def main(): Unit \ IO =
    run {
        println(status("/seats"));
        println(status("/old"))
    } with handler Web {
        def get(path, k) =
            k(if (path == "/seats") (200, "余票 3") else (404, "missing"))
    }
```
```text
余票 3
失败 404
```

处理器按路径构造响应，没有发送网络请求。即使 404 也带正文，业务函数仍先看状态码，避免把错误页显示成余票。

**易错**：把连接超时当成 404。超时可能根本没收到响应。可以把结果扩展为 `Result[String, (Int32, String)]`，先匹配传输结果再检查状态。

**小结**：分清拿不到响应、收到错误状态和正常返回三种路径。

## 练习

增加 `/busy` 返回 503，预测显示文字。它与请求超时在哪一步不同？

[官方：效应系统](https://doc.flix.dev/effect-system.html)
