# 🚀 Ny kunde — gør dette i rækkefølge

## Trin 1 — Kopiér dette repo
```
gh repo create KongChris1213/KUNDENAVN-chat --public --clone
```
Erstat `KUNDENAVN` med kundens navn (f.eks. `hansens-frisør-chat`)

## Trin 2 — Udfyld kundeinfo
Åbn `kunde-info.js` og udfyld alle felter med kundens oplysninger.
Det er den ENESTE fil du skal redigere for at komme i gang.

## Trin 3 — Slå GitHub Pages til
```
gh api repos/KongChris1213/KUNDENAVN-chat/pages --method POST --input - <<'EOF'
{"source":{"branch":"master","path":"/"}}
EOF
```

## Trin 4 — Test
Åbn: `https://kongchris1213.github.io/KUNDENAVN-chat/`

## Trin 5 — Gem i din kundeoversigt
Åbn `_KUNDER.md` i dette template-repo og tilføj kunden til listen.

---

## Dine live links (efter setup)
- Demo: `https://kongchris1213.github.io/KUNDENAVN-chat/`
- Flowchart: `https://kongchris1213.github.io/KUNDENAVN-chat/flowchart.html`
- Priser: `https://kongchris1213.github.io/KUNDENAVN-chat/priser.html`
