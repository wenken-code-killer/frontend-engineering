# Examples（正确执行示例）

## 示例一：接手 Vue3 + Vite 管理后台改表格筛选项

1. 读 `behavior/README.md`
2. `project-detector` → 识别 Vue3 / TS / Vite / 管理后台
3. `task-routing` → 任务类型「新增功能」→ thinking → implementation-strategy → modification；框架细节查 Vue 3 对应版本文档；不读 design
4. thinking：目标 / 成功标准 / 假设
5. implementation-strategy：复用仓内现有 filter 组件，不新建
6. modification：只改相关列与请求参数
7. validation：筛选空态 / 错误态
8. 完成报告 + 沉淀判断

## 示例二：强平台绑定项目（Skill 路由）

```
【任务分析】
识别摘要：强平台绑定的前端项目（示意）
【Skill 路由】
- frontend-engineering：通用工程纪律、修改纪律、项目识别、任务路由
- 若宿主支持多 Skill 并行且已安装对应专业 Skill：建议并行启用，获取平台生命周期 / 限制 / 官方 API
- 否则：官方文档 + 仓库事实；可记能力缺口
禁止：本 Skill 伪造该平台官方细节
```

本 Skill **独立运行**，不硬依赖任何专业 Skill。见 [SKILL.md](SKILL.md)「技术栈立场」。

## 示例三：设计风格选型（design 层完整走位）

**用户诉求**：「做一个 AI 写作工具的产品首页，要高级但不冰冷。」

1. 读 `behavior/README.md` → `project-detector` 确认为营销首页 / 无既有视觉约定
2. `task-routing` → 任务类型「风格选型」→ 拟读 `design/design-styles.md` §10
3. §10.2 六族矩阵 → 命中 **C 排版与色彩秩序**（信息密度高、需要可扫描秩序）
4. 只打开 `design/styles/03-typography.md` 一个族文件，比对「适用语境」→ 选定 `editorial` 或 `swiss-style`
5. §10.1 九条铁律逐条自查；色值 / 间距 / 圆角**只取** §1 底座与 §4 封闭清单
6. 渐变若要用，只许 §1 渐变白名单里的一处（Hero 标题文字）
7. 输出四项：为什么选它 / 视觉规则 / 明确禁止项 / 验收条件（1440·720·390·320px）

**错误走法**：一次打开 6 个族文件、凭风格描述自行编造色值、把 §10 的 P1 无障碍当成「可选项」。
