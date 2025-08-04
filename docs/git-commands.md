# 🐙 Git Commands Reference Guide

## 🎯 Overview
This guide contains all the useful Git commands for managing your Contract Network project. From basic operations to advanced features, everything you need to know about Git.

## 📋 Basic Commands

### **Repository Setup**
```bash
# Initialize a new Git repository
git init

# Clone an existing repository
git clone https://github.com/username/repository.git

# Add a remote repository
git remote add origin https://github.com/username/repository.git

# List all remotes
git remote -v
```

### **File Operations**
```bash
# Check repository status
git status

# Add files to staging area
git add filename.txt          # Add specific file
git add .                     # Add all files
git add *.js                  # Add all JavaScript files

# Remove files from staging area
git reset filename.txt        # Unstage specific file
git reset                     # Unstage all files

# Remove files from repository
git rm filename.txt           # Remove and stage deletion
git rm --cached filename.txt # Remove from Git but keep file
```

### **Committing Changes**
```bash
# Create a commit
git commit -m "Your commit message"

# Add and commit in one step
git commit -am "Your commit message"

# Amend the last commit
git commit --amend -m "New message"

# Create empty commit (useful for triggers)
git commit --allow-empty -m "Empty commit"
```

## 📊 Viewing History

### **Basic Log Commands**
```bash
# View commit history
git log

# One-line format
git log --oneline

# Show last N commits
git log -5 --oneline

# Show commits with file changes
git log --stat

# Show commits with full diff
git log -p
```

### **Advanced Log Formats**
```bash
# Custom format
git log --pretty=format:"%h - %an, %ar : %s"

# Graph view (useful for branches)
git log --graph --oneline --all

# Show commits by author
git log --author="Your Name"

# Show commits containing specific text
git log --grep="search term"
```

### **Useful Aliases**
```bash
# Set up these aliases for easier use
git config --global alias.lg "log --oneline --graph --decorate"
git config --global alias.hist "log --pretty=format:'%h %ad | %s%d [%an]' --graph --date=short"
git config --global alias.st "status"
git config --global alias.co "checkout"
git config --global alias.br "branch"
git config --global alias.ci "commit"
```

## 🌿 Branching & Merging

### **Branch Operations**
```bash
# List all branches
git branch

# Create new branch
git branch feature-name

# Create and switch to new branch
git checkout -b feature-name

# Switch to existing branch
git checkout branch-name

# Delete branch
git branch -d branch-name
git branch -D branch-name  # Force delete
```

### **Merging**
```bash
# Merge branch into current branch
git merge branch-name

# Merge with no fast-forward (creates merge commit)
git merge --no-ff branch-name

# Abort a merge
git merge --abort
```

### **Rebasing**
```bash
# Rebase current branch onto another
git rebase main

# Interactive rebase (edit commits)
git rebase -i HEAD~3

# Abort rebase
git rebase --abort
```

## 🔄 Remote Operations

### **Pushing & Pulling**
```bash
# Push to remote
git push origin main

# Push and set upstream
git push -u origin main

# Pull from remote
git pull origin main

# Fetch from remote (doesn't merge)
git fetch origin
```

### **Remote Management**
```bash
# Add remote
git remote add origin https://github.com/username/repo.git

# Remove remote
git remote remove origin

# Rename remote
git remote rename old-name new-name

# Show remote details
git remote show origin
```

## 🔍 Searching & Inspection

### **Finding Information**
```bash
# Show commit details
git show commit-hash

# Show file history
git log --follow filename.txt

# Show who changed what in a file
git blame filename.txt

# Search for text in commits
git log -S "search term"
```

### **Comparing Changes**
```bash
# Compare working directory with staging
git diff

# Compare staging with last commit
git diff --cached

# Compare with specific commit
git diff commit-hash

# Compare two commits
git diff commit1..commit2

# Compare branches
git diff branch1..branch2
```

## 🛠️ Advanced Operations

### **Stashing**
```bash
# Save changes temporarily
git stash

# Save with message
git stash push -m "Work in progress"

# List stashes
git stash list

# Apply last stash
git stash pop

# Apply specific stash
git stash apply stash@{1}

# Drop stash
git stash drop stash@{0}
```

### **Resetting & Reverting**
```bash
# Reset to last commit (keep changes)
git reset --soft HEAD~1

# Reset to last commit (discard changes)
git reset --hard HEAD~1

# Reset specific file
git reset HEAD filename.txt

# Revert a commit (creates new commit)
git revert commit-hash
```

### **Tagging**
```bash
# Create lightweight tag
git tag v1.0.0

# Create annotated tag
git tag -a v1.0.0 -m "Version 1.0.0"

# List tags
git tag

# Push tags to remote
git push origin --tags
```

## 🧹 Maintenance

### **Cleaning**
```bash
# Remove untracked files
git clean -f

# Remove untracked files and directories
git clean -fd

# See what would be cleaned (dry run)
git clean -n
```

### **Repository Maintenance**
```bash
# Garbage collection
git gc

# Prune unreferenced objects
git prune

# Optimize repository
git repack -a -d
```

## 🎯 Project-Specific Commands

### **For Contract Network Project**
```bash
# Check current status
git status

# Add all changes
git add .

# Commit with descriptive message
git commit -m "Add feature: worker registration API"

# Push to GitHub
git push origin main

# View recent commits
git log --oneline -10

# Check which branch you're on
git branch
```

### **Common Workflows**
```bash
# Daily workflow
git add .
git commit -m "Daily update: [describe changes]"
git push origin main

# Feature development
git checkout -b feature/worker-authentication
# ... make changes ...
git add .
git commit -m "Add worker authentication system"
git push origin feature/worker-authentication

# Bug fix
git checkout -b fix/api-error
# ... fix the bug ...
git add .
git commit -m "Fix API error in worker registration"
git push origin fix/api-error
```

## 🚨 Emergency Commands

### **When Things Go Wrong**
```bash
# Undo last commit (keep changes)
git reset --soft HEAD~1

# Undo last commit (discard changes)
git reset --hard HEAD~1

# Recover deleted file
git checkout HEAD -- filename.txt

# Find lost commits
git reflog

# Reset to specific commit
git reset --hard commit-hash
```

### **Conflict Resolution**
```bash
# During merge conflict
git status                    # See conflicted files
# Edit files to resolve conflicts
git add .                     # Mark as resolved
git commit                    # Complete merge
```

## 📚 Useful Configurations

### **Global Git Config**
```bash
# Set your identity
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Set default editor
git config --global core.editor "code --wait"

# Set default branch name
git config --global init.defaultBranch main

# Set pull strategy
git config --global pull.rebase false
```

### **Repository-Specific Config**
```bash
# Set local user (overrides global)
git config user.name "Project Name"
git config user.email "project@email.com"
```

## 🎨 Custom Aliases

### **Create These Aliases**
```bash
# Add these to your Git config
git config --global alias.lg "log --oneline --graph --decorate"
git config --global alias.st "status"
git config --global alias.co "checkout"
git config --global alias.br "branch"
git config --global alias.ci "commit"
git config --global alias.unstage "reset HEAD --"
git config --global alias.last "log -1 HEAD"
git config --global alias.visual "!gitk"
```

### **Usage**
```bash
git lg          # Pretty log
git st          # Status
git co branch   # Checkout
git ci -m "msg" # Commit
```

## 📖 Best Practices

### **Commit Messages**
```bash
# Good commit messages
git commit -m "Add worker registration API endpoint"
git commit -m "Fix validation error in DNI field"
git commit -m "Update documentation for API endpoints"

# Bad commit messages
git commit -m "fix"
git commit -m "stuff"
git commit -m "wip"
```

### **Branch Naming**
```bash
# Feature branches
git checkout -b feature/worker-authentication
git checkout -b feature/payment-integration

# Bug fix branches
git checkout -b fix/api-error
git checkout -b fix/validation-bug

# Hotfix branches
git checkout -b hotfix/security-patch
```

### **Regular Maintenance**
```bash
# Daily
git pull origin main
git status

# Weekly
git log --oneline --since="1 week ago"
git remote prune origin

# Monthly
git gc
git repack -a -d
```

---

## 🎉 Quick Reference

### **Most Used Commands**
```bash
git status              # Check status
git add .               # Stage all changes
git commit -m "msg"     # Commit changes
git push origin main    # Push to remote
git pull origin main    # Pull from remote
git log --oneline       # View history
git checkout -b branch  # Create new branch
git merge branch        # Merge branch
```

### **Troubleshooting**
```bash
git status              # See what's wrong
git log --oneline       # Check recent commits
git reflog              # Find lost commits
git reset --hard HEAD   # Reset to last commit
git clean -fd           # Remove untracked files
```

**Remember**: Git is your friend! When in doubt, `git status` will tell you what's happening. 🚀 