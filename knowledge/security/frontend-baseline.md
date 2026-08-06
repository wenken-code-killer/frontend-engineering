# 前端安全基线

version: V1  
status: recommended  
applies: 浏览器与 WebView 类前端  

## 要点

- 密钥与生产凭证不进仓库与前端包。  
- 不把不可信内容当 HTML 注入（`v-html` / `dangerouslySetInnerHTML` / `rich-text` 需消毒或白名单）。  
- 谨慎使用动态代码执行。  
- 依赖与锁文件保持可审计；升级注意 breaking。  

细节以官方与 OWASP 为准；本摘要不替代安全审计。

Agent 自身的网络 / 凭据行为见 [agent-runtime-boundary.md](agent-runtime-boundary.md)（与业务前端安全分离）。
