# 🖼️ INSTRUÇÕES: COMO ADICIONAR AS IMAGENS

## 📝 PASSO A PASSO SIMPLES

### 1️⃣ PREPARAR AS IMAGENS

Você precisa de **3 imagens principais**:

#### A) Foto do Marcelo Telles
- **Nome do arquivo:** `marcelo-telles.jpg`
- **Tamanho:** 600x800px (vertical) ou 800x600px (horizontal)
- **Peso:** Máximo 200KB
- **Onde usar:** Seção "O Autor"

#### B) Open Graph (compartilhamento)
- **Nome do arquivo:** `og-image.jpg`
- **Tamanho:** 1200x630px
- **Peso:** Máximo 300KB
- **Onde usar:** Meta tags (compartilhamento redes sociais)

#### C) Favicon (ícone do site)
- **Nome do arquivo:** `favicon.ico` ou `favicon.png`
- **Tamanho:** 32x32px ou 64x64px
- **Peso:** Máximo 10KB
- **Onde usar:** Aba do navegador

---

### 2️⃣ ONDE COLOCAR OS ARQUIVOS

Coloque todas as imagens na pasta:
```
transito-zen/assets/images/
```

Exemplo final:
```
transito-zen/
├── index.html
├── styles.css
├── script.js
└── assets/
    └── images/
        ├── marcelo-telles.jpg  ← AQUI
        ├── og-image.jpg        ← AQUI
        └── favicon.ico         ← AQUI
```

---

### 3️⃣ VERIFICAR SE FUNCIONOU

#### Teste 1: Abrir o index.html
1. Abra o arquivo `index.html` no navegador
2. Role até a seção "Quem escreveu isso?"
3. A foto do Marcelo deve aparecer

#### Teste 2: Favicon
1. Olhe para a aba do navegador
2. O ícone do Instituto deve aparecer ao lado do título

#### Teste 3: Open Graph
1. Compartilhe o link no WhatsApp/Facebook
2. A imagem de preview deve aparecer

---

## 🔧 SE A IMAGEM NÃO APARECER

### Problema 1: "Imagem quebrada" (ícone de X)

**Causa:** Caminho do arquivo errado

**Solução:**
1. Verifique se o nome está EXATAMENTE como especificado:
   - `marcelo-telles.jpg` (com hífen, minúsculas)
   - Não pode ser `Marcelo Telles.jpg` ou `marcelo_telles.JPG`

2. Verifique se está na pasta correta:
   ```
   assets/images/marcelo-telles.jpg
   ```

3. Recarregue a página (Ctrl+F5 ou Cmd+Shift+R)

---

### Problema 2: "Imagem muito grande/lenta"

**Causa:** Arquivo não foi otimizado

**Solução: Comprimir a imagem**

#### Opção A - Online (Mais Fácil):
1. Acesse: https://tinypng.com
2. Arraste sua imagem
3. Baixe a versão comprimida
4. Substitua no projeto

#### Opção B - Canva:
1. Abra a imagem no Canva
2. Clique em "Compartilhar" → "Baixar"
3. Escolha "JPG" e qualidade "Padrão"
4. Baixe e substitua

#### Opção C - Photoshop/GIMP:
1. Abra a imagem
2. Salvar para Web
3. Qualidade: 80-85%
4. Salvar

---

### Problema 3: "Não tenho a foto do Marcelo"

**Solução Temporária:**
Use uma imagem placeholder até obter a foto real.

1. Acesse: https://via.placeholder.com/600x800/055BA6/FFFFFF?text=Marcelo+Telles
2. Clique com botão direito → "Salvar imagem como"
3. Salve como `marcelo-telles.jpg` na pasta `assets/images/`
4. Substitua depois pela foto real

**OU**

Use uma foto da equipe do Instituto temporariamente.

---

## 🎨 CRIAR IMAGENS DO ZERO

### Para a Open Graph (og-image.jpg):

#### Usando Canva (Recomendado):
1. Acesse canva.com
2. Criar design → Dimensões personalizadas: 1200x630
3. Adicione:
   - Fundo: Gradiente azul (#011140 → #055BA6)
   - Logo do Instituto (se tiver)
   - Texto: "TRÂNSITO ZEN"
   - Subtexto: "Transforme seu trajeto em paz"
   - Preço: "R$ 29,90"
4. Baixar como JPG
5. Renomear para `og-image.jpg`

#### Template Pronto:
```
Fundo: Gradiente azul oceânico
┌─────────────────────────────────┐
│  [Logo Instituto Gaia Soul]     │
│                                  │
│  TRÂNSITO ZEN                   │
│  Transforme seu trajeto         │
│  em um momento de paz           │
│                                  │
│  R$ 29,90 • Acesso Imediato     │
│                                  │
│  Instituto Gaia Soul · UNESCO   │
└─────────────────────────────────┘
```

---

### Para o Favicon:

#### Usando Favicon Generator:
1. Acesse: https://favicon.io/favicon-converter/
2. Upload do logo do Instituto
3. Baixar pacote completo
4. Copiar `favicon.ico` para `assets/images/`

#### OU criar texto simples:
1. Acesse: https://favicon.io/favicon-generator/
2. Texto: "IGS" ou "TZ"
3. Fonte: Raleway
4. Cor fundo: #011140
5. Cor texto: #FFFFFF
6. Baixar e renomear para `favicon.ico`

---

## 📋 CHECKLIST FINAL DE IMAGENS

Antes de publicar, verifique:

- [ ] Foto do Marcelo está na pasta `assets/images/`
- [ ] Nome correto: `marcelo-telles.jpg`
- [ ] Imagem aparece na seção "O Autor"
- [ ] Tamanho adequado (não está pixelizada)
- [ ] Peso otimizado (< 200KB)

- [ ] Open Graph está na pasta `assets/images/`
- [ ] Nome correto: `og-image.jpg`
- [ ] Dimensões corretas: 1200x630px
- [ ] Peso adequado (< 300KB)
- [ ] Testado compartilhamento no WhatsApp

- [ ] Favicon está na pasta `assets/images/`
- [ ] Nome correto: `favicon.ico` ou `favicon.png`
- [ ] Aparece na aba do navegador
- [ ] Tamanho 32x32px ou 64x64px

---

## 🚨 ATENÇÃO: DIREITOS DE IMAGEM

### ✅ PODE USAR:
- Fotos próprias do Marcelo/Instituto
- Imagens do banco gratuito (Unsplash, Pexels)
- Imagens criadas por você
- Ícones com licença livre

### ❌ NÃO PODE USAR:
- Fotos do Google sem verificar direitos
- Imagens de outros sites protegidas
- Fotos de terceiros sem autorização
- Logos/marcas de outras empresas

---

## 💡 DICAS EXTRAS

### Para Melhor Qualidade:
1. **Sempre use formato JPG para fotos** (menor peso)
2. **Use PNG para logos/ícones** (melhor transparência)
3. **Comprima antes de adicionar** (site mais rápido)
4. **Teste em diferentes dispositivos** (mobile + desktop)

### Para Melhor SEO:
1. **Nomes descritivos:** `marcelo-telles-oceanografo.jpg` é melhor que `IMG001.jpg`
2. **Texto alternativo:** O HTML já tem, mas mantenha consistente
3. **Tamanho otimizado:** Imagens menores = site mais rápido = melhor ranking

---

## 🆘 PRECISA DE AJUDA?

### Se ainda tiver dúvidas:

**Opção 1:** Enviar e-mail
```
Para: [email do desenvolvedor]
Assunto: Dúvida sobre imagens - Trânsito Zen
Anexar: Prints de tela do problema
```

**Opção 2:** WhatsApp
- Envie as imagens que você tem
- Pode pedir ajuda para otimizar

**Opção 3:** Tutorial em vídeo
- Grave sua tela mostrando o problema
- Use Loom ou similar
- Envie o link

---

## 🎯 RESUMO ULTRA-RÁPIDO

1. ✅ Tenha 3 imagens prontas
2. ✅ Coloque na pasta `assets/images/`
3. ✅ Nomes corretos (veja seção 1)
4. ✅ Abra o `index.html` no navegador
5. ✅ Confira se tudo apareceu

**Pronto! 🚀**

---

## 📞 CONTATO

Se precisar de ajuda com as imagens:
contato@institutogaiasoul.com.br

**Boa sorte! 🌊💚**
