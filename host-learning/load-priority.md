# 加载顺序优化（load-priority）

在 [knowledge-selector.md](../project-intelligence/knowledge-selector.md) 选基集之后：

1. **当前项目识别**决定必载集合（不可被历史覆盖）  
2. 若识别结果落在宿主高频栈内，可优先打开该栈已有摘要  
3. 若任务类型命中高频问题标签，可优先 pitfalls / performance 对应节  
4. 历史方向与当前识别冲突 → **忽略历史**  

禁止：因「宿主以前常用 React」而在 Vue 仓加载 React 长文。
