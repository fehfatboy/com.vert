# com.vert

> **english:** free, unlimited video and image converter that runs entirely in your browser — available in english and portuguese. see [terms](terms.html) and [privacy](privacy.html).

**conversor de vídeos e imagens gratuito, sem cadastro e sem limites — que roda inteiro no seu navegador.**

seus arquivos nunca são enviados para nenhum servidor: toda a conversão acontece no seu próprio dispositivo.

---

## o que ele faz

### vídeo
| saída | detalhes |
|---|---|
| **gif** | 5 a 30 fps, largura de 240 a 800 px ou original, sempre em loop, paleta de 256 cores com dithering nítido (floyd–steinberg) e otimização de quadros |
| **mp4** | h.264 + áudio (aac quando o navegador suporta, senão opus), 24/25/30/60 fps |
| **webm** | vp9/vp8 + opus |
| **só o áudio** | m4a, webm (opus) ou wav |
| **frames** | quadros em png/jpeg, de 1 a 30 por segundo, entregues em .zip |

- linha do tempo visual com miniaturas para recortar o trecho, com ajuste fino digitando o tempo
- desfazer/refazer (ctrl+z / ctrl+shift+z) e recorte da área selecionada
- opção "melhor configuração": 30 fps fluidos e boa qualidade sem pesar
- estimativa do tamanho final antes de baixar
- vários arquivos de uma vez, com download individual ou em .zip

### imagem
- entrada: png, jpeg, webp, gif, bmp, avif, svg, ico
- saída: **png, jpeg, webp e gif**, com controle de qualidade e redimensionamento
- conversão em lote

### idiomas
- português e inglês: o site escolhe pelo idioma do navegador, e o botão redondo com a bandeira, ao lado do **me pague um café**, troca o idioma e guarda a escolha

### app e offline
- pode ser instalado como app no computador e no celular: pelo link **instalar app** no rodapé (chrome/edge), pelo ícone de instalar na barra de endereço, ou em **compartilhar › adicionar à tela de início** no safari
- depois da primeira visita, funciona **sem internet**
- atualizações aparecem automaticamente: com internet, o site sempre busca a versão mais recente e guarda uma cópia para usar offline

## privacidade

- **processamento 100% local**, com webcodecs, canvas e web audio do próprio navegador
- sem cadastro, sem cookies, sem analytics, sem anúncios
- o `localStorage` guarda apenas as preferências de conversão
- detalhes em [privacidade.html](privacidade.html) e [termos.html](termos.html)

## navegadores

| navegador | suporte |
|---|---|
| chrome / edge (recentes) | completo — recomendado |
| firefox 130+ | completo |
| safari 16.4+ | imagens e vídeo; a exportação de áudio depende da versão |
| navegadores antigos | imagens funcionam; vídeo depende de webcodecs |

o vídeo de entrada precisa ser um formato que o navegador consiga abrir (mp4 h.264, webm, mov). vídeos hevc/h.265 podem não abrir em alguns navegadores — o site avisa quando isso acontece.

## estrutura

```
.
├── index.html         # o aplicativo completo (html + css + js, sem dependências)
├── termos.html        # termos de uso
├── privacidade.html   # política de privacidade (lgpd)
├── terms.html, privacy.html  # versões em inglês dos termos e da privacidade
├── 404.html           # página de erro do github pages
├── favicon.svg        # ícone
├── manifest.webmanifest  # dados do app instalável (nome, cores, ícones)
├── sw.js              # service worker: uso offline
├── icon-192.png, icon-512.png  # ícones do app
├── .nojekyll          # serve os arquivos como estão, sem jekyll
├── LICENSE
└── README.md
```

não há build, framework nem pacote npm. os encoders de gif, zip, mp4 e webm foram escritos do zero dentro do `index.html`. a única dependência externa são as fontes do google fonts.

## rodar localmente

abrir o `index.html` direto no navegador funciona para imagens. para vídeo, use um servidor local (alguns recursos exigem `http://`):

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

## publicar no github pages

1. crie um repositório **público** no github (ex.: `comvert`)
2. envie todos os arquivos desta pasta para a raiz do repositório (inclusive o `.nojekyll`)
3. vá em **settings › pages**
4. em **build and deployment**, escolha **source: deploy from a branch**, branch **main**, pasta **/ (root)** e salve
5. em 1–2 minutos o site estará em `https://SEU-USUARIO.github.io/comvert/`
6. marque **enforce https**

### domínio próprio (opcional)
em **settings › pages › custom domain**, informe o domínio (ex.: `comvert.com.br`) e crie no seu provedor de dns um registro `CNAME` apontando para `SEU-USUARIO.github.io`. o github cria o arquivo `CNAME` no repositório automaticamente.

## roadmap

- [x] pwa instalável e uso offline
- [x] versão em inglês
- [ ] conversão de áudio para áudio
- [ ] redimensionar e cortar imagens
- [ ] fontes hospedadas no próprio site (eliminar o google fonts)

## contato

- feedback, bugs e sugestões: [maia.comvert@gmail.com](mailto:maia.comvert@gmail.com) ou pelo botão de feedback no site
- gostou? o botão **me pague um café** aceita pix (mercado pago)

## licença

© 2026 com.vert — todos os direitos reservados. o código está disponível para consulta, mas não pode ser copiado, modificado ou redistribuído sem autorização. veja [LICENSE](LICENSE).

mercado pago, pix, github e demais nomes citados são marcas de seus respectivos titulares.
