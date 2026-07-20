# Feição Calçados

Catálogo responsivo da Feição para vendas no atacado e varejo, com sacola local e finalização do pedido pelo WhatsApp.

## Requisitos

- Node.js 20 ou superior
- npm

## Forma mais simples no Windows

Dê dois cliques em:

```text
INICIAR-SITE.bat
```

O instalador usa explicitamente o registro público oficial do npm e depois inicia o site.

Caso uma instalação anterior tenha sido interrompida, execute primeiro:

```text
CORRIGIR-INSTALACAO.bat
```

## Executar pelo terminal

```bash
npm ci --registry=https://registry.npmjs.org/ --no-audit --no-fund
npm run dev
```

Abra o endereço exibido no terminal, normalmente:

```text
http://localhost:5173
```

## Gerar a versão de produção

```bash
npm run build
npm run preview
```

A pasta de produção será criada em `dist`.

## Onde alterar os dados

- Dados da loja e WhatsApp: `src/config/store.ts`
- Produtos, preços, tamanhos e fotos: `src/data/products.ts`
- Imagens: `src/assets`
- Cores e estilos globais: `src/styles.css`
- Páginas: `src/routes`

## Atenção

O telefone informado no projeto ainda precisa ser conferido antes da publicação para garantir que o link do WhatsApp esteja completo.
