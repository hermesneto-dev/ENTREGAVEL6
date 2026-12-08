# Entregáveis

- [x] **Parte 1 — Manipulação e validação de dados:** Criar uma função assíncrona com `async/await` e chamá-la dentro de um `useEffect`.
  - Evidência: `src/App.tsx` define `buscarPokemon` com `async/await` e chama `carregarPokemonInicial` dentro do `useEffect`.
- [x] **Parte 2 — Mini projeto (buscador de dados):** Criar formulário de busca com `useState`. Tratar os estados de Loading (exibir spinner ou texto), Error (falha na conexão) e Success (exibir dados). Exibir os dados em Cards do Tailwind.
  - Evidência: `src/App.tsx` gerencia formulário e estados; `src/index.css` e `tailwind.config.js` estilizam a ficha de resultados.
- [x] **Parte 3 — Tarefa de casa (desafio):** Adicionar tratamento para “Vazio/Não Encontrado”. Se a API retornar 404 (ex: Pokémon não existe), exibir uma tela amigável com um botão de “Limpar” para resetar a busca.
  - Evidência: `buscarPokemon` identifica HTTP 404, a tela `not-found` explica o resultado e oferece “Limpar busca”.
- [x] **Parte 4 — Reflexão (para pensar):** Responder no README: “Por que o useEffect é o local ideal para chamadas de API? Como o try/catch e o response.ok nos ajudam a lidar com erros de rede e erros HTTP?”
  - Evidência: seção “Reflexão” em `README.md` responde às duas perguntas.
