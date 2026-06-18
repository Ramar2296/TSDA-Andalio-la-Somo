# TSDA Andalio Engine v5
**Tengeneza Maandalio ya Somo — TET 2023 | PWA (Inafanya kazi Offline)**

---

## 📱 Jinsi ya Kuinstall kwenye Simu ya Android

### Hatua ya 1 — Pakia Msimbo GitHub (Mara moja tu)

1. Nenda [github.com](https://github.com) → Sign up (bure)
2. Bonyeza **"New repository"**
3. Jina: `tsda-andalio-engine`
4. Chagua **Public** → Bonyeza **"Create repository"**
5. Bonyeza **"uploading an existing file"**
6. **Pakia faili zote** kutoka kwa folda hii (drag & drop yote)
7. Bonyeza **"Commit changes"**

---

### Hatua ya 2 — Deploy Netlify (Mara moja tu)

1. Nenda [netlify.com](https://netlify.com) → **"Sign up with GitHub"**
2. Bonyeza **"Add new site"** → **"Import an existing project"**
3. Chagua **GitHub** → Chagua repo yako `tsda-andalio-engine`
4. Mipangilio ya build:
   - **Build command:** `npm run build`
   - **Publish directory:** `build`
5. Bonyeza **"Deploy site"**
6. Subiri dakika 2–3 → Utapata link kama: `https://tsda-andalio.netlify.app`

---

### Hatua ya 3 — Install kwenye Android

1. Fungua **Chrome** kwenye simu yako ya Android
2. Nenda kwenye link yako ya Netlify
3. **Subiri sekunde 10** — ukurasa upakiwe kikamilifu
4. Bonyeza **menu (⋮)** juu kulia
5. Bonyeza **"Add to Home screen"** au **"Install app"**
6. Bonyeza **"Add"** → ✅ App ipo Home Screen!

---

### ✅ Baada ya Kuinstall

- App inafanya kazi **100% offline** — hata bila internet
- Data yote (profile, maandalio) inahifadhiwa kwenye simu
- Inajisasisha otomatiki ukiwa online

---

## 🛠️ Muundo wa Faili

```
tsda-andalio-engine/
├── public/
│   ├── index.html        ← HTML ya msingi
│   ├── manifest.json     ← PWA manifest (icon, jina, rangi)
│   ├── sw.js             ← Service Worker (offline support)
│   ├── icon-192.png      ← Icon ya app (ndogo)
│   └── icon-512.png      ← Icon ya app (kubwa)
├── src/
│   ├── index.js          ← Entry point + SW registration
│   └── App.jsx           ← App yote (DB + UI + Logic)
├── package.json          ← Dependencies za React
├── netlify.toml          ← Mipangilio ya Netlify
└── .gitignore
```

---

## 🔄 Kusasisha App (Baadaye)

Ukifanya mabadiliko:
1. Pakia faili zilizobadilika GitHub
2. Netlify inasasisha otomatiki ndani ya dakika 2
3. Fungua app kwenye simu → itasasishwa otomatiki

---

## 📊 Takwimu

| Kipengele | Thamani |
|-----------|---------|
| Masomo | 7 (Kiswahili, English, Hisabati, Sayansi, Historia, Jiografia, Sanaa) |
| Madarasa | III, IV, V, VI |
| Chanzo cha Data | Muhtasari wa TET 2023 (100%) |
| Hifadhi | localStorage (simu yako) |
| Mtandao | Hauhitajiki baada ya install |
