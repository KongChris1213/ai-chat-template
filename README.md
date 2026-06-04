# 🚀 AI Chat Widget — Skabelon

Genbrugelig skabelon til nye kunder. Udfyld én fil → klar på 10 minutter.

## ⚡ Hurtigstart

### 1. Opret nyt repo fra denne skabelon
```
gh repo create KongChris1213/KUNDENAVN-chat --public --clone --template KongChris1213/ai-chat-template
cd KUNDENAVN-chat
```

### 2. Udfyld kundens info
Åbn **`kunde-info.js`** — det er den eneste fil du skal redigere.

### 3. Push & slå GitHub Pages til
```
git add . && git commit -m "Konfigureret til KUNDENAVN" && git push origin master
```
```
gh api repos/KongChris1213/KUNDENAVN-chat/pages --method POST --input - <<'EOF'
{"source":{"branch":"master","path":"/"}}
EOF
```

### 4. Dine live links
| Side | URL |
|---|---|
| 💬 Chat demo | `https://kongchris1213.github.io/KUNDENAVN-chat/` |

---

## 📁 Filer

| Fil | Hvad |
|---|---|
| `kunde-info.js` | ⭐ **Udfyld denne** — al kundeinfo samlet ét sted |
| `index.html` | Chat-widget (henter data fra kunde-info.js automatisk) |
| `SETUP.md` | Trin-for-trin guide |
| `_KUNDER.md` | Overblik over alle dine kunder |

---

## 📋 Mine kunder
Se **[_KUNDER.md](_KUNDER.md)** for overblik over alle aktive kunder.
