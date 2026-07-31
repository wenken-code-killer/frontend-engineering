# Environment Detection（环境检测）

使用 Python **之前**必须检测：

- 是否有 `python` / `python3` 解释器（版本）  
- 是否已在虚拟环境中  
- 任务是否需要第三方依赖；若需要，列出清单  

## 检测命令示例（只读探测）

```bash
python --version
python3 --version
```

（Windows 可再试 `py -3 --version`。）

## 禁止（未经宿主确认）

- 自动安装 Python  
- 修改系统环境 / 环境变量  
- 安装大量依赖（含 `pip install` 一长串）  

缺环境 → 立即转 [fallback-strategy.md](fallback-strategy.md)，不要卡住任务。
