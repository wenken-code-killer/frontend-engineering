# Python Research Agent（研究助手）

Python 是**可选的研究与分析工具**，不是本 Skill 的运行前提，也不是宿主强制环境。

## 可以增强

- 数据分析、文件/项目结构扫描  
- 知识整理、文档解析、版本比较  
- 自动生成报告草稿、大规模文本/表格处理  

## 不可以

- 作为 Agent 能否工作的前置条件  
- 未经确认安装 Python / 改系统环境 / 装大量依赖  
- 自动修改 Skill 核心规则或写入 stable 知识  
- 成为最终决策（仅分析结果）  

## 使用顺序

1. [environment-detection.md](environment-detection.md)  
2. 无 Python → [fallback-strategy.md](fallback-strategy.md)  
3. 有 Python → [safe-execution.md](safe-execution.md) + [research-workflow.md](research-workflow.md)  
4. 能力说明 → [capability.md](capability.md)  

输出一律视为**分析附件**，采纳仍走 meta-learning 评估 + 宿主确认。
