# PR Branch Name Lint

GitHub Action to enforce branch naming conventions for Pull Requests.

## Features
- Validate branch names using regex
- Ignore specific branches (e.g., main, master, develop)
- Fail the workflow if the branch name does not match the pattern

## Usage

```yaml
name: Branch Name Lint
on: [pull_request]

jobs:
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: ollieb89/pr-branch-name-lint@v1.0.0
        with:
          regex: '^(feat|fix|docs|chore|refactor|test|ci)/[a-z0-9-]+$'
          ignore-branches: 'main,master,develop'
```

## Inputs

| Input | Description | Required | Default |
|-------|-------------|----------|---------|
| `regex` | Regex pattern to validate branch names against | Yes | `^(feat|fix|docs|chore|refactor|test|ci)/[a-z0-9-]+$` |
| `ignore-branches` | Comma-separated list of branches to ignore | No | `main,master,develop` |

---
[🔨 Part of the Revenue Builder suite](https://gumroad.com/l/revenue-builder-checklists)
