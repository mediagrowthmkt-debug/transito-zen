# 🌊 TRÂNSITO ZEN - LANDING PAGE
## Instituto Gaia Soul | Parceiro UNESCO

---

## 📋 VISÃO GERAL

Landing page profissional para venda do e-book **Trânsito Zen**, desenvolvida seguindo a metodologia AIDA (Atenção, Interesse, Desejo, Ação) para maximizar conversões.

### 🎯 Objetivo
Vender o e-book que ensina técnicas práticas de respiração, meditação, aromas e música para transformar o trajeto diário em um momento de paz.

### 💰 Preço
R$ 29,90 (com bônus inclusos)

---

## 🎨 IDENTIDADE VISUAL

A landing page utiliza as cores oficiais do **Instituto Gaia Soul**:

- **Azul Primário:** #011140 (Navy Dark)
- **Azul Secundário:** #055BA6 (Ocean Blue)
- **Azul Claro:** #4E8BBF (Sky Blue)
- **Verde Ação:** #4EBF7D (Success Green)
- **Fonte:** Raleway (mesma do site institucional)

### ✨ Design
- Gradientes suaves com cores do oceano
- Layout limpo e profissional
- Mobile-first e totalmente responsivo
- Animações sutis de entrada
- CTAs estrategicamente posicionados

---

## 📁 ESTRUTURA DE ARQUIVOS

```
transito-zen/
├── index.html          # Página principal
├── styles.css          # Estilos completos
├── script.js           # Interatividade e animações
├── README.md           # Este arquivo
└── assets/
    └── images/
        ├── marcelo-telles.jpg        # Foto do autor (ADICIONAR)
        ├── og-image.jpg              # Imagem Open Graph (ADICIONAR)
        └── favicon.ico               # Ícone do site (ADICIONAR)
```

---

## 🖼️ IMAGENS NECESSÁRIAS

### Prioridade ALTA:

1. **marcelo-telles.jpg**
   - Foto profissional do Marcelo Telles
   - Formato: JPG ou PNG
   - Tamanho recomendado: 600x800px
   - Qualidade alta, fundo neutro ou oceano

2. **og-image.jpg**
   - Imagem para compartilhamento em redes sociais
   - Formato: JPG
   - Tamanho: 1200x630px
   - Texto: "Trânsito Zen - Instituto Gaia Soul"

3. **favicon.ico**
   - Ícone do site
   - Formato: ICO ou PNG
   - Tamanho: 32x32px ou 64x64px
   - Logo do Instituto ou onda estilizada

### Opcional:
- Imagens de background para seções
- Ícones personalizados
- Imagem do e-book (mockup)

---

## ⚙️ CONFIGURAÇÕES NECESSÁRIAS

### 1. Link de Pagamento
No arquivo `index.html`, linha 585, alterar:

```html
<a href="https://pay.hotmart.com/SEULINK" target="_blank"...>
```

Para o link real da Hotmart, Eduzz, Braip ou outro gateway.

### 2. WhatsApp
No arquivo `index.html`, linha 635, alterar:

```html
<a href="https://wa.me/5511999999999?text=..."...>
```

Para o número de WhatsApp real do Instituto.

### 3. Links do Footer
Criar e adicionar links para:
- Política de Privacidade
- Termos de Uso
- Suporte/Contato

---

## 🚀 COMO PUBLICAR

### Opção 1: GitHub Pages (Grátis)

1. Criar repositório no GitHub
2. Fazer upload dos arquivos
3. Ativar GitHub Pages nas configurações
4. Domínio será: `usuario.github.io/transito-zen`

### Opção 2: Netlify (Grátis)

1. Criar conta em netlify.com
2. Fazer upload da pasta ou conectar ao GitHub
3. Deploy automático
4. Pode usar domínio próprio

### Opção 3: Vercel (Grátis)

1. Criar conta em vercel.com
2. Importar repositório ou fazer upload
3. Deploy instantâneo

### Opção 4: Servidor Próprio

1. Fazer upload via FTP
2. Configurar domínio
3. Certificado SSL obrigatório

---

## 🔧 PERSONALIZAÇÕES RECOMENDADAS

### Google Analytics
Adicionar antes do `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Facebook Pixel
Adicionar antes do `</head>`:

```html
<!-- Facebook Pixel -->
<script>
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', 'SEU_PIXEL_ID');
  fbq('track', 'PageView');
</script>
```

---

## 📊 SEÇÕES DA LANDING PAGE

### 1. **Barra de Topo**
- Credibilidade: Instituto + UNESCO

### 2. **Hero**
- Título impactante
- Subtítulo explicativo
- Para quem é
- CTA principal

### 3. **Dor Real (Atenção)**
- Identifica o problema
- Biologia do estresse no trânsito

### 4. **Os 5 Capítulos (Interesse)**
- Mostra o conteúdo do e-book
- 5 cards com resumo de cada capítulo

### 5. **O Autor (Confiança)**
- Marcelo Telles
- Credenciais e autoridade
- Parceria UNESCO

### 6. **Oferta (Desejo)**
- E-book + 3 bônus
- Preço especial
- Comparação de valor

### 7. **A Causa (Emocional)**
- Missão do Instituto
- Impacto social
- **SORTEIO:** Experiência em Salvador

### 8. **Garantia (Segurança)**
- 7 dias de garantia total
- Zero risco

### 9. **CTA Final (Ação)**
- Última chamada
- Benefícios resumidos
- Botão de conversão

### 10. **Checkout**
- Resumo do pedido
- Segurança
- Finalização

---

## ✅ CHECKLIST PRÉ-LANÇAMENTO

### Conteúdo
- [ ] Revisar todos os textos
- [ ] Verificar preços
- [ ] Adicionar imagens
- [ ] Testar links de pagamento

### Técnico
- [ ] Testar em desktop
- [ ] Testar em mobile
- [ ] Testar em tablet
- [ ] Verificar performance
- [ ] Certificado SSL ativo
- [ ] Domínio configurado

### Rastreamento
- [ ] Google Analytics instalado
- [ ] Facebook Pixel instalado
- [ ] Conversões configuradas
- [ ] UTMs preparadas

### Legal
- [ ] Política de Privacidade
- [ ] Termos de Uso
- [ ] Contrato de venda

---

## 🎁 BÔNUS INCLUSOS

1. **Playlist Zen Curada** - Sons por tipo de trajeto
2. **Guia de Óleos Essenciais** - Para o carro
3. **Grupo VIP** - Acesso ao Instituto Gaia Soul
4. **SORTEIO** - Experiência presencial em Salvador

---

## 🌐 SEO & META TAGS

Já incluídos no HTML:
- Title tag otimizado
- Meta description
- Open Graph (Facebook/WhatsApp)
- Theme color
- Viewport configurado

---

## 📱 RESPONSIVIDADE

✅ Totalmente responsivo:
- Desktop (1920px+)
- Laptop (1366px - 1920px)
- Tablet (768px - 1365px)
- Mobile (320px - 767px)

---

## 🔒 SEGURANÇA

- HTTPS obrigatório
- Sem formulários de pagamento direto (usa gateway)
- Links externos com target="_blank"
- Nenhum dado sensível armazenado

---

## 📈 CONVERSÃO

### Estratégias Implementadas:
- ✅ Urgência (limitação temporal - opcional)
- ✅ Escassez (sorteio exclusivo)
- ✅ Prova social (UNESCO, credenciais)
- ✅ Garantia (7 dias)
- ✅ Bônus (valor agregado)
- ✅ Causa social (impacto positivo)
- ✅ Múltiplos CTAs
- ✅ Sticky CTA no scroll

---

## 🛠️ SUPORTE TÉCNICO

### Problemas Comuns:

**Imagens não aparecem?**
- Verificar caminhos relativos
- Confirmar upload de todas as imagens

**CSS não carrega?**
- Limpar cache do navegador
- Verificar caminho do arquivo

**Scroll suave não funciona?**
- Verificar se JavaScript está carregado
- Checar console do navegador

---

## 📞 CONTATO

**Instituto Gaia Soul**
- Email: contato@institutogaiasoul.com.br
- Site: institutogaiasoul.ong.br
- Parceiro Oficial UNESCO - Década do Oceano

---

## 📝 NOTAS IMPORTANTES

1. **Testes de Pagamento:** Sempre testar o fluxo completo antes de anunciar
2. **Backup:** Manter backup de todos os arquivos
3. **Atualizações:** Documentar todas as alterações
4. **Performance:** Otimizar imagens (WebP, compressão)
5. **Analytics:** Monitorar métricas semanalmente

---

## 🎯 MÉTRICAS DE SUCESSO

Acompanhar:
- Taxa de conversão (meta: 2-5%)
- Tempo médio na página
- Taxa de rejeição
- Scroll depth
- Cliques em CTAs
- Origem do tráfego

---

## 🚦 STATUS

- [x] HTML desenvolvido
- [x] CSS completo
- [x] JavaScript funcional
- [ ] Imagens adicionadas
- [ ] Gateway de pagamento configurado
- [ ] Analytics instalado
- [ ] Domínio configurado
- [ ] Testes finalizados
- [ ] **PRONTO PARA LANÇAR**

---

**Desenvolvido com 💚 pelo Instituto Gaia Soul**
*Transformando trajetos em momentos de paz* 🌊
