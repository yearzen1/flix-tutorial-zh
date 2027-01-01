# 有界重试

## 写法

把“一次尝试”写成单独操作。失败时用递归重新发起尝试，剩余次数递减。只在拿到最终结果后恢复请求者。

```flix
eff Fetch { def read(): Option[Int32] }
def once(n: Int32): Option[Int32] =
    if (n < 3) None else Some(40)
def retry(n: Int32, limit: Int32): Option[Int32] =
    if (n > limit) None else match once(n) {
        case None => retry(n + 1, limit)
        case Some(p) => Some(p)
    }
def main(): Unit \ IO =
    run {
        match Fetch.read() {
            case Some(p) => println(p)
            case None => println("失败")
        }
    } with handler Fetch {
        def read(_, k) = k(retry(1, 3))
    }
```
```text
40
```

`once` 是可重复实验的假实现：前两次缺失，第三次成功。`limit` 是总尝试次数，包含第一次。处理器执行三次读取，业务代码却只收到一次最终回答。

**易错**：把重试写成多次调用 `k`。那会重复读取之后的业务动作，而非再次执行读取。真实服务还应区分暂时故障与永久错误，并限制超时与非幂等写入。

**小结**：先画出希望重做的范围。重试操作与重复续延解决不同问题。

## 练习

将上限改成 2，列出 `once` 实际收到的参数。最后会调用几次 `k`？

[官方：处理器与重试](https://doc.flix.dev/http-and-https.html)
