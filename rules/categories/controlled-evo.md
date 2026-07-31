# Controlled evolution rules

## R-CE-LEARN-001

**外部学习须完整受控流程**  
confidence: high · status: confirmed  

发现→任务→来源→分析→评估→验证→宿主确认→分类入库→learning-record。禁止因流行整包复制。  
related: controlled-evolution/README.md  

## R-CE-BOUND-001

**禁止擅自改变自身边界**  
confidence: high · status: confirmed  

可提案升级；不可自动改最高规则、解除限制、删除 learning-boundary。  
related: controlled-evolution/meta-learning/learning-boundary.md  

## R-CE-PY-001

**Python 可选且禁越权写 stable**  
confidence: high · status: confirmed  

非运行前提；先检测环境；无则 fallback；未经确认不安装；输出只作分析，不自动写 official/stable。  
related: controlled-evolution/python-research-agent/README.md  
