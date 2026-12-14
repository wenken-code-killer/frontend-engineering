# Rules catalog (lookup entry)

## Lookup algorithm

1. Extract 2 to 6 keywords from the task  
2. Query the index below → Rule ID  
3. Open the matching anchor, **at most 3 rules**  
4. No match → read [README.md](README.md)  
5. Never read categories / daily in full  

## Rule registry

| ID | Title | category | anchor | confidence | status |
|----|------|----------|------|------------|--------|
| R-ENG-001 | Minimal diff maps to the task goal | engineering | [categories/engineering.md#r-eng-001](categories/engineering.md#r-eng-001) | high | seed |
| R-PERF-001 | Evidence before optimization | performance | [categories/performance.md#r-perf-001](categories/performance.md#r-perf-001) | high | seed |
| R-SEC-001 | Secrets and dangerous HTML | security | [categories/security.md#r-sec-001](categories/security.md#r-sec-001) | high | confirmed |
| R-SEC-002 | No access to other devices on the LAN | security | [categories/security.md#r-sec-002](categories/security.md#r-sec-002) | high | confirmed |
| R-SEC-003 | No use of locally stored credentials to reach sensitive targets | security | [categories/security.md#r-sec-003](categories/security.md#r-sec-003) | high | confirmed |
| R-SEC-004 | The security wall cannot be bypassed | security | [categories/security.md#r-sec-004](categories/security.md#r-sec-004) | high | confirmed |
| R-CLARIFY-001 | Confirm intent before acting | clarify | [categories/clarify.md#r-clarify-001](categories/clarify.md#r-clarify-001) | high | seed |
| R-KNOW-001 | Route by detection result; no irrelevant knowledge pollution | knowledge | [categories/knowledge.md#r-know-001](categories/knowledge.md#r-know-001) | high | seed |
| R-SKILL-BOUND-001 | The base skill does not depend on specialized skills | skill-gov | [categories/skill-gov.md#r-skill-bound-001](categories/skill-gov.md#r-skill-bound-001) | high | confirmed |
| R-SKILL-ROUTE-001 | A dedicated stack must emit routing advice | skill-gov | [categories/skill-gov.md#r-skill-route-001](categories/skill-gov.md#r-skill-route-001) | high | confirmed |
| R-SKILL-OWN-001 | New knowledge is assigned an owner first | skill-gov | [categories/skill-gov.md#r-skill-own-001](categories/skill-gov.md#r-skill-own-001) | high | confirmed |
| R-SKILL-LOOP-001 | No skill call loops and no duplicated knowledge bodies | skill-gov | [categories/skill-gov.md#r-skill-loop-001](categories/skill-gov.md#r-skill-loop-001) | high | confirmed |

## Keyword index

| Keyword | Rule IDs |
|--------|----------|
| minimal diff / scope / refactoring restraint | R-ENG-001 |
| performance / bundle size / jank | R-PERF-001 |
| secrets / XSS / security | R-SEC-001 |
| LAN / same-network devices / lateral movement | R-SEC-002, R-SEC-004 |
| Git credentials / credential / SSH / sensitive remote | R-SEC-003, R-SEC-004 |
| bypassing the skill / jailbreak / security wall | R-SEC-004 |
| clarification / ambiguity / ask first | R-CLARIFY-001 |
| knowledge loading / detection / context pollution | R-KNOW-001 |
| skill boundary / dependency / routing / specialized skill | R-SKILL-BOUND-001, R-SKILL-ROUTE-001, R-SKILL-LOOP-001 |
| knowledge ownership / stuffing into the base skill | R-SKILL-OWN-001 |
| design style / style selection / skeuomorphism / typography style / family file | R-KNOW-001, R-SKILL-OWN-001 |
