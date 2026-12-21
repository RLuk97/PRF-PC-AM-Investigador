# PRF-AM + PC-AM Investigador — App de Estudos

App web de estudos para os concursos da **Polícia Rodoviária Federal (lotação Amazonas)** e da **Polícia Civil do Amazonas (Investigador)**. Tudo embutido, sem servidor, sem login e sem etapa de build: é HTML + CSS + JavaScript (ES modules) puro, pronto para publicar na Vercel.

## Funcionalidades

- **Seção de Estudo** — teoria resumida das 17 matérias dos dois editais, com pontos-chave e pegadinhas de banca. Ao abrir um assunto, um **timer de 10 minutos** começa a contar; quando zera, dispara automaticamente um **mini-quiz de 5 questões** daquele assunto (também dá para iniciar manualmente).
- **Seção de Provas** — **150 questões PC-AM** em múltipla escolha A–E (estilo FGV) e **150 itens PRF** em certo/errado (estilo Cebraspe, nota = acertos − erros), todos com **gabarito comentado**. Modos treino (gabarito na hora) e simulado (gabarito no fim), filtro por matéria e revisão dos erros.
- **Cronograma de 2h/dia** — semana modelo 50 + 50 + 20 min (domingo: simulado + revisão + planejamento), ciclo de 12 semanas e blocos marcáveis que abrem direto a teoria.
- **Progresso** — desempenho por matéria, histórico de sessões, erros para revisar e questões favoritas. Salvo no navegador via `localStorage`, com **exportar/importar em JSON** para backup ou troca de aparelho.
- **Mobile-first**, tema claro/escuro automático e navegação por abas com hash (`#/estudo`, `#/provas`, …).

> Cada pessoa/aparelho tem o próprio progresso, salvo naquele navegador. Limpar os dados do navegador apaga o progresso — exporte o JSON de vez em quando.

## Arquitetura (clean code em camadas)

O código segue separação de responsabilidades em camadas, com dependências apontando sempre para dentro (apresentação → aplicação → domínio). Dados e infraestrutura ficam nas bordas.

```
index.html                  Shell da página (topo, abas, toast) — sem lógica
src/
  main.js                   Composition root: monta dependências e inicia o app
  domain/                   Regras puras, sem DOM e sem storage
    scoring.js              Pontuação (Cebraspe acertos−erros, FGV acertos)
    session.js              Estado de uma sessão de questões (treino/simulado)
    progress.js             Modelo e regras do progresso do aluno
    questions.js            Seleção/embaralhamento/agrupamento de questões
    schedule.js             Regras do cronograma (dia atual, blocos, semana)
  application/              Casos de uso
    exam-service.js         Monta treinos/simulados/mini-quizzes e fecha sessões
    progress-service.js     Mantém o progresso e persiste toda alteração
    study-timer.js          Timer de 10 minutos do estudo
  infrastructure/           Bordas com o mundo externo
    progress-repository.js  Persistência em localStorage (com fallback em memória)
    file-transfer.js        Download/leitura de arquivos (export/import JSON)
  data/                     Dados puros embutidos (sem lógica)
    questions-pcam.js       150 questões PC-AM com gabarito comentado
    questions-prf.js        150 itens PRF com gabarito comentado
    study-modules.js        Teoria das 17 matérias
    schedule.js             Semana modelo + ciclo de 12 semanas
    index.js                Ponto único de acesso + índices por id
  presentation/             Interface (DOM)
    app.js                  Roteador por hash, abas e ações globais
    components.js           Componentes reutilizáveis (cards, barras, blocos)
    dom.js                  Utilidades de DOM (escape, toast)
    views/                  Uma view por tela (início, estudo, provas, quiz,
                            cronograma, progresso)
    styles/main.css         Folha de estilos única, mobile-first
tests/                      Testes automatizados (node:test)
```

Convenções:

- **Domínio não conhece DOM nem `localStorage`** — por isso é testável sem navegador.
- **Views não acessam estado global**: recebem um contexto com serviços e callbacks de navegação.
- **Dados são só dados**: para adicionar questões ou matérias, edite os arquivos de `src/data/` (os testes conferem contagens e integridade).
- Nomes em inglês no código; textos da interface em pt-BR. Campos dos dados (`titulo`, `enunciado`, `correta`…) mantêm os nomes originais do conteúdo.

## Como rodar localmente

Pré-requisito: qualquer servidor estático (módulos ES não carregam via `file://` em todos os navegadores).

```bash
npm start
# abre em http://localhost:5173
```

Ou, sem npm: `python3 -m http.server 5173` na raiz do projeto.

## Testes

```bash
npm test
```

Usa o test runner nativo do Node (`node --test`, Node ≥ 18), sem dependências. Cobre a pontuação Cebraspe/FGV, a integridade do banco (150 + 150 questões, 17 módulos, cronograma de 2h/dia), progresso, sessões e o timer de estudo.

## Publicar na Vercel

1. Suba este repositório para o GitHub.
2. Na [Vercel](https://vercel.com), clique em **Add New → Project** e importe o repositório.
3. Não precisa configurar nada: framework **Other**, sem build command e sem output directory (o `index.html` está na raiz). Clique em **Deploy**.
4. Pronto: a Vercel gera um link público. Cada novo commit na branch principal republica automaticamente.

O `vercel.json` já traz headers de segurança básicos e cache curto para os arquivos de `src/`.

## Conteúdo

Material autoral de treino, organizado a partir dos editais de referência PRF 2021 (Cebraspe) e PC-AM Investigador 2021 (FGV). Confira sempre o edital vigente do próximo concurso.
