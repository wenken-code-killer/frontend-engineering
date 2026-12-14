# Pre-completion self-check (code-review)

Use before commit / before the completion report. Read together with [review.md](../review.md).

## Checklist

- [ ] Changes map back to the task goal, no scope drift  
- [ ] Style follows the repo  
- [ ] No fabricated API / fields / directories  
- [ ] Error and edge states handled (or the user explicitly wants only the happy path)  
- [ ] Subscriptions / timers / listeners are cleaned up  
- [ ] No obvious security issues (secrets, injection, dangerous HTML)  
- [ ] Validation conclusion is honest (do not write "verified" when unverified)  
- [ ] Whether it is worth settling into has been judged (no padding)  

## Forbidden

- Writing review as empty boilerplate.
- Writing unconfirmed content directly into official / pitfalls.
