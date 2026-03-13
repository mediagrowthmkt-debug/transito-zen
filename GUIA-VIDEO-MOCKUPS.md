# 🎬 GUIA COMPLETO: ADICIONAR VÍDEO E MOCKUPS

## 📹 PARTE 1: ADICIONAR VÍDEO

### Passo 1: Preparar o Vídeo

**Nomes de arquivo aceitos:**
- `transito-zen-preview.mp4` (principal)
- `transito-zen-preview.webm` (opcional, melhor compressão)
- `hero-video.mp4` (alternativo)

**Especificações técnicas:**
- **Formato:** MP4 (codec H.264)
- **Duração:** 15-60 segundos
- **Resolução:** 1920x1080px (Full HD) ou 1280x720px (HD)
- **Peso máximo:** 10MB (ideal: 3-5MB)
- **FPS:** 30fps
- **Áudio:** Opcional (música zen/ambiente)

---

### Passo 2: Otimizar o Vídeo

#### Opção A - Handbrake (Gratuito)
1. Baixe: https://handbrake.fr
2. Abra seu vídeo
3. Preset: "Web" → "Gmail Large 3 Minutes 720p30"
4. Qualidade: RF 23-25
5. Clique "Start Encode"

#### Opção B - Online (CloudConvert)
1. Acesse: https://cloudconvert.com/mp4-converter
2. Upload do vídeo
3. Configurações:
   - Codec: H.264
   - Qualidade: Média
   - Resolução: 1280x720
4. Converter e baixar

#### Opção C - FFmpeg (Linha de comando)
```bash
ffmpeg -i original.mp4 \
  -c:v libx264 \
  -crf 23 \
  -preset medium \
  -vf scale=1280:720 \
  -c:a aac \
  -b:a 128k \
  transito-zen-preview.mp4
```

---

### Passo 3: Criar Thumbnail do Vídeo

**Nome do arquivo:** `video-thumbnail.jpg`

**Opção A - Extrair do vídeo:**
```bash
# FFmpeg - captura frame aos 3 segundos
ffmpeg -i transito-zen-preview.mp4 -ss 00:00:03 -vframes 1 video-thumbnail.jpg
```

**Opção B - Criar no Canva:**
1. Dimensões: 1280x720px
2. Adicionar:
   - Fundo com gradiente azul
   - Título: "Veja como funciona"
   - Ícone de play
   - Logo Instituto Gaia Soul
3. Exportar como JPG

---

### Passo 4: Adicionar à Pasta

Coloque os arquivos em:
```
assets/videos/
├── transito-zen-preview.mp4   ← VÍDEO PRINCIPAL
├── transito-zen-preview.webm  ← OPCIONAL (melhor compressão)
└── ../images/
    └── video-thumbnail.jpg     ← THUMBNAIL
```

---

## 📚 PARTE 2: ADICIONAR MOCKUPS DO E-BOOK

### Mockups Necessários:

#### 1. ebook-mockup-3d.png (PRINCIPAL)
- **Onde aparece:** Hero + Seção de Oferta
- **Tipo:** Mockup 3D do e-book
- **Formato:** PNG com fundo transparente
- **Dimensões:** 800-1200px de altura
- **Peso:** < 300KB

#### 2. ebook-capa.jpg (ALTERNATIVO)
- **Onde aparece:** Pode substituir o 3D
- **Tipo:** Capa plana do e-book
- **Formato:** JPG
- **Dimensões:** 800x1200px
- **Peso:** < 200KB

#### 3. ebook-page-1.jpg e ebook-page-2.jpg (OPCIONAL)
- **Onde aparece:** Páginas flutuantes na oferta
- **Tipo:** Screenshots de páginas internas
- **Formato:** JPG
- **Dimensões:** 600x800px
- **Peso:** < 150KB cada

---

### Como Criar Mockups GRÁTIS:

#### Opção 1: Canva (Recomendado)

**Para Mockup 3D:**
1. Acesse: canva.com
2. Criar design → "Capa de livro" (800x1200px)
3. Design da capa:
   ```
   ┌─────────────────┐
   │   🌊            │
   │                 │
   │ TRÂNSITO ZEN   │
   │                 │
   │ Transforme seu  │
   │ trajeto diário  │
   │ em um momento   │
   │ de paz          │
   │                 │
   │ [Imagem zen]    │
   │                 │
   │ Marcelo Telles │
   │ Instituto Gaia  │
   │ Soul            │
   │                 │
   │ [Logo UNESCO]   │
   └─────────────────┘
   ```
4. Cores: #011140 (fundo), #4EBF7D (detalhes)
5. Fonte: Raleway Bold
6. Baixar como PNG

**Para adicionar efeito 3D:**
1. Acesse: mockuper.net
2. Upload da capa criada
3. Escolher template "Book Standing"
4. Ajustar ângulo
5. Baixar PNG transparente

#### Opção 2: Placeit (Pago - $29/mês)
1. Acesse: placeit.net
2. Buscar "ebook mockup 3d"
3. Upload da capa
4. Escolher ângulo
5. Baixar PNG

#### Opção 3: Smartmockups
1. Acesse: smartmockups.com
2. Escolher "Book Mockups"
3. Upload da capa
4. Gerar mockup
5. Baixar (plano free: com marca d'água)

#### Opção 4: DIY com Photoshop/GIMP
1. Criar retângulo 800x1200px
2. Aplicar gradiente (#011140 → #055BA6)
3. Adicionar textos:
   - Título: Raleway Black, 72pt
   - Subtítulo: Raleway Medium, 36pt
   - Autor: Raleway Regular, 24pt
4. Adicionar elementos:
   - Onda/oceano (ícone ou foto)
   - Logo Instituto
   - Logo UNESCO
5. Exportar capa como PNG
6. Usar plugin/filtro 3D para criar perspectiva

---

### Template Rápido de Capa:

**Cores:**
- Fundo superior: #011140
- Fundo inferior: #055BA6 (gradiente)
- Acentos: #4EBF7D
- Texto: #FFFFFF

**Texto:**
```
[Topo - pequeno]
🌊 Instituto Gaia Soul

[Centro - grande]
TRÂNSITO
ZEN

[Meio - médio]
Transforme seu trajeto
diário em um momento de paz

Técnicas simples de respiração,
meditação, aromas e música

[Baixo - médio]
MARCELO TELLES
Oceanógrafo · Parceiro UNESCO

[Rodapé]
[Logo UNESCO]
```

---

### Passo Final: Organizar Arquivos

```
assets/images/
├── ebook-mockup-3d.png      ← PRINCIPAL (Hero + Oferta)
├── ebook-capa.jpg           ← Alternativo
├── ebook-page-1.jpg         ← Opcional (página interna 1)
├── ebook-page-2.jpg         ← Opcional (página interna 2)
├── video-thumbnail.jpg      ← Thumbnail do vídeo
├── marcelo-telles.jpg       ← Foto do autor
├── og-image.jpg             ← Redes sociais
└── favicon.ico              ← Ícone do site
```

---

## ✅ CHECKLIST FINAL

### Vídeo:
- [ ] Vídeo otimizado (< 10MB)
- [ ] Formato MP4 (H.264)
- [ ] Adicionado em `assets/videos/`
- [ ] Thumbnail criado
- [ ] Testado no navegador

### Mockups:
- [ ] Mockup 3D criado
- [ ] PNG com fundo transparente
- [ ] Tamanho adequado (800-1200px)
- [ ] Comprimido (< 300KB)
- [ ] Adicionado em `assets/images/`

### Teste Visual:
- [ ] Abrir `index.html` no navegador
- [ ] Mockup aparece no Hero
- [ ] Mockup aparece na Oferta
- [ ] Vídeo carrega corretamente
- [ ] Thumbnail aparece antes do play
- [ ] Botão de play funciona
- [ ] Testar em mobile

---

## 🎨 RECURSOS GRATUITOS

### Imagens para Capa:
- **Unsplash:** unsplash.com (fotos oceano, zen, natureza)
- **Pexels:** pexels.com (fotos gratuitas)
- **Pixabay:** pixabay.com

### Ícones:
- **Font Awesome:** fontawesome.com (já incluído)
- **Flaticon:** flaticon.com
- **Icons8:** icons8.com

### Vídeos de Apoio (B-roll):
- **Pexels Videos:** pexels.com/videos
- **Pixabay Videos:** pixabay.com/videos
- Buscar: "traffic", "driving", "meditation", "zen", "car interior"

---

## 💡 DICAS PRO

### Para o Vídeo:
1. **Duração ideal:** 30-45 segundos
2. **Música:** Use royalty-free (Epidemic Sound, AudioJungle)
3. **Legendas:** Adicione legendas (muitos assistem sem som)
4. **CTA:** Termine com call-to-action claro
5. **Teste:** Carregue rápido? Funciona em mobile?

### Para Mockups:
1. **Qualidade:** Sempre alta resolução (mínimo 800px)
2. **Consistência:** Use mesmas cores em todos os mockups
3. **Realismo:** 3D aumenta percepção de valor
4. **Animação:** O CSS já tem animação float automática
5. **Fallback:** Se não tiver 3D, capa plana funciona

---

## 🆘 PROBLEMAS COMUNS

### Vídeo não carrega:
- Verifique formato (MP4 H.264)
- Tamanho muito grande? (> 10MB)
- Caminho correto? `assets/videos/transito-zen-preview.mp4`
- Teste em outro navegador

### Mockup aparece distorcido:
- PNG transparente? (não JPG)
- Dimensões corretas? (800-1200px altura)
- Arquivo corrompido? Reexportar

### Animação não funciona:
- CSS carregou? (F12 → Console)
- Classes corretas no HTML?
- JavaScript ativo?

---

## 📞 PRECISA DE AJUDA?

Se tiver dificuldade em criar os mockups ou vídeo:

**Opção 1:** Use placeholders temporários
- Mockup: https://via.placeholder.com/800x1200/011140/FFFFFF?text=Transito+Zen
- Thumbnail: https://via.placeholder.com/1280x720/011140/FFFFFF?text=Video+Preview

**Opção 2:** Contrate designer
- Fiverr: mockups a partir de R$ 20
- 99designs: projetos desde R$ 50
- Freelancer.com

**Opção 3:** Entre em contato
- contato@institutogaiasoul.com.br
- Podemos indicar profissionais

---

🌊 **Instituto Gaia Soul**
Transformando trajetos em momentos de paz
