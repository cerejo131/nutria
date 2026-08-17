# Nutria Delivery — versão independente

Site frontend inspirado na ideia das telas enviadas, mas redesenhado do zero com uma experiência mais moderna, próxima de um marketplace de delivery.

## Como abrir
1. Extraia a pasta.
2. Abra `index.html` no navegador.
3. Não precisa de servidor para testar.

## O que já funciona
- Busca por pratos/restaurantes.
- Filtros por categoria.
- Ordenação por avaliação, preço e tempo.
- Cards de produtos.
- Modal com detalhes do prato.
- Cesta lateral com quantidade.
- Cálculo de subtotal, entrega grátis acima de R$ 35 e cupom `BEMVINDO10`.
- Checkout demonstrativo.
- Favoritos demonstrativos.
- Login demonstrativo.
- Layout responsivo para celular.
- Cesta salva no `localStorage`.

## Estrutura
- `index.html` — estrutura da página.
- `styles.css` — todo o visual.
- `app.js` — produtos, filtros, cesta e interações.

## Próxima etapa para virar um app real
Para produção, o frontend pode ser ligado a um backend com banco de dados, autenticação, cadastro de restaurantes, estoque, pagamentos (Pix/cartão), cálculo de entrega e acompanhamento do pedido em tempo real.
