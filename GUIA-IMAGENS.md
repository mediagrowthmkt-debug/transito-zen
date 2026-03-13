# 📸 GUIA DE IMAGENS - TRÂNSITO ZEN

## 🎨 IMAGENS NECESSÁRIAS

### 1. FOTO DO MARCELO TELLES
**Arquivo:** `assets/images/marcelo-telles.jpg`

**Especificações:**
- Formato: JPG ou PNG
- Dimensões: 600x800px (retrato) ou 800x600px (paisagem)
- Peso: Máximo 200KB (otimizado)
- Resolução: 72 DPI (web)
- Qualidade: Alta, mas otimizada

**Diretrizes:**
- ✅ Foto profissional
- ✅ Fundo neutro ou oceano/natureza
- ✅ Marcelo olhando para câmera
- ✅ Roupa profissional/casual elegante
- ✅ Iluminação natural
- ❌ Sem filtros exagerados
- ❌ Sem elementos distrativos no fundo

---

### 2. OPEN GRAPH IMAGE
**Arquivo:** `assets/images/og-image.jpg`

**Especificações:**
- Formato: JPG
- Dimensões: **1200x630px** (proporção 1.91:1)
- Peso: Máximo 300KB
- Resolução: 72 DPI

**Conteúdo Sugerido:**
```
┌─────────────────────────────────────┐
│  [Logo Instituto Gaia Soul]         │
│                                      │
│   TRÂNSITO ZEN                       │
│   Transforme seu trajeto em paz      │
│                                      │
│   Técnicas simples de respiração,   │
│   meditação, aromas e música         │
│                                      │
│   R$ 29,90 • Acesso Imediato         │
│   [Fundo: Gradiente azul oceano]    │
└─────────────────────────────────────┘
```

**Ferramentas para Criar:**
- Canva (templates prontos)
- Figma (design profissional)
- Adobe Spark (fácil e rápido)
- Crello (alternativa ao Canva)

---

### 3. FAVICON
**Arquivo:** `assets/images/favicon.ico`

**Especificações:**
- Formato: ICO ou PNG
- Dimensões: 32x32px ou 64x64px
- Peso: Máximo 10KB
- Fundo: Transparente (PNG) ou sólido (ICO)

**Opções de Design:**
- Logo simplificado do Instituto
- Onda estilizada 🌊
- Iniciais "IGS" ou "TZ"
- Símbolo zen/meditação

**Geradores Online:**
- favicon.io
- realfavicongenerator.net
- favicon-generator.org

---

## 🛠️ FERRAMENTAS DE OTIMIZAÇÃO

### Compressão de Imagens

**Online (Grátis):**
- **TinyPNG** - tinypng.com (PNG e JPG)
- **Squoosh** - squoosh.app (Google)
- **Compressor.io** - compressor.io
- **ImageOptim** - imageoptim.com (Mac)

**Linha de Comando:**
```bash
# JPG - usando ImageMagick
convert marcelo-telles.jpg -quality 85 -strip marcelo-telles-otimizado.jpg

# PNG - usando pngquant
pngquant --quality=65-80 imagem.png -o imagem-otimizada.png

# WebP - converter para formato moderno
cwebp -q 80 imagem.jpg -o imagem.webp
```

### Conversão para WebP

**Por que WebP?**
- ✅ 25-35% menor que JPG
- ✅ Suporte em 95% dos navegadores
- ✅ Mantém qualidade visual

**Ferramentas:**
- Squoosh.app (online)
- XnConvert (desktop)
- Cloudflare (automático no CDN)

**Implementação no HTML:**
```html
<picture>
  <source srcset="imagem.webp" type="image/webp">
  <img src="imagem.jpg" alt="Descrição">
</picture>
```

---

## 📐 DIMENSÕES RECOMENDADAS

### Para Redes Sociais

**Facebook:**
- Feed: 1200x630px
- Stories: 1080x1920px
- Capa: 820x312px

**Instagram:**
- Feed quadrado: 1080x1080px
- Stories: 1080x1920px
- Reels: 1080x1920px
- IGTV: 1080x1350px

**WhatsApp:**
- Status: 1080x1920px
- Imagem compartilhada: 1200x630px

**YouTube:**
- Thumbnail: 1280x720px
- Banner: 2560x1440px

**LinkedIn:**
- Post: 1200x627px

---

## 🎨 MOCKUPS DO E-BOOK (OPCIONAL)

Criar mockup visual do e-book aumenta conversão!

**Ferramentas:**
- **Placeit** - placeit.net (pago)
- **Smartmockups** - smartmockups.com
- **Mockuper** - mockuper.net (grátis)
- **Canva** - templates de mockup

**Onde Usar:**
- Seção de oferta
- Redes sociais
- Anúncios
- E-mails

---

## 🚀 LAZY LOADING (OTIMIZAÇÃO)

### Implementação Básica

```html
<!-- Imagens que carregam quando aparecem na tela -->
<img src="placeholder.jpg" 
     data-src="imagem-real.jpg" 
     alt="Descrição"
     loading="lazy">
```

### Com JavaScript (já implementado)

O arquivo `script.js` já inclui lazy loading automático!

```javascript
// Adicionar data-src em vez de src
<img data-src="assets/images/marcelo-telles.jpg" alt="Marcelo Telles">

// JavaScript detecta e carrega automaticamente
```

---

## 📊 GUIA DE PESO IDEAL

| Tipo de Imagem | Peso Máximo | Ideal |
|---|---|---|
| Hero Background | 500KB | 200-300KB |
| Fotos de produtos | 200KB | 80-150KB |
| Ícones/Logos | 50KB | 10-30KB |
| Thumbnails | 50KB | 20-30KB |
| Favicon | 10KB | 5KB |
| Open Graph | 300KB | 150-200KB |

---

## 🎯 CHECKLIST DE IMAGENS

### Antes de Usar:
- [ ] Dimensões corretas
- [ ] Formato adequado (JPG/PNG/WebP)
- [ ] Compressão aplicada
- [ ] Peso otimizado
- [ ] Nome de arquivo descritivo
- [ ] Texto alternativo preparado

### No HTML:
- [ ] Atributo `alt` preenchido
- [ ] `loading="lazy"` quando aplicável
- [ ] Versão WebP disponível (opcional)
- [ ] Dimensões width/height definidas

---

## 💡 DICAS PRO

### 1. Nomes de Arquivo
❌ **Ruim:** `IMG_1234.jpg`, `foto.png`
✅ **Bom:** `marcelo-telles-oceanografo.jpg`, `logo-instituto-gaia-soul.png`

### 2. Alt Text (SEO)
❌ **Ruim:** `<img alt="imagem">`
✅ **Bom:** `<img alt="Marcelo Telles, oceanógrafo e fundador do Instituto Gaia Soul">`

### 3. Responsividade
Use `srcset` para servir diferentes tamanhos:

```html
<img srcset="imagem-small.jpg 400w,
             imagem-medium.jpg 800w,
             imagem-large.jpg 1200w"
     sizes="(max-width: 600px) 400px,
            (max-width: 900px) 800px,
            1200px"
     src="imagem-medium.jpg"
     alt="Descrição">
```

### 4. CDN (Futuro)
Para escalar, considere usar:
- Cloudflare Images
- Imgix
- Cloudinary
- AWS CloudFront

---

## 🖼️ TEMPLATES PRONTOS

### Open Graph - Canva
1. Acessar canva.com
2. Criar design → Dimensões personalizadas (1200x630)
3. Buscar template "Social Media"
4. Personalizar com:
   - Logo Instituto Gaia Soul
   - Título: "Trânsito Zen"
   - Subtítulo: "Transforme seu trajeto em paz"
   - Cores: #011140, #055BA6, #4EBF7D
   - Background: Gradiente oceânico

### Foto do Marcelo
**Se não tiver foto profissional:**
1. Foto em luz natural (janela)
2. Fundo neutro ou desfocado
3. Enquadramento do peito para cima
4. Olhar direto para câmera
5. Expressão amigável e confiante

**Edição básica:**
- Ajustar brilho/contraste
- Recortar/centralizar
- Remover imperfeições (sutilmente)
- Não exagerar nos filtros

---

## 📱 TESTE DE IMAGENS

### Checklist de Qualidade:
1. **Desktop:**
   - [ ] Imagens nítidas em tela grande
   - [ ] Não pixelizadas ao zoom
   - [ ] Carregam rapidamente

2. **Mobile:**
   - [ ] Responsivas (se adaptam)
   - [ ] Legíveis em tela pequena
   - [ ] Não quebram layout

3. **Performance:**
   - [ ] Teste no PageSpeed Insights
   - [ ] Tempo de carregamento < 3s
   - [ ] Score > 90 (meta)

---

## 🎁 RECURSOS GRATUITOS

### Banco de Imagens (se precisar de complementares)
- **Unsplash** - unsplash.com (alta qualidade)
- **Pexels** - pexels.com (diversos temas)
- **Pixabay** - pixabay.com (grátis comercial)

**Buscar por:**
- "ocean waves"
- "meditation"
- "car interior"
- "driving"
- "zen"
- "nature therapy"

### Ícones
- **Font Awesome** - fontawesome.com (já usado no site)
- **Flaticon** - flaticon.com (milhares de ícones)
- **Icons8** - icons8.com (grátis com atribuição)

---

## ⚠️ DIREITOS AUTORAIS

### Atenção:
- ✅ Use apenas imagens que você tem direito
- ✅ Fotos próprias do Marcelo/Instituto
- ✅ Banco de imagens com licença comercial
- ✅ Ícones/elementos livres para uso
- ❌ Não pegar do Google sem verificar licença
- ❌ Não usar fotos de outras pessoas sem permissão

### Créditos:
Se usar imagens de terceiros, dar crédito conforme licença.

---

## 🚀 PRÓXIMOS PASSOS

1. [ ] Coletar/criar todas as imagens necessárias
2. [ ] Otimizar com TinyPNG ou Squoosh
3. [ ] Renomear arquivos adequadamente
4. [ ] Adicionar à pasta `assets/images/`
5. [ ] Testar no site
6. [ ] Verificar carregamento mobile
7. [ ] Aprovar qualidade final

---

**Precisa de ajuda com design?**
Entre em contato com designer ou use as ferramentas gratuitas sugeridas!

🌊 **Instituto Gaia Soul** - Trânsito Zen
