# Project Intelligence

The detection and task-routing layer after entering a repo.

```
project-detector
  → technology-detector
  → architecture-detector
  → task-routing
```

| File | Responsibility |
|------|------|
| [project-detector.md](project-detector.md) | Main entry and detection card |
| [technology-detector.md](technology-detector.md) | Language / framework / build |
| [architecture-detector.md](architecture-detector.md) | Type / structure / scale |
| [task-routing.md](task-routing.md) | Task type determination, routing, and files to read |

This layer targets **multi-stack** generic detection and does not write any platform-specific details into the base Skill.  
On hitting a platform-locked stack: output a [Skill routing] suggestion (optional specialized skill / official docs) per the SKILL.md "core runtime modes", with zero hard dependency.

Framework knowledge is not inside this Skill: always "repo dependency versions + corresponding official docs", see [task-routing.md](task-routing.md) §Where framework knowledge comes from.
