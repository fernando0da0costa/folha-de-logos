# Folha de Logos

Página para criança montar uma folha A4 com imagens e desenhos e imprimir. Tira o fundo das imagens sozinha. Roda só com HTML, sem servidor e sem biblioteca. As imagens não saem do aparelho.

**Abrir:** https://fernando0da0costa.github.io/folha-de-logos/

## Para a criança

Os botões têm desenho grande. **Voltar** fica sempre em cima à esquerda e **Pronto** (verde) sempre em cima à direita.

- **Imagens:** escolhe quantas quiser. O fundo sai sozinho e tudo se encaixa na folha. Cabem 10 imagens por folha; os recortes de uma imagem não contam.
- **Desenhar:** lápis, balde, borracha, reta, quadrado e círculo.
- **Cores:** troca a folha toda entre preto e branco e colorido.
- **Imprimir ou salvar:** imprime em A4, salva em PDF ou imagem, ou guarda a folha em **Minhas folhas** para editar depois. As folhas guardadas ficam só no aparelho.
- **Otimizar** (em cima): refaz com mais nitidez. Na folha, melhora todas; com uma imagem escolhida, só ela.
- **Novo:** apaga tudo e começa outra folha. Pergunta antes.
- **Tocar numa imagem:** menor, maior, pintar, cortar, fundo, cor, original, virar carta e tirar.
- **Virar carta:** faz uma carta de coleção de 63 × 88 mm com aquela imagem. Nome, tipo, vida, golpes e descrição são sorteados e não se repetem. Cabem 9 por folha A4. O botão **Cartas**, em cima, mostra quantas já tem, imprime, salva e limpa. É separado da folha normal.
- **Arrastar uma imagem em cima da outra:** troca as duas de lugar.

A folha fica guardada no aparelho ao fechar a página.

Toda imagem entra sem fundo e em preto e branco. Se houver mais de um desenho na mesma imagem, a página mostra o recorte e pergunta se quer separar. **Cor** muda só a imagem escolhida. **Original** traz de volta a imagem como veio; ela fica guardada até sair da folha.

## Para o adulto

Segure a engrenagem por 1 segundo para abrir a **Área do adulto**:

- salvar em PDF ou imagem A4
- linha para cortar: quadrado, contorno (segue o desenho) ou sem linha
- SVG em milímetros para cortadora a laser, com o contorno ligado
- voz que fala o nome dos botões
- encaixe, tamanho, espaço, cores, folha deitada e margem

## Impressora HP

- A folha e o PDF saem em A4. Na janela de impressão, confira papel **A4** e escala **100%**.
- **Margem para impressora HP** já vem ligada: vários modelos jato de tinta não imprimem os últimos 13 a 15 mm da folha.
- No Android, a HP indica o **HP Print Service Plugin**, com o aparelho e a impressora no mesmo Wi-Fi.

## Instalar como aplicativo

Área do adulto → **Instalar aplicativo**. Depois de aberto uma vez, funciona sem internet. A versão nova entra sozinha quando ele é aberto com internet.

## Como o fundo é tirado

1. **Por cor:** para logos e desenhos com fundo liso. É rápido e deixa a borda nítida.
2. **Mágica:** quando o fundo é foto ou degradê, um modelo pequeno (U²-Net, versão p) acha o objeto principal. Roda no próprio aparelho. Na primeira vez baixa cerca de 25 MB, depois funciona sem internet.

3. **Fundo escuro:** em telas pretas com letra clara (créditos de filme), a transparência vem do brilho de cada ponto, para a letra fina não ser roída. O papel fica branco: letra clara vira preta e as cores vivas continuam.

A página escolhe sozinha.

Imagem pequena ou borrada passa ainda por um modelo de nitidez (Real-ESRGAN, versão animevideov3), também no aparelho. Ele firma as bordas, mas não recupera letra que já chegou ilegível. Para trocar, toque na imagem, em **Fundo** e em **Mágica**.

Licenças do modelo e do ONNX Runtime: veja `ia/LEIA-ME.md`.
