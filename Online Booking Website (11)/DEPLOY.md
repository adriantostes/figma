# 🚀 Guia de Deploy - Galileu's Barbearia

## ✅ Problemas Corrigidos

1. ✅ Corrigido path duplicado no Netlify (`src/src/dist` → `dist`)
2. ✅ Alterado comando de `npm ci` para `npm install` (mais flexível)
3. ✅ Removido `package-lock.json` desatualizado
4. ✅ Configurado `.npmrc` para gerar novo lockfile

## 📝 Próximos Passos

### Opção 1: Deploy via Git (Recomendado)

1. **Fazer commit das mudanças:**
   ```bash
   git add .
   git commit -m "Fix: Corrigir configuração de deploy do Netlify"
   git push
   ```

2. **No Netlify:**
   - O deploy vai iniciar automaticamente
   - Agora deve funcionar! ✨

### Opção 2: Deploy Manual

1. **Instalar Node.js** (se ainda não tiver):
   - Baixe: https://nodejs.org/
   - Versão recomendada: 18.x ou superior

2. **Fazer build local:**
   ```bash
   cd src
   npm install
   npm run build
   ```

3. **Upload manual no Netlify:**
   - Arraste a pasta `src/dist` para o Netlify

## ⚙️ Configuração Atual

```toml
[build]
  base = "src"
  command = "npm install && npm run build"
  publish = "dist"
```

## 🔧 O que foi mudado?

- **Antes:** `npm ci` (exige lockfile sincronizado)
- **Depois:** `npm install` (gera/atualiza lockfile automaticamente)

- **Antes:** `publish = "src/dist"` (errado, causa duplicação)
- **Depois:** `publish = "dist"` (correto, relativo ao base)

## 🎯 Resultado Esperado

Deploy vai:
1. Navegar para pasta `src/`
2. Instalar dependências com `npm install`
3. Gerar novo `package-lock.json`
4. Fazer build com `npm run build`
5. Publicar conteúdo da pasta `dist/`

---

**Qualquer dúvida, só chamar!** 🚀

