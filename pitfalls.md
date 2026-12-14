# Pitfalls（高频踩坑）

仅收录**多项目或反复验证**的坑；单次现象不作为通用结论。

## 种子条目

### PIT-LOAD-001 无关知识污染

在错误栈上下文套用另一框架经验，导致 API/目录臆造。  
**防法**：强制 project-intelligence → task-routing；框架细节只认仓库依赖版本 + 官方文档。

### PIT-FACT-001 凭记忆写框架 API

未查当前依赖版本与官方文档，直接按印象写配置项 / 生命周期 / 目录约定。  
**防法**：SKILL.md §技术栈立场；R-KNOW-001。

### PIT-SCOPE-001 顺便重构

修复中扩大 diff，引入无关回归。  
**防法**：modification 纪律 + R-ENG-001。

### PIT-PERF-001 无证据优化

改一堆 memo/虚拟列表却无前后对比。  
**防法**：R-PERF-001。

### PIT-SKILL-001 基础 Skill 镜像专业内容

把某平台 lifecycle 等细则复制进 frontend-engineering，与专业 Skill 双份维护。  
**防法**：R-SKILL-BOUND-001 / R-SKILL-OWN-001；走 Skill 路由或官方文档。

### PIT-SKILL-002 Skill 调用环

基础与专业 Skill 互相「交回」执行权，上下文抖动。  
**防法**：R-SKILL-LOOP-001；并行职责划分而非互相调用。


