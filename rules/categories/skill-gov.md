# Skill governance rules

## R-SKILL-BOUND-001

**基础 Skill 不依赖专业 Skill**  
confidence: high · status: confirmed  

可建议并行启用专业 Skill；禁止把专业 Skill 正文当作本 Skill 知识源或硬依赖。  
related: skill-evolution/dependency-boundary.md  

## R-SKILL-ROUTE-001

**专用栈须输出路由建议**  
confidence: high · status: confirmed  

识别到强平台绑定等专用栈时，任务分析必须含【Skill 路由】；禁止伪造平台官方细节。  
related: skill-evolution/dependency-boundary.md  

## R-SKILL-OWN-001

**新增知识先归属判断**  
confidence: high · status: confirmed  

通用 → 本 Skill；平台细节 → 专业 Skill；项目经验 → project-memory。禁止为方便全部塞入基础 Skill。  
related: skill-evolution/dependency-boundary.md §5  

## R-SKILL-LOOP-001

**禁止 Skill 调用环与重复知识正文**  
confidence: high · status: confirmed  

禁止 A→B→A；禁止多 Skill 重复维护同一领域知识全文。  
related: skill-evolution/dependency-boundary.md §4  
