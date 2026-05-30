# 📱 GitHub Instructions - Fintech Duo Project

## 📍 Repository

**GitHub Repository:** https://github.com/ianojr/Fintech-Duo-Project-Js-safaristackschool

Both students will clone this repository, work on their respective branches, and push back to the same repository.

---

## 🇺🇸 Instructions for Kamal (USA Branch)

### Step 1: Clone the Repository

Open your terminal/command prompt and run:

```bash
git clone https://github.com/ianojr/Fintech-Duo-Project-Js-safaristackschool.git
cd Fintech-Duo-Project-Js-safaristackschool
```

### Step 2: Create Your Branch

```bash
git checkout -b kamal-usa-branch
```

This creates a new branch for you to work on. Verify it with:

```bash
git branch
```

You should see: `* kamal-usa-branch` (the asterisk means you're on this branch)

### Step 3: Open Your Assignment

Open the `liberty-pay-usa` folder and complete all the `STUDENT:` comments in:
- `liberty-pay-usa/index.html`
- `liberty-pay-usa/dashboard.html`
- `liberty-pay-usa/css/liberty-theme.css`
- `liberty-pay-usa/js/liberty-core.js`

**Test your work in Chrome before pushing!**

### Step 4: Save Your Work to GitHub

When you're done, run these commands:

```bash
# Check what files you changed
git status

# Stage your changes (add only your folder)
git add liberty-pay-usa/

# Create a commit with a message
git commit -m "Kamal: Complete LibertyPay USA assignment"

# Push your branch to GitHub
git push -u origin kamal-usa-branch
```

### Step 5: Verify on GitHub

1. Go to https://github.com/ianojr/Fintech-Duo-Project-Js-safaristackschool
2. You should see a notification saying "kamal-usa-branch had recent pushes"
3. Click on the branch dropdown and verify your branch is there
4. Your work is now saved! ✅

---

## 🇨🇳 Instructions for Filhan (China Branch)

### Step 1: Clone the Repository

Open your terminal/command prompt and run:

```bash
git clone https://github.com/ianojr/Fintech-Duo-Project-Js-safaristackschool.git
cd Fintech-Duo-Project-Js-safaristackschool
```

### Step 2: Create Your Branch

```bash
git checkout -b filhan-china-branch
```

This creates a new branch for you to work on. Verify it with:

```bash
git branch
```

You should see: `* filhan-china-branch` (the asterisk means you're on this branch)

### Step 3: Open Your Assignment

Open the `dragon-bank-cn` folder and complete all the `STUDENT:` comments in:
- `dragon-bank-cn/home.html`
- `dragon-bank-cn/overview.html`
- `dragon-bank-cn/assets/dragon-style.css`
- `dragon-bank-cn/scripts/dragon-logic.js`

**Test your work in Chrome before pushing!**

### Step 4: Save Your Work to GitHub

When you're done, run these commands:

```bash
# Check what files you changed
git status

# Stage your changes (add only your folder)
git add dragon-bank-cn/

# Create a commit with a message
git commit -m "Filhan: Complete DragonBank China assignment"

# Push your branch to GitHub
git push -u origin filhan-china-branch
```

### Step 5: Verify on GitHub

1. Go to https://github.com/ianojr/Fintech-Duo-Project-Js-safaristackschool
2. You should see a notification saying "filhan-china-branch had recent pushes"
3. Click on the branch dropdown and verify your branch is there
4. Your work is now saved! ✅

---

## 🔒 Why Separate Branches?

- **Kamal's branch:** `kamal-usa-branch` edits only `liberty-pay-usa/`
- **Filhan's branch:** `filhan-china-branch` edits only `dragon-bank-cn/`

Since you each edit **different folders** and **different files**, there will be **NO conflicts** when both branches are pushed to GitHub. ✅

---

## 💡 Helpful Git Commands

### Check which branch you're on
```bash
git branch
```

### See all your changes before committing
```bash
git status
```

### See detailed differences
```bash
git diff
```

### Change branches (if you need to switch)
```bash
git checkout kamal-usa-branch
# or
git checkout filhan-china-branch
```

### View your commits
```bash
git log --oneline
```

---

## ⚠️ Important Reminders

✅ **DO:**
- Work ONLY in your assigned folder
- Use your own branch name
- Commit frequently
- Push to your branch

❌ **DON'T:**
- Edit the other student's folder
- Work on `master` branch directly
- Edit files outside your assignment

---

## 🎯 Final Checklist

Before pushing your final work:

- [ ] All `STUDENT:` comments are completed
- [ ] Code works in Chrome (no errors)
- [ ] You're on your correct branch (`git branch` shows your branch)
- [ ] You've added only your folder (`git add liberty-pay-usa/` OR `git add dragon-bank-cn/`)
- [ ] You've committed your changes (`git commit -m "..."`)
- [ ] You've pushed to your branch (`git push -u origin kamal-usa-branch` OR `git push -u origin filhan-china-branch`)

---

## 📞 Need Help?

### "I accidentally made changes to the wrong file"
```bash
git checkout -- [filename]
```

### "I forgot to add my folder before committing"
```bash
git add liberty-pay-usa/
# or
git add dragon-bank-cn/
git commit --amend --no-edit
git push -u origin [your-branch-name]
```

### "I'm not sure if my changes were pushed"
Go to: https://github.com/ianojr/Fintech-Duo-Project-Js-safaristackschool
- Click the branch dropdown
- Look for your branch name
- If it's there, your work is saved! ✅

---

**Repository:** https://github.com/ianojr/Fintech-Duo-Project-Js-safaristackschool

**Ready to get started?** Clone the repository and follow the instructions for your branch! 🚀
