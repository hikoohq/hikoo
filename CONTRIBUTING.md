# Contributing / 贡献指南

## Where to contribute / 提交到哪个仓库

This repository hosts the product overview, community templates, and desktop releases. Send changes to this documentation or the templates here. Route code PRs to the module's own repository using the [eight-repository map](./README.md#repository-architecture). Use [Market of AI Issues](https://github.com/hikoohq/market-of-ai/issues) for marketplace submissions.

本仓承载产品总览、社区模板和桌面 Releases。门面文档及模板的改动请提交至本仓，代码 PR 请按[八仓架构表](./README.zh-CN.md#仓库架构)提交至对应仓库。市场投稿请前往 [AI市集 Issues](https://github.com/hikoohq/market-of-ai/issues)。

## Local verification / 本地验证

Use the [source setup](./README.md#build-from-source) to place the repositories side by side. Plugins use the neighboring Vortex build. Run the following in the code repository you change.

按[源码构建步骤](./README.zh-CN.md#从源码构建)将仓库并排放置。插件依赖相邻目录中已构建的 Vortex。在改动的代码仓运行以下命令。

```sh
pnpm install --frozen-lockfile
pnpm run verify
```

For changes here, check the English and Chinese text, follow the affected links, and parse updated Issue Form YAML.

本仓改动请核对中英文内容及相关链接，并解析验证修改过的 Issue Form YAML。

## Pull requests / 提交 PR

Keep each PR focused. Explain the change, link the relevant issue and any companion PRs, and include the verification commands and results. Redact credentials, personal paths, and private data in all examples and logs. Send vulnerabilities through the [private disclosure channel](./SECURITY.md).

每个 PR 聚焦一项改动，说明用途，关联对应 Issue 和配套 PR，并附上验证命令及结果。示例和日志请移除凭据、个人路径及私密数据。安全漏洞请通过[私下披露渠道](./SECURITY.md)报告。
