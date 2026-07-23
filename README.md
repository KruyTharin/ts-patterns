# 🚀 ts-patterns

A simple TypeScript playground project for experimenting with patterns, utilities, and clean architecture concepts.

---

## 📦 Tech Stack

- TypeScript
- Node.js (v20+ / v24 recommended)
- tsx (fast TypeScript runner)

---

## ⚙️ Setup

### 1. Install dependencies

```bash
pnpm install
```

---

### 2. Install required dev dependencies

```bash
pnpm add -D typescript tsx @types/node
```

---

## ▶️ Running the project

```bash
pnpm dev
```

---

## 📁 Project Structure

```
ts-patterns/
├── src/
│   └── index.ts
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🧠 Scripts

```json
{
  "scripts": {
    "dev": "tsx src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  }
}
```

---

## 🛠️ TypeScript Config

Example `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "moduleResolution": "Node",
    "outDir": "dist",
    "rootDir": "src",
    "strict": true,
    "esModuleInterop": true
  }
}
```

---

## ✨ Features

- ⚡ Fast execution with `tsx`
- 📦 Clean TypeScript setup
- 🧪 Ideal for testing patterns & ideas
- 🔥 No `ts-node` issues

---

## 🧹 Formatting (Prettier)

Install:

```bash
pnpm add -D prettier
```

Create `.prettierrc`:

```json
{
  "singleQuote": true,
  "semi": true,
  "trailingComma": "all"
}
```

Enable format on save in VS Code:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

---

## 🚨 Troubleshooting

### ts-node error (Node 22+ / 24)

If you see:

```
Cannot read properties of undefined (reading 'fileExists')
```

👉 Switch to `tsx` (already configured)

---

## 📌 Notes

- This project is optimized for modern Node.js environments
- Avoid using `ts-node` with Node 22+ unless necessary
- Use `tsx` for best developer experience

---

## 📄 License

MIT
