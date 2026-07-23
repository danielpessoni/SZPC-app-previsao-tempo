# 🌤️ Aplicação Previsão do Tempo — Weather App

Aplicação web de consulta meteorológica em tempo real desenvolvida durante o evento **Black em Dobro** (promovido pela escola **Dev em Dobro**) e posteriormente **refatorada e aprimorada**. A versão final substitui o provedor de dados original por uma API sem necessidade de chave de acesso (*API Key*), inclui ícones vetoriais dinâmicos em SVG e traz tratamento completo de erros de requisição.

---

## 🕹️ Funções Existentes

*   **Consulta por Cidade:** Pesquisa de dados meteorológicos de qualquer localidade via caixa de texto e botão de busca.
*   **Dados em Tempo Real:** Exibição imediata da temperatura atual (em °C), condição climática (céu limpo, nublado, chuva, tempestade, etc.), porcentagem de umidade do ar e velocidade do vento em km/h.
*   **Ícones Ilustrativos Dinâmicos (Dia / Noite):** Alteração automática do ícone gráfico com base no código do clima retornado e no período do dia (ex: sol vs. lua para céu limpo).
*   **Formatação Automática:** Tratamento do texto digitado para garantir a exibição elegante com a primeira letra em caixa alta.
*   **Feedbacks ao Usuário:** Mensagens de alerta explicativas (`alert`) caso o local não seja encontrado ou haja instabilidade de network.
*   **Mapeamento de Ícones com Objetos JS:** Aplicação de Objetos (`{}`) como estruturas de chave-valor para mapear os códigos da API aos ícones SVG correspondentes de forma limpa e direta.

---

## 🚀 Diferenciais e Melhorias Aplicadas (Refatoração)

Em relação ao projeto base apresentado na aula, foram implementadas as seguintes evoluções técnicas:

*   **Migração da API (wttr.in):** Eliminação da necessidade de credenciais/chaves privadas de API (`WeatherAPI`), aumentando a segurança do repositório e simplificando a execução do projeto.
*   **Tratamento de Erros e Resiliência (`try/catch`):** Implementação de capturas de exceção no fluxo de requisição `async/await`, validando o status HTTP (`resposta.ok`) e conferindo a existência dos dados antes da renderização.
*   **Sanitização e Sanitização de Input:** Sanitização do campo de busca utilizando `.trim()` para remover espaços acidentais e formatação automatizada do nome do local.
*   **Motor de Ícones SVG Open-Source:** Integração com a biblioteca *Basmilius Weather Icons*, mapeando códigos de clima para SVGs modernos de alta definição.
*   **Lógica de Detecção UV (Dia vs. Noite):** Função utilitária que analisa métricas de radiação UV (`uvIndex`) para determinar se a busca refere-se ao período diurno ou noturno, chaveando os ícones correspondentes.

---

## 🛠️ Stacks Utilizadas

*   **HTML5:** Estrutura para entrada de dados, container de informações e favicon personalizado.
*   **CSS3:** Layout estilizado com *Flexbox*, centralização na tela, sombras profundas (`box-shadow`), tipografia do Google Fonts (*Red Hat Display*) e imagem de fundo customizada.
*   **JavaScript (ES6+):** Programação assíncrona com `async/await`, consumo de API REST via `fetch()`, manipulação do DOM e lógica condicional.
*   **API Utilizada:** [wttr.in](https://wttr.in/) (com respostas formatadas em JSON `format=j1` e tradução nativa em português `lang=pt`).

---

## 🎯 Contexto e Propósito Histórico

Este repositório registra o estudo prático sobre consumo de APIs RESTful, assincronismo (`async/await`) e manipulação do DOM em JavaScript. A partir do projeto base do evento **Black em Dobro**, o código foi refatorado para operar sem dependência de chaves privadas de API, utilizando Objetos em JavaScript para o mapeamento dinâmico de recursos visuais (SVGs) e implementando tratamento de exceções para garantir a estabilidade da aplicação.