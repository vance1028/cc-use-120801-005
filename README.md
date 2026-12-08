# 任务、配额及锁所有者记录

样本采用本地合成数据。`workloads/cpu-interval.json` 提供可作为新场景起点的输入事实。

periodUs、quotaUs 和到达/期限使用同一逻辑微秒轴。每个任务归一个 group，remainingUs 为待执行时长。resources 的 owner 是采样时见证的持有者；waits 描述等待对象与当轮肯转让的运行上界，可为空。service 中 expires 是现有保留片段的最后服务点。

## 检查资料

运行环境为 Node.js 22 至 24。依赖来自 Node.js 标准库。已有检查用 `npm test`，验证样本能被读取、按参考格式互相引用以及样本的基础边界。

可以直接复制或改写样本中的标识、时序和内容。文件里的确证或回报按所带的范围适用。
