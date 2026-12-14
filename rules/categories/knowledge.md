# Knowledge-routing rules

## R-KNOW-001

**Route by detection result; no irrelevant knowledge pollution**  
confidence: high  

Run project-intelligence detection first, then let task-routing decide the task type and the files to read; never pollute the context with knowledge about unrelated stacks.  
Framework details always come from "repository dependency version + the matching official docs"; never fabricate from memory.  
related: project-intelligence/task-routing.md
