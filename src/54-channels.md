# 通道与消息传递

## 写法

`let (tx, rx) = Channel.unbuffered();` 创建无缓冲通道。`Channel.send(值, tx)` 发送，`Channel.recv(rx)` 接收。先记只用一条通道、一次发送和一次接收的情形。

```flix
def main(): Unit \ { Chan, NonDet, IO } = region rc {
    let (tx, rx) = Channel.unbuffered();
    spawn Channel.send(3 * 30, tx) @ rc;
    let amount = Channel.recv(rx);
    println("应收 ${amount}")
}
```
```text
应收 90
```

把两个端点分给两个任务。新任务算出 90 后使用 `tx`；主任务用 `rx` 等金额。如果主任务先到，它等待发送者；如果发送者先到，它等待接收者。无缓冲意味着双方要在交接时碰面。

入口效应集合中的 `Chan` 涵盖通道操作，`NonDet` 反映接收可能依赖调度，`IO` 用于打印。这个例子只有一个发送者和一个固定消息，所以最终内容可以精确预测。

**易错**：删掉 `spawn`，在同一个任务里先同步发送，再接收。发送会等接收，当前任务就走不到下一行。另一个常见问题是发送两次却只接收一次，区域出口也可能一直等待。

**小结**：为每个可能阻塞的操作标出能让它继续的另一个任务。先在纸上配对，再运行。

## 练习

两个任务分别送来 30 和 40。主任务接收两次，只打印总和。为什么无法保证第一条消息的值，却能保证总和？

[官方：Communicating with Channels](https://doc.flix.dev/concurrency.html)
