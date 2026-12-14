# Knowledge-routing rules

## R-KNOW-001

**按识别结果路由，禁止无关知识污染**  
confidence: high  

先 project-intelligence 识别，再由 task-routing 判定任务类型与拟读文件；禁止无关栈知识污染上下文。  
框架细节一律走「仓库依赖版本 + 对应官方文档」，不得凭记忆编造。  
related: project-intelligence/task-routing.md
