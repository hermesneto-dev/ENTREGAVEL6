# CampoDex — Buscador de Pokémon

Aplicação React em português que consulta a [PokéAPI](https://pokeapi.co/) para pesquisar Pokémon pelo nome ou número da Pokédex. A interface organiza os dados em uma ficha de campo e informa com clareza o que acontece durante cada requisição.

## Executar localmente

Requisitos: Node.js 20 ou superior e pnpm 11.

```bash
pnpm install
pnpm dev
```

Para gerar a versão de produção:

```bash
pnpm build
pnpm preview
```

## O que a aplicação demonstra

- **Async/await e `useEffect`:** ao abrir a página, uma função assíncrona busca o Pokémon inicial (Pikachu, número 25). O efeito também cancela a requisição se o componente for desmontado.
- **Busca com `useState`:** o formulário armazena o termo e o componente mantém os dados, o status da requisição e as mensagens de validação em estado React. A busca enviada pelo usuário é executada no evento de submit.
- **Loading, error e success:** durante a consulta, a interface mostra o estado de carregamento. Em uma falha de rede, apresenta uma mensagem e uma ação para tentar novamente. Quando a resposta é válida, exibe uma ficha com ilustração, tipos, altura, peso, experiência e habilidades.
- **Vazio e não encontrado:** uma entrada em branco recebe orientação antes da requisição. Se a API responder 404, a página mostra uma mensagem amigável e o botão “Limpar busca”.
- **Validação:** a busca remove espaços externos e aceita letras, números e hífen.
- **Estilização:** Tailwind CSS é configurado no projeto, com uma camada visual própria inspirada em cadernos de exploração e fichas de campo.

## Reflexão

### Por que o `useEffect` é o local ideal para chamadas de API?

O `useEffect` permite executar um efeito colateral depois que o React renderiza o componente. Uma chamada de rede é um efeito externo à renderização: ela depende do ciclo de vida da tela, mas não deve acontecer dentro da função que descreve a interface. Com uma lista de dependências vazia, o efeito busca os dados iniciais quando o componente é montado. Para uma pesquisa iniciada diretamente pelo usuário, a chamada fica no evento de submit do formulário, pois é a ação que deve dispará-la.

### Como o `try/catch` e o `response.ok` ajudam a lidar com erros?

O `try/catch` captura falhas ocorridas durante o `fetch` e a leitura da resposta, como problemas de conexão, e impede que uma rejeição fique sem tratamento. No entanto, o `fetch` normalmente não lança uma exceção para respostas HTTP como 404 ou 500. Por isso, é necessário verificar `response.ok`, que indica se o status HTTP foi bem-sucedido, e lançar um erro quando não for. A aplicação então diferencia o status 404 — exibido como “não encontrado” — de outros erros HTTP e de falhas de rede.

## API e créditos

Os dados são fornecidos pela [PokéAPI](https://pokeapi.co/). O projeto é um exercício educacional independente e não é afiliado à Nintendo, The Pokémon Company ou Game Freak.
