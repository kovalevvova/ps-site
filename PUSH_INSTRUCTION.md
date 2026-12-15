# Инструкция по push'у в GitHub

## Текущее состояние

- **Remote origin**: `https://github.com/kovalevvova/ps-site.git` (HTTPS)
- **Коммиты**: 2 коммита на ветке `master`
- **Push выполнен успешно** 15.12.2026

## Если нужно сделать push снова

### Вариант 1: Через VS Code (рекомендуется)

1. Откройте папку `E:\Projects\DeepSeek_Workspace\ps-site` в VS Code
2. Перейдите в раздел **Source Control** (иконка с веткой)
3. Нажмите **Commit** → **Push** (стрелка вверх с цифрой)
4. VS Code использует вашу авторизацию GitHub

### Вариант 2: Через Git Bash

```bash
cd /e/Projects/DeepSeek_Workspace/ps-site
git push -u origin master
```

### Вариант 3: Через PowerShell (с SSH)

> **Внимание**: Из PowerShell SSH может не работать из-за бага msys. Используйте Git Bash.

1. Переключите remote на SSH:
```powershell
git remote set-url origin git@github.com:kovalevvova/ps-site.git
```

2. Push через Git Bash:
```bash
cd /e/Projects/DeepSeek_Workspace/ps-site
git push -u origin master
```

3. Верните HTTPS remote (опционально):
```powershell
git remote set-url origin https://github.com/kovalevvova/ps-site.git
```

## Известные проблемы

- **wincred не работает из PowerShell**: Git Bash использует собственную реализацию, поэтому push работает только через Git Bash или VS Code
- **SSH из PowerShell**: Та же проблема с msys, используйте Git Bash

## Проверка

```bash
# Проверить remote
git remote -v

# Проверить коммиты
git log --oneline -5

# Проверить ветку и upstream
git branch -vv
```
