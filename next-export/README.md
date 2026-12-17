# Miguel Commerce AI

Workspace comercial frontend em Next.js, React, TypeScript, Tailwind CSS, Lucide e Recharts. Não exige banco de dados, cadastro, credenciais ou serviço pago.

## Windows 11 e VS Code

1. Instale o [Node.js LTS](https://nodejs.org/) (versão 22 ou superior) e o [Visual Studio Code](https://code.visualstudio.com/).
2. Extraia o ZIP. No VS Code, abra a pasta `miguel-commerce-ai` que contém o `package.json`.
3. Abra **Terminal → Novo Terminal**. Se o PowerShell bloquear `npm.ps1`, escolha **Prompt de Comando** como perfil do terminal ou execute `npm.cmd` no lugar de `npm`.
4. Execute:

   ```bat
   npm install
   npm run dev
   ```

5. Acesse <http://localhost:3000>. Use `Ctrl+C` no terminal para encerrar. Se a porta estiver ocupada, use o endereço indicado no terminal.

Para validar a compilação: `npm run build`. Para executar a versão compilada: `npm run start`.

## Primeiros passos

- Cadastre um produto e, se desejar, marque-o para aparecer no Dashboard. As imagens podem ser um URL HTTP(S) ou um arquivo de até 1 MB. Em Produtos, abra os detalhes para conferir o cadastro.
- O Radar filtra a avaliação manual do catálogo. No Comparador, selecione um produto e cadastre os preços que encontrou. Não há busca automática de preços.
- Inteligência Artificial e Estúdio de Conteúdo usam modelos locais editáveis. Nenhum provedor de IA está conectado. O contrato `ContentProvider`, em `src/lib/commerce.ts`, serve como ponto de extensão. Em uma futura integração, mantenha credenciais em um servidor, jamais no bundle frontend.
- Campanhas são registros de planejamento. Automações verificam o catálogo somente quando executadas manualmente. Vendas, faturamento, cliques, comissões e pedidos começam em zero e não são rastreados nesta versão.
- Os registros ficam no `localStorage` deste perfil de navegador e endereço. Não sincronizam entre aparelhos ou portas diferentes. Limpar os dados do site os remove. Relatórios exporta CSV e uma cópia JSON dos registros; esta versão não oferece importação automática.

## Estrutura

- `src/app`: página e layout Next.js.
- `src/App.tsx`: navegação e estado compartilhado do workspace.
- `src/components`: painel, catálogo, ferramentas e componentes reutilizáveis.
- `src/lib`: tipos, persistência, formatação e modelos de conteúdo.
- `src/index.css`: Tailwind, tokens e tipografia. Há fontes de sistema como alternativa se as fontes web estiverem indisponíveis.
