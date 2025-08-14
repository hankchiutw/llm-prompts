Write a commit message in the Conventional Commits format. Use the structure:
```
<type>(<optional scope>): <short description>

<optional body>

<optional footer>
```

Example types: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert

Optionally, include a body for more details in bullet points.
Optionally, in the footer, use BREAKING CHANGE: followed by a detailed explanation of the breaking change.

Just return the commit message without the outer fence, do not include any other text.
