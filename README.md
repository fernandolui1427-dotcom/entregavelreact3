# Papelaria de bolso

**Entregável 3 · Semana 10 · Interatividade e useState**

Carrinho de uma papelaria com contador de unidades, remoção de itens, cálculo em centavos e checkout simulado.

## Tecnologias

React 19, JavaScript com JSX, Vite 8, Tailwind CSS 4 com PostCSS e ESLint 9.

## Como executar

Use Node.js 22.12 ou superior. Abra o terminal na pasta desta atividade, onde está o arquivo `package.json`.

```sh
npm install
npm run dev
```

Abra o endereço local exibido pelo Vite. Para verificar o código, gerar a versão de produção e abri-la localmente, execute estes comandos na mesma pasta.

```sh
npm run lint
npm run build
npm run preview
```

## O que conferir no código

- `Produto.jsx` usa `useState` no contador. O botão de adicionar dá feedback temporário e o efeito limpa o temporizador ao desmontar.
- `App.jsx` centraliza o carrinho. Uma inclusão nova usa spread, uma repetição atualiza a quantidade com `.map()` e a remoção usa `.filter()`.
- `dados.js` guarda preços inteiros em centavos. O total é calculado com `.reduce()` e formatado em reais.
- `Checkout.jsx` valida o nome com `.trim()`, destaca o campo em vermelho, exibe uma mensagem e devolve o foco ao campo.

## Roteiro de verificação

Escolha duas unidades do caderno e adicione ao carrinho. O subtotal deve ser R$ 36,00. Adicione uma caneta de R$ 4,50 e confira R$ 40,50. Remova a caneta. Tente finalizar com o nome em branco e depois com um nome preenchido.

## Reflexão

**Por que evitar `carrinho.push(item)`? Qual é o papel do spread no estado?**

`push()` modifica o array que já pertence à renderização atual. Se o setter receber a mesma referência, o React pode considerar que o valor permaneceu igual e pular a atualização. A mutação também altera os dados que o código anterior ainda enxerga.

`setCarrinho(anterior => [...anterior, novoItem])` cria outro array e usa a versão mais recente do estado, inclusive quando há cliques próximos. O spread faz uma cópia superficial. Para alterar a quantidade, também é preciso criar outro objeto para o item modificado. Os demais itens podem preservar suas referências.
