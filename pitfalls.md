# Pitfalls (high-frequency pitfalls)

Only pitfalls seen across **multiple projects or verified repeatedly** are recorded; a one-off symptom is not a general conclusion.

## Seed entries

### PIT-LOAD-001 Irrelevant knowledge pollution

Applying another framework's experience in the wrong stack context, which leads to fabricated APIs / directories.  
**Prevention**: enforce project-intelligence → task-routing; framework details rely only on repository dependency versions + official docs.

### PIT-FACT-001 Writing framework APIs from memory

Without checking the current dependency version and official docs, writing config options / lifecycle / directory conventions from impression.  
**Prevention**: SKILL.md §Stack stance: no bundled framework knowledge; R-KNOW-001.

### PIT-SCOPE-001 Opportunistic refactoring

Expanding the diff during a fix and introducing unrelated regressions.  
**Prevention**: modification discipline + R-ENG-001.

### PIT-PERF-001 Unmeasured optimization

Changing a pile of memo/virtual lists with no before-and-after comparison.  
**Prevention**: R-PERF-001.

### PIT-SKILL-001 Base skill mirroring specialized content

Copying details such as a platform's lifecycle into frontend-engineering and maintaining them twice alongside a specialized skill.  
**Prevention**: R-SKILL-BOUND-001 / R-SKILL-OWN-001; use skill routing or official docs.

### PIT-SKILL-002 Skill call loop

The base skill and a specialized skill keep "handing execution back" to each other, causing context churn.  
**Prevention**: R-SKILL-LOOP-001; split responsibilities in parallel instead of calling each other.


