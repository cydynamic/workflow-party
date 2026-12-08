# 在 Pi 中使用 KaleidoSphere

从哪个目录启动 Pi 都可以使用 KaleidoSphere。安装一次后，`/ks` 会通过 Pi 的技能机制进入 KaleidoSphere 的统一入口。

## 安装和使用

如果此前试用时从本地 Codex 缓存导入过 KS，先运行 `pi list` 找到那条本地来源，再用
`pi remove <source>` 移除旧来源，以免同名技能被重复加载。

```sh
pi install git:github.com/cydynamic/workflow-party
pi list
```

重新启动 Pi，输入 `/ks 帮我查找 AI Proxy 项目`。也可以直接使用 `/skill:ks`。首次执行依赖 CLI 的 KS 操作时，随包检查器会核对本机 `ks` 的版本，必要时从相同发布版本随附的 tarball 安装并复检。

## 更新和移除

```sh
pi update --extensions
pi remove git:github.com/cydynamic/workflow-party
```

Git 安装以 Workflow Party 仓库根目录为包根，根目录清单声明 KS 的扩展和技能。需要固定发布时，可在 Git 安装地址末尾加 `@<commit>`。Pi 使用会话暴露的工具，DSH 的 `ks_subagent` 由 DSH 宿主加载。

[Pi Packages 原文](https://docs.pi.dev/latest/packages) · [Pi Skills 原文](https://docs.pi.dev/latest/skills) · [Pi Extensions 原文](https://docs.pi.dev/latest/extensions)
