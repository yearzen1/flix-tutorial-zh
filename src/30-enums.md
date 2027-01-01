# 枚举与构造器

## 写法

`enum 类型名 { case 选项一, case 选项二 }` 声明有限个合法选项。写 `类型名.选项一` 就构造了其中一个值。

```flix
enum Ticket {
    case Adult,
    case Child
}

def issue(): Ticket = Ticket.Child

def main(): Unit \ IO =
    let ticket = issue();
    let child = match ticket {
        case Ticket.Adult => false
        case Ticket.Child => true
    };
    println(child)
```
```text
true
```

先只读前六行。`Ticket` 是类型，`Ticket.Adult` 和 `Ticket.Child` 是值；`issue` 必须返回两者之一。`Ticket.Student` 目前无法构造，因为声明里没有它。

后面的 `match` 先当作一张对照表读：左边列合法票种，右边给出对应的判断结果。`issue()` 交出儿童票，所以读第二行，得到 `true`。下一章再拆开对照表本身。

**易错**：用 `"Child"` 代替 `Ticket.Child`。前者是任意文本，输入拼错仍可能是合法的字符串。要求 `Ticket` 类型能在编译时排除这些输入。

**小结**：`enum` 先规定允许的值，再用构造器创建具体值。

## 练习

增加 `Senior`，让 `issue` 发放老年票。完善对照表，保持“是否儿童票”的含义。

[官方：Enums](https://doc.flix.dev/enums.html)
