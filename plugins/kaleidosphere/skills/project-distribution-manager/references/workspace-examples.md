# 工作空间填写示例

首次初始化的工作空间登记为空。以下只是填写示例。名称是唯一的工作空间 ID，目录值填写本机绝对路径。不同空间可以位于不同根目录或盘符。

| 系统 | ID | 目录路径 |
| --- | --- | --- |
| macOS | `work` | `/Users/example/projects-ks/work` |
| macOS | `tooling` | `/Users/example/ks/tooling` |
| Windows | `work` | `C:\Users\example\projects-ks\work` |
| Windows | `tooling` | `D:\KS projects\tooling` |

先用 `ks workspace list --json` 读取实际登记。用户确认名称和目录后，用 `ks workspace add --id <名称> --path <绝对路径> --json` 创建并登记。路径含空格时，在命令里把整个路径作为一个参数传入。
