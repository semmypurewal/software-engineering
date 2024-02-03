---
title: "Version Control"

revealOptions:
  transition: 'fade'
  center: false
---
## Why is Code History important?

---
## What is Version Control?

---
## What is Distributed Version Control?

---
## Git <!-- .element class="left" -->

* Git is a Distributed VCS created by Linus Torvalds. <!-- .element class="left" -->

* For better or worse, it's become a defacto standard.

---
## Basic Rule of Git <!-- .element class="left" -->

* Git commits are **immutable**, meaning you cannot change or move them.

---
## Basic Git History
![image](linear_one.png)

These are code changes (commits)

---
## Feature Branch

![image](feature_branch.png)

---
## Feature Branch

![image](feature_branch.png)

What should happen next?

---
## Fast-Forward

![image](fast_forward.png)

Head is updated to point at Feature-Branch

---
## Feature Branch When Main is Ahead

![image](feature_branch_main_ahead.png)

---
## Feature Branch When Main is Ahead

![image](feature_branch_main_ahead.png)

What should happen next?


---
## Merge Commit

![image](merge_commit.png)

New "Merge Commit" with Two Parent Pointers

---
## Another Approach

![image](feature_branch_main_ahead.png)

Can we fast-forward?

---
## Another Approach

![image](feature_branch_main_ahead.png)

Not immediately.

---
## Rebase

![image](rebase-before-fast-forward.png)

Reapply changes to create 3 new commits on top of D.

---
## Rebase

![image](rebase.png)

Then fast-forward.

---
## One More Option

![image](squash.png)

Squash branch into a single commit and rebase.

---
## Conflicts!

![image](feature_branch_main_ahead.png)

What happens if Commit D and Feature-Branch modify the same file?

---
<div class="left">

## Conflicts
- **Merge**: conflicts are handled in Merge Commit
- **Rebase**: conflicts are handled during rebase

</div>
---
<div class="left">

## Trade-Offs

### Merge Commits
- Generally easier in practice
- Back out an entire branch with a single commit
- Preserves Full History<br/><br/>

### Rebase
- Maintains Linear History
- Back out a single change from a feature branch
- Rewrites History<br/><br/>

</div>
---
## We'll Prefer Rebase over Merge

---
<div class="left">

## This Week
- Lab 3: Practice with Git Basics
- Lab 3: Programming Exercises
- Activity on Thursday: practice merge conflicts and rebasing

</div>
---
## Branching Strategies vs. Branching
---
## Performance
---
## Monorepos
---
## Git vs. Github
---
## git --amend
---
