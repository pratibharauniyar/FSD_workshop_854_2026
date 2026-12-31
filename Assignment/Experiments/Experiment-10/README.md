# Experiment 10 – Push project to GitHub

Run these commands in the VS Code terminal from the main project folder:
```bash
git init
git add .
git commit -m "Add Node.js experiments 1 to 10"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your own public GitHub repository URL.

Before pushing:
- Confirm `node_modules/` is ignored by `.gitignore`.
- Confirm `.env` is ignored and is not committed.
- Keep this `README.md` and the experiment folders in the repository.
- Do not upload passwords or database credentials.
