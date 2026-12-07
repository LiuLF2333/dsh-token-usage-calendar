# Token 消耗日历

DeepSeek Harness Web/桌面版插件：在侧栏底部的设置入口旁显示最近 13 周的 Token 消耗热力图。点击卡片可打开统计面板；展开侧栏显示完整热力图，折叠侧栏显示日历图标。

## 统计规则

- 从会话日志读取用量，不发起模型请求。
- 使用 Harness Token Meter 的回合归并逻辑；只统计生命周期完整、usage 足以精确核算的模型请求。缺少用量或生命周期不完整时不计入。
- 按 UTC 日历日归档；fork 派生会话跳过继承的日志前缀，避免重复计算父会话历史。
- 每个会话最多保留 100 个日期桶；后续回合开始时清理较早日期。面板显示最近 13 周。
- 显示日志记录的 Token 数，不是价格或账单金额；缓存 Token 的计价规则因供应商而异。

## 安装

1. 克隆或下载此仓库到本机。
2. 在插件目录运行 `pnpm install`。
3. 在 DeepSeek Harness 的 **Plugins** 页面选择 **Add plugin**，添加该目录。

运行时需提供 `@deepseek-ai/dsh-token-meter` 与 `sessionProjections` 服务。