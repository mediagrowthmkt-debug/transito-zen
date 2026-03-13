# 📹 PASTA DE VÍDEOS

## Adicione seu vídeo aqui:

### Formato Recomendado:
- **Nome:** `hero-video.mp4` ou `transito-zen-preview.mp4`
- **Formato:** MP4 (H.264)
- **Duração:** 15-60 segundos
- **Resolução:** 1920x1080px (Full HD)
- **Peso:** Máximo 10MB (otimizado)
- **Áudio:** Opcional (música zen/ambiente)

### Conteúdo Sugerido:
1. Pessoa estressada no trânsito (3-5s)
2. Transição suave (2s)
3. Pessoa aplicando técnicas (5-10s)
4. Expressão de paz/alívio (3-5s)
5. Logo + CTA final (3s)

### Otimização:
Use ferramentas como:
- Handbrake (gratuito)
- Adobe Media Encoder
- FFmpeg (linha de comando)

### Comando para otimizar (FFmpeg):
```bash
ffmpeg -i input.mp4 -c:v libx264 -crf 23 -preset medium -c:a aac -b:a 128k hero-video.mp4
```
