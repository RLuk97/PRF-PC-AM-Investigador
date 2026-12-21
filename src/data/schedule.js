/**
 * Cronograma de 2h/dia: semana modelo (50 + 50 + 20 min; domingo com
 * simulado, revisão e planejamento) e ciclo de 12 semanas.
 */
export const WEEK_TEMPLATE = [
  {
    "dia": "Segunda",
    "blocos": [
      {
        "titulo": "Língua Portuguesa",
        "detalhe": "Teoria no app + exemplos comentados",
        "minutos": 50,
        "moduloId": "portugues"
      },
      {
        "titulo": "Direito Constitucional",
        "detalhe": "Arts. 5º, 37 e 144 primeiro",
        "minutos": 50,
        "moduloId": "constitucional"
      },
      {
        "titulo": "Questões do dia",
        "detalhe": "Mini-quiz do assunto estudado",
        "minutos": 20,
        "acao": "questoes"
      }
    ]
  },
  {
    "dia": "Terça",
    "blocos": [
      {
        "titulo": "Legislação de Trânsito (PRF)",
        "detalhe": "CTB: infrações, penalidades e velocidades",
        "minutos": 50,
        "moduloId": "transito"
      },
      {
        "titulo": "Direito Penal",
        "detalhe": "Parte geral e crimes contra a administração",
        "minutos": 50,
        "moduloId": "penal"
      },
      {
        "titulo": "Questões do dia",
        "detalhe": "Mini-quiz do assunto estudado",
        "minutos": 20,
        "acao": "questoes"
      }
    ]
  },
  {
    "dia": "Quarta",
    "blocos": [
      {
        "titulo": "Direito Administrativo",
        "detalhe": "Atos, poderes, licitações e Lei 8.112",
        "minutos": 50,
        "moduloId": "administrativo"
      },
      {
        "titulo": "Contabilidade (PC-AM) · Ética e DH (PRF)",
        "detalhe": "Alterne a cada semana conforme a prova mais próxima",
        "minutos": 50,
        "moduloId": "contabilidade"
      },
      {
        "titulo": "Questões do dia",
        "detalhe": "Mini-quiz do assunto estudado",
        "minutos": 20,
        "acao": "questoes"
      }
    ]
  },
  {
    "dia": "Quinta",
    "blocos": [
      {
        "titulo": "Raciocínio Lógico-Matemático",
        "detalhe": "Lógica, porcentagem e regra de três",
        "minutos": 50,
        "moduloId": "rlm"
      },
      {
        "titulo": "Informática",
        "detalhe": "Segurança da informação e planilhas",
        "minutos": 50,
        "moduloId": "informatica"
      },
      {
        "titulo": "Questões do dia",
        "detalhe": "Mini-quiz do assunto estudado",
        "minutos": 20,
        "acao": "questoes"
      }
    ]
  },
  {
    "dia": "Sexta",
    "blocos": [
      {
        "titulo": "Processual Penal + Legislação Especial",
        "detalhe": "Inquérito, prisões, drogas e Maria da Penha",
        "minutos": 50,
        "moduloId": "processual-penal"
      },
      {
        "titulo": "Amazonas (PC-AM) · Geopolítica e Física (PRF)",
        "detalhe": "Matéria regional de um lado, blocos da PRF do outro",
        "minutos": 50,
        "moduloId": "amazonas"
      },
      {
        "titulo": "Questões do dia",
        "detalhe": "Mini-quiz do assunto estudado",
        "minutos": 20,
        "acao": "questoes"
      }
    ]
  },
  {
    "dia": "Sábado",
    "blocos": [
      {
        "titulo": "Administração (PC-AM) · Inglês (PRF)",
        "detalhe": "Teorias e motivação / leitura e gramática básica",
        "minutos": 50,
        "moduloId": "administracao"
      },
      {
        "titulo": "Matéria mais fraca da semana",
        "detalhe": "Veja em Desempenho onde você mais erra e volte nela",
        "minutos": 50,
        "moduloId": "legislacao-especial"
      },
      {
        "titulo": "Revisão de erros",
        "detalhe": "Refaça as questões erradas da semana",
        "minutos": 20,
        "acao": "erros"
      }
    ]
  },
  {
    "dia": "Domingo",
    "blocos": [
      {
        "titulo": "Simulado curto",
        "detalhe": "30 questões cronometradas, sem consultar gabarito",
        "minutos": 60,
        "acao": "simulado"
      },
      {
        "titulo": "Revisão de erros do simulado",
        "detalhe": "Leia o comentário de cada erro e anote a pegadinha",
        "minutos": 40,
        "acao": "erros"
      },
      {
        "titulo": "Planejar a semana",
        "detalhe": "Marque os blocos cumpridos e ajuste o foco",
        "minutos": 20
      }
    ]
  }
];

export const TWELVE_WEEK_CYCLE = [
  {
    "semana": 1,
    "foco": "Base: Português, Constitucional e Trânsito",
    "meta": "Fechar os módulos de Português, Constitucional e Trânsito; 100 questões na semana"
  },
  {
    "semana": 2,
    "foco": "Base jurídica: Penal e Administrativo",
    "meta": "Excludentes, crimes contra a administração, atos e poderes"
  },
  {
    "semana": 3,
    "foco": "Processual Penal e Legislação Especial",
    "meta": "Inquérito, prisões, drogas, Maria da Penha e desarmamento"
  },
  {
    "semana": 4,
    "foco": "Exatas e informática",
    "meta": "RLM, Informática, Contabilidade e Física sem medo"
  },
  {
    "semana": 5,
    "foco": "Matérias regionais e humanas",
    "meta": "Amazonas, Geopolítica, Ética, Direitos Humanos e Inglês"
  },
  {
    "semana": 6,
    "foco": "Administração e revisão geral 1",
    "meta": "Teorias administrativas + refazer todos os erros até aqui"
  },
  {
    "semana": 7,
    "foco": "Aprofundamento nas matérias de maior peso",
    "meta": "Trânsito e Português de novo, agora só com questões difíceis"
  },
  {
    "semana": 8,
    "foco": "Simulados alternados PC-AM x PRF",
    "meta": "Um simulado de cada trilha no domingo e na quarta"
  },
  {
    "semana": 9,
    "foco": "Ataque aos pontos fracos",
    "meta": "Use o Desempenho: as 3 matérias com menor acerto viram prioridade"
  },
  {
    "semana": 10,
    "foco": "Revisão de pegadinhas",
    "meta": "Relêia as pegadinhas de cada módulo e refaça os mini-quizzes"
  },
  {
    "semana": 11,
    "foco": "Reta final: provas completas",
    "meta": "Simulado de 60 questões no domingo, no tempo real de prova"
  },
  {
    "semana": 12,
    "foco": "Revisão leve e confiança",
    "meta": "Só revisão de erros e resumos; nada de matéria nova"
  }
];
