/**
 * Módulos de teoria das 17 matérias (Seção de Estudo).
 * Conteúdo autoral de treino, organizado a partir dos editais de referência
 * PRF 2021 (Cebraspe) e PC-AM Investigador 2021 (FGV).
 */
export const STUDY_MODULES = [
  {
    "id": "portugues",
    "titulo": "Língua Portuguesa",
    "selo": "PC-AM + PRF",
    "fontes": [
      {
        "trilha": "pcam",
        "materia": "Língua Portuguesa"
      },
      {
        "trilha": "prf",
        "materia": "Língua Portuguesa"
      }
    ],
    "resumo": "É a matéria que mais pesa nas duas provas somadas. FGV cobra interpretação com gramática aplicada ao texto; Cebraspe cobra reescrita e correção gramatical. Domine concordância, regência, crase e pontuação.",
    "topicos": [
      {
        "titulo": "Concordância verbal — os casos que caem",
        "texto": "• 'Haver' = existir é impessoal: 'Havia muitos candidatos' (nunca 'haviam').\n• 'Fazer' indicando tempo é impessoal: 'Faz dois anos'.\n• 'Existir' concorda com o sujeito: 'Existem vagas'.\n• Partícula apassivadora: 'Vendem-se casas' / 'Vende-se casa' — o verbo concorda com o sujeito paciente.\n• Índice de indeterminação (verbo transitivo indireto + se): verbo no singular — 'Precisa-se de investigadores'."
      },
      {
        "titulo": "Regência e crase",
        "texto": "• Assistir a = presenciar ('assistiu à audiência'); assistir alguém = ajudar.\n• Obedecer a, aspirar a (desejar), visar a (objetivar), preferir X a Y (sem 'do que').\n• Crase = preposição 'a' + artigo 'a': só antes de palavra feminina determinada. Nunca antes de verbo, palavra masculina ou pronome pessoal.\n• Teste: troque por palavra masculina; se virar 'ao', há crase ('foi à delegacia' → 'foi ao distrito')."
      },
      {
        "titulo": "Pontuação e sintaxe",
        "texto": "• Nunca separe sujeito do verbo nem verbo do objeto com vírgula.\n• Oração adjetiva explicativa vem entre vírgulas; a restritiva, sem vírgulas.\n• Aposto explicativo é isolado por vírgulas: 'Manaus, capital do Amazonas, ...'.\n• Agente da passiva: quem pratica a ação na voz passiva ('foi entregue pelo escrivão')."
      },
      {
        "titulo": "Conectivos e sentido",
        "texto": "• Concessão: embora, apesar de, ainda que. Oposição: mas, porém, contudo, todavia.\n• Causa: porque, visto que, uma vez que. Consequência: portanto, logo, por isso.\n• 'Conforme' = de acordo com. 'Conquanto' = embora (não confundir com 'portanto').\n• Negação de 'todos' é 'pelo menos um não'; cuidado com trocas de sentido em reescritas do Cebraspe."
      },
      {
        "titulo": "Colocação pronominal e verbos",
        "texto": "• Palavra negativa, advérbio e conjunção subordinativa atraem o pronome: 'Não me disseram', 'Quando me chamaram...'.\n• Não se inicia frase com pronome oblíquo átono na norma culta.\n• Futuro do subjuntivo: 'se ele vier', 'quando eu puder', 'se houver'.\n• Mais-que-perfeito: ação passada anterior a outra passada ('tinha saído quando cheguei')."
      }
    ],
    "pegadinhas": [
      "Cebraspe adora trocar 'mas' por 'mais' e 'a fim de' (finalidade) por 'afim' (semelhança).",
      "FGV: a alternativa 'correta' costuma parafrasear o texto; desconfie de extrapolações com 'sempre', 'nunca', 'todos'.",
      "'É proibido entrada' (sem artigo) está certo; 'É proibida a entrada' (com artigo) também — o erro é misturar."
    ]
  },
  {
    "id": "rlm",
    "titulo": "Raciocínio Lógico-Matemático",
    "selo": "PC-AM + PRF",
    "fontes": [
      {
        "trilha": "pcam",
        "materia": "Raciocínio Lógico-Matemático"
      },
      {
        "trilha": "prf",
        "materia": "Raciocínio Lógico-Matemático"
      }
    ],
    "resumo": "Poucas questões, mas muito treináveis: lógica proposicional, porcentagens, regra de três e sequências resolvem quase tudo.",
    "topicos": [
      {
        "titulo": "Lógica proposicional",
        "texto": "• Condicional p → q só é falsa com V → F.\n• Equivalente da condicional: contrapositiva 'se não q, então não p' e 'não p ou q'.\n• Negação de 'todos' = 'pelo menos um não'; de 'nenhum' = 'pelo menos um'; de 'p e q' = 'não p ou não q' (De Morgan).\n• 'Se e somente se' é bicondicional: verdadeira quando p e q têm o mesmo valor."
      },
      {
        "titulo": "Porcentagem e juros",
        "texto": "• Aumento de 10% e depois desconto de 10% não voltam ao preço original: 200 → 220 → 198.\n• Juros simples: J = C·i·t. Juros compostos: M = C·(1+i)^t.\n• Desconto de 20% = multiplicar por 0,8; aumento de 20% = multiplicar por 1,2."
      },
      {
        "titulo": "Regra de três e proporções",
        "texto": "• Direta: mais agentes, mais serviço (multiplica cruzado).\n• Inversa: mais agentes, menos tempo (produto constante: 4 agentes × 6h = 3 agentes × 8h).\n• Velocidade média = distância ÷ tempo; converter km/h para m/s divide por 3,6."
      },
      {
        "titulo": "Sequências, combinatória e probabilidade",
        "texto": "• Observe as diferenças entre termos: 2, 6, 12, 20, 30 (diferenças 4, 6, 8, 10).\n• Permutação de n elementos: n! (5 pessoas em 5 cadeiras = 120).\n• Probabilidade = casos favoráveis ÷ casos possíveis."
      }
    ],
    "pegadinhas": [
      "Em diagramas de conjuntos, 'alguns' não garante interseção com um terceiro conjunto.",
      "Cebraspe mistura unidades (km/h x m/s, minutos x horas) para induzir erro de conta."
    ]
  },
  {
    "id": "informatica",
    "titulo": "Noções de Informática",
    "selo": "PC-AM + PRF",
    "fontes": [
      {
        "trilha": "pcam",
        "materia": "Noções de Informática"
      },
      {
        "trilha": "prf",
        "materia": "Informática"
      }
    ],
    "resumo": "Windows, Office/planilhas, internet e segurança da informação. Segurança (malware, phishing, backup) é o tema favorito das duas bancas.",
    "topicos": [
      {
        "titulo": "Segurança da informação",
        "texto": "• Ransomware: criptografa arquivos e exige resgate. Phishing: fraude que imita entidade confiável para roubar dados.\n• Spyware espiona; worm se propaga sozinho pela rede; vírus precisa de hospedeiro.\n• Firewall filtra tráfego de rede. Antivírus detecta/remove malware — funções diferentes.\n• Autenticação em dois fatores (2FA) e backup fora do local dos dados são boas práticas clássicas de prova."
      },
      {
        "titulo": "Windows e atalhos",
        "texto": "• Windows+L bloqueia; Windows+E abre o Explorador; Ctrl+A seleciona tudo; Ctrl+C/X/V copia/recorta/cola; Ctrl+Z desfaz.\n• RAM é volátil (apaga ao desligar); HD/SSD são armazenamento permanente.\n• .exe = executável (cautela); .pdf = documento portátil."
      },
      {
        "titulo": "Planilhas e internet",
        "texto": "• =SOMA(A1:A5) soma o intervalo; =MÉDIA calcula a média; dois-pontos = intervalo, ponto e vírgula = células separadas.\n• HTTPS = HTTP com criptografia (TLS). IP identifica o dispositivo na rede.\n• Cco = cópia oculta no e-mail. Nuvem = serviços/armazenamento pela internet, sob demanda.\n• Navegação anônima não grava histórico local, mas não torna o usuário invisível."
      }
    ],
    "pegadinhas": [
      "Certificado digital ICP-Brasil dá validade jurídica à assinatura eletrônica.",
      "SSD não é memória volátil — quem perde dados ao desligar é a RAM."
    ]
  },
  {
    "id": "constitucional",
    "titulo": "Direito Constitucional",
    "selo": "PC-AM + PRF",
    "fontes": [
      {
        "trilha": "pcam",
        "materia": "Direito Constitucional"
      },
      {
        "trilha": "prf",
        "materia": "Direito Constitucional"
      }
    ],
    "resumo": "Art. 5º (direitos fundamentais), art. 37 (administração) e art. 144 (segurança pública) concentram a maioria das questões das duas provas.",
    "topicos": [
      {
        "titulo": "Fundamentos e objetivos (arts. 1º a 4º)",
        "texto": "• Fundamentos: soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa, pluralismo político.\n• Objetivos: construir sociedade livre/justa/solidária, garantir desenvolvimento, erradicar pobreza, promover o bem de todos sem discriminação.\n• Não confunda: erradicar a pobreza é objetivo, não fundamento."
      },
      {
        "titulo": "Direitos fundamentais (art. 5º)",
        "texto": "• Casa é asilo inviolável: só entra sem consentimento em flagrante, desastre, socorro ou ordem judicial durante o dia.\n• Habeas corpus protege a locomoção; mandado de segurança, direito líquido e certo; habeas data, informações pessoais.\n• Presunção de inocência até o trânsito em julgado. Lei penal não retroage, salvo para beneficiar o réu.\n• Prisão comunicada imediatamente ao juiz e à família; preso tem direito ao silêncio e a advogado.\n• Prova ilícita é inadmissível. Manifestação do pensamento é livre, vedado o anonimato."
      },
      {
        "titulo": "Administração e servidores (art. 37)",
        "texto": "• Princípios expressos: LIMPE — Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência.\n• Concurso público: validade de até 2 anos, prorrogável uma vez por igual período.\n• Acumulação só nas exceções: dois cargos de professor; professor + técnico/científico; dois cargos de saúde.\n• Estabilidade após 3 anos de efetivo exercício (com avaliação especial)."
      },
      {
        "titulo": "Segurança pública (art. 144)",
        "texto": "• Órgãos: PF, PRF, polícia ferroviária federal, polícias civis, polícias militares e bombeiros, polícias penais.\n• PRF: patrulhamento ostensivo das rodovias federais. Polícia civil: polícia judiciária e apuração de infrações (exceto militares), dirigida por delegado de carreira.\n• Polícia militar: policiamento ostensivo e preservação da ordem pública.\n• Segurança pública é dever do Estado, direito e responsabilidade de todos."
      }
    ],
    "pegadinhas": [
      "Policial não pode fazer greve (entendimento do STF) — tema recorrente na PRF.",
      "Tratado de direitos humanos aprovado com quórum de emenda (3/5, dois turnos) equivale a emenda constitucional.",
      "Voto facultativo: analfabetos, maiores de 70 e jovens de 16 a 18 anos."
    ]
  },
  {
    "id": "administrativo",
    "titulo": "Direito Administrativo",
    "selo": "PC-AM + PRF",
    "fontes": [
      {
        "trilha": "pcam",
        "materia": "Direito Administrativo"
      },
      {
        "trilha": "prf",
        "materia": "Direito Administrativo"
      }
    ],
    "resumo": "Atos administrativos, poderes, licitações, servidores (Lei 8.112 na PRF) e responsabilidade do Estado.",
    "topicos": [
      {
        "titulo": "Atos administrativos",
        "texto": "• Atributos: presunção de legitimidade, imperatividade e autoexecutoriedade.\n• Anulação (ato ilegal): efeitos retroativos (ex tunc). Revogação (conveniência/oportunidade): efeitos daí em diante (ex nunc), respeitados direitos adquiridos.\n• Ato vinculado: lei define tudo. Ato discricionário: margem de escolha dentro da lei (mérito administrativo).\n• Autotutela: a administração anula/revoga seus atos sem precisar do Judiciário (Súmulas 346 e 473 do STF)."
      },
      {
        "titulo": "Poderes administrativos",
        "texto": "• Poder de polícia: restringe direitos individuais em benefício do interesse público (fiscalização, licenças, multas de trânsito).\n• Poder hierárquico: dar ordens, fiscalizar, delegar e avocar.\n• Poder disciplinar: punir servidores e particulares ligados à administração, sempre com processo e ampla defesa.\n• Abuso de poder: excesso de poder (fora da competência) ou desvio de finalidade."
      },
      {
        "titulo": "Organização e licitações",
        "texto": "• Desconcentração: distribui competências entre órgãos da mesma pessoa jurídica. Descentralização: transfere a outra pessoa (autarquia, concessionária).\n• Administração indireta: autarquias, fundações públicas, empresas públicas e sociedades de economia mista.\n• Pregão: bens e serviços comuns, menor preço. Inexigibilidade: inviabilidade de competição. Dispensa: hipóteses legais (Lei 14.133/2021)."
      },
      {
        "titulo": "Servidores e responsabilidade do Estado",
        "texto": "• Lei 8.112/1990: posse em 30 dias, exercício em 15; estágio probatório de 36 meses; advertência por escrito para faltas leves.\n• Cargo em comissão: livre nomeação e exoneração (direção, chefia, assessoramento).\n• Responsabilidade civil do Estado é objetiva (risco administrativo), com direito de regresso contra o agente culpado/doloso.\n• Improbidade (Lei 8.429/1992) exige dolo após a Lei 14.230/2021."
      }
    ],
    "pegadinhas": [
      "PRF é órgão da administração direta federal (não é autarquia).",
      "Bens de uso comum (ruas, praças) x uso especial (delegacia, viatura) x dominicais (sem destinação)."
    ]
  },
  {
    "id": "penal",
    "titulo": "Direito Penal",
    "selo": "PC-AM + PRF",
    "fontes": [
      {
        "trilha": "pcam",
        "materia": "Penal, Processual e Leg. Especial"
      },
      {
        "trilha": "prf",
        "materia": "Direito Penal"
      }
    ],
    "resumo": "Parte geral (dolo, culpa, excludentes, pena) e crimes contra a administração pública e o patrimônio — o núcleo das duas provas.",
    "topicos": [
      {
        "titulo": "Crime: dolo, culpa e tentativa",
        "texto": "• Dolo: quis o resultado ou assumiu o risco (dolo eventual). Culpa: imprudência, negligência ou imperícia.\n• Tentativa: pena do crime consumado reduzida de 1/3 a 2/3.\n• Erro de tipo exclui o dolo; punição por culpa só se houver previsão legal.\n• Menores de 18 anos são inimputáveis (sujeitos ao ECA)."
      },
      {
        "titulo": "Excludentes de ilicitude (art. 23 do CP)",
        "texto": "• Estado de necessidade, legítima defesa, estrito cumprimento do dever legal e exercício regular de direito.\n• Legítima defesa: repelir, com meios moderados, agressão injusta atual ou iminente.\n• Arrependimento posterior não exclui o crime: apenas reduz a pena (crimes sem violência/grave ameaça)."
      },
      {
        "titulo": "Pena e punibilidade",
        "texto": "• Tempo máximo de cumprimento: 40 anos (Pacote Anticrime).\n• Prescrição extingue a punibilidade. Reincidência: novo crime após trânsito em julgado de condenação anterior.\n• Legalidade: não há crime sem lei anterior que o defina."
      },
      {
        "titulo": "Crimes que mais caem",
        "texto": "• Furto x roubo: roubo tem violência ou grave ameaça. Homicídio qualificado: 12 a 30 anos.\n• Peculato: funcionário apropria-se/desvia bem de que tem posse em razão do cargo.\n• Concussão: exigir vantagem indevida. Corrupção passiva: solicitar/receber. Corrupção ativa: oferecer/prometer (particular).\n• Concurso de pessoas: cada um responde na medida de sua culpabilidade."
      }
    ],
    "pegadinhas": [
      "Exigir = concussão; solicitar/receber = corrupção passiva. A banca troca os verbos.",
      "Homicídio simples: 6 a 20 anos. Qualificado: 12 a 30 anos."
    ]
  },
  {
    "id": "processual-penal",
    "titulo": "Direito Processual Penal",
    "selo": "PC-AM + PRF",
    "fontes": [
      {
        "trilha": "pcam",
        "materia": "Penal, Processual e Leg. Especial"
      },
      {
        "trilha": "prf",
        "materia": "Direito Processual Penal"
      }
    ],
    "resumo": "Inquérito policial, prisões (flagrante, preventiva, temporária), provas e busca — a rotina do investigador e do PRF.",
    "topicos": [
      {
        "titulo": "Inquérito policial",
        "texto": "• Procedimento administrativo, inquisitivo, presidido pelo delegado; prepara a ação penal.\n• Prazos: 10 dias com indiciado preso; 30 dias solto (regra do CPP).\n• Indiciamento é ato fundamentado da autoridade policial — não é condenação.\n• MP pode requisitar diligências e a instauração de inquérito; a ação penal pública é privativa do MP (denúncia)."
      },
      {
        "titulo": "Prisões",
        "texto": "• Flagrante: cometendo, acabou de cometer, perseguido logo após ou encontrado logo depois com objetos do crime. Qualquer pessoa pode prender; policiais devem prender.\n• Audiência de custódia em até 24 horas.\n• Preventiva: decisão do juiz (nunca do delegado, nem de ofício pelo juiz na investigação), com materialidade + indícios de autoria + fundamento do art. 312.\n• Temporária: só o juiz decreta, a pedido do MP ou representação policial.\n• Fiança pelo delegado: pena máxima de até 4 anos."
      },
      {
        "titulo": "Provas e buscas",
        "texto": "• Prova ilícita é inadmissível, assim como a derivada dela (frutos da árvore envenenada).\n• Busca domiciliar exige mandado judicial e cumprimento durante o dia (salvo flagrante/desastre/socorro).\n• Busca pessoal sem mandado: fundada suspeita de arma proibida ou corpo de delito; também em caso de prisão.\n• Exame de corpo de delito é indispensável se o crime deixa vestígios — confissão não o supre.\n• Cadeia de custódia documenta a história do vestígio e preserva sua integridade."
      },
      {
        "titulo": "Direitos do acusado",
        "texto": "• Direito ao silêncio sem prejuízo; interrogatório é meio de defesa.\n• Assistência da família e de advogado desde a prisão.\n• Presunção de inocência até o trânsito em julgado."
      }
    ],
    "pegadinhas": [
      "Delegado não decreta prisão preventiva nem temporária — apenas representa ao juiz.",
      "Prazo do inquérito com preso (10 dias) é o número que a banca mais troca."
    ]
  },
  {
    "id": "legislacao-especial",
    "titulo": "Legislação Especial",
    "selo": "PC-AM + PRF",
    "fontes": [
      {
        "trilha": "pcam",
        "materia": "Penal, Processual e Leg. Especial"
      },
      {
        "trilha": "prf",
        "materia": "Legislação Especial"
      }
    ],
    "resumo": "Drogas, Maria da Penha, Estatuto do Desarmamento, crimes hediondos, tortura e abuso de autoridade.",
    "topicos": [
      {
        "titulo": "Lei de Drogas (11.343/2006)",
        "texto": "• Uso pessoal (art. 28): advertência, serviços à comunidade e medida educativa — sem prisão.\n• Tráfico (art. 33): reclusão de 5 a 15 anos; equiparado a hediondo (sem graça, anistia ou fiança)."
      },
      {
        "titulo": "Maria da Penha (11.340/2006)",
        "texto": "• Cinco formas de violência: física, psicológica, sexual, patrimonial e moral.\n• Não exige coabitação: basta vínculo doméstico/familiar ou relação íntima de afeto.\n• Medidas protetivas decididas pelo juiz em até 48 horas; em risco iminente, a polícia pode afastar o agressor do lar."
      },
      {
        "titulo": "Desarmamento e hediondos",
        "texto": "• Porte de arma proibido em regra, salvo categorias autorizadas (forças de segurança etc.).\n• Posse irregular: detenção de 1 a 3 anos. Porte ilegal (uso permitido): reclusão de 2 a 4 anos.\n• Crimes hediondos e equiparados (tortura, tráfico, terrorismo): insuscetíveis de graça, anistia e indulto."
      },
      {
        "titulo": "Abuso de autoridade (13.869/2019)",
        "texto": "• Exige dolo específico: prejudicar outrem, beneficiar a si/terceiro ou agir por capricho/satisfação pessoal.\n• Divergência de interpretação da lei não configura abuso.\n• Aplica-se a policiais civis e rodoviários federais."
      }
    ],
    "pegadinhas": [
      "Uso de drogas não gera prisão — a banca tenta aplicar a pena do tráfico.",
      "Tortura é inafiançável e insuscetível de graça/anistia (art. 5º, XLIII, da CF)."
    ]
  },
  {
    "id": "transito",
    "titulo": "Legislação de Trânsito (CTB)",
    "selo": "Só PRF",
    "fontes": [
      {
        "trilha": "prf",
        "materia": "Legislação de Trânsito"
      }
    ],
    "resumo": "O bloco inteiro da prova da PRF: 30 dos 120 itens. Velocidades, infrações, penalidades, habilitação e crimes de trânsito são o coração do estudo.",
    "topicos": [
      {
        "titulo": "Velocidades máximas sem sinalização",
        "texto": "• Rodovia pista dupla: 110 km/h (automóveis). Pista simples: 100 km/h. Estrada: 60 km/h.\n• Vias urbanas: trânsito rápido 80, arterial 60, coletora 40, local 30 km/h.\n• Excesso acima de 50% da máxima: gravíssima (3x) + suspensão imediata do direito de dirigir."
      },
      {
        "titulo": "Infrações e penalidades clássicas",
        "texto": "• Sem CNH: gravíssima (3x). CNH vencida há mais de 30 dias: gravíssima.\n• Álcool ao volante: gravíssima (10x) + suspensão de 12 meses. Recusar o bafômetro gera as mesmas penalidades.\n• Celular na mão: gravíssima. Avançar sinal vermelho: gravíssima. Sem cinto: grave. Sem capacete (moto): gravíssima + suspensão.\n• Pontos: gravíssima 7, grave 5, média 4, leve 3. Suspensão: 40 pontos (sem gravíssima), 30 (uma), 20 (duas ou mais) em 12 meses."
      },
      {
        "titulo": "Habilitação",
        "texto": "• Categoria A: motos. B: até 3.500 kg e 8 lugares + condutor. C/D/E: veículos maiores, com exame toxicológico obrigatório.\n• Validade da CNH: 10 anos (até 49 anos), 5 anos (50–69), 3 anos (70+).\n• Crianças menores de 10 anos e abaixo de 1,45 m: banco traseiro com dispositivo de retenção."
      },
      {
        "titulo": "Circulação e sinalização",
        "texto": "• Ultrapassagem pela esquerda; pela contramão em curva sem visibilidade: gravíssima (5x).\n• Cruzamento sem sinalização: preferência de quem vem pela direita.\n• Veículos de emergência em urgência têm prioridade. R-1 = parada obrigatória; R-2 = dê a preferência.\n• Linha contínua amarela proíbe ultrapassar; placas de advertência são amarelas."
      },
      {
        "titulo": "Crimes de trânsito",
        "texto": "• Embriaguez ao volante (art. 306): detenção de 6 meses a 3 anos.\n• Omissão de socorro (art. 304): detenção de 6 meses a 1 ano ou multa.\n• Acidente sem vítima: retire os veículos da pista se possível (não retirar é infração média).\n• Advertência por escrito pode substituir multa leve/média se o infrator não tiver infrações nos últimos 12 meses. Recurso: prazo mínimo de 30 dias."
      }
    ],
    "pegadinhas": [
      "Recusar o bafômetro NÃO é 'direito sem consequência': multa 10x + suspensão de 12 meses.",
      "Suspensão por pontos não é mais '20 pontos para todos' — depende das gravíssimas.",
      "Compete à PRF fiscalizar e multar nas rodovias federais; o CONTRAN é o órgão máximo normativo do SNT."
    ]
  },
  {
    "id": "ingles",
    "titulo": "Língua Inglesa",
    "selo": "Só PRF",
    "fontes": [
      {
        "trilha": "prf",
        "materia": "Língua Inglesa"
      }
    ],
    "resumo": "Interpretação de textos curtos com gramática básica: tempos verbais, modais e vocabulário do cotidiano e do trânsito.",
    "topicos": [
      {
        "titulo": "Tempos verbais essenciais",
        "texto": "• Past simple: ação concluída ('stopped', 'went'). Present perfect: passado ligado ao presente ('has worked since 2015').\n• First conditional: If + present, will + verbo ('If it rains, the road will be slippery').\n• 'He doesn't drive' — com he/she/it, o auxiliar é 'does'."
      },
      {
        "titulo": "Modais e vocabulário",
        "texto": "• Must = obrigação forte. Should = recomendação. May/might = possibilidade.\n• Driver = motorista; passenger = passageiro; speed limit = limite de velocidade; driver's license = CNH; seat belt = cinto de segurança.\n• Plurais irregulares: policeman → policemen; child → children."
      }
    ],
    "pegadinhas": [
      "Falsos cognatos: 'actually' = na verdade (não 'atualmente'); 'pretend' = fingir.",
      "'Because of' + substantivo indica causa; 'because' + oração."
    ]
  },
  {
    "id": "etica",
    "titulo": "Ética e Cidadania",
    "selo": "Só PRF",
    "fontes": [
      {
        "trilha": "prf",
        "materia": "Ética e Cidadania"
      }
    ],
    "resumo": "Código de Ética do Servidor (Decreto 1.171/1994), deveres funcionais e cidadania.",
    "topicos": [
      {
        "titulo": "Conduta do servidor",
        "texto": "• Dignidade, decoro, zelo, eficácia e consciência dos princípios morais norteiam a conduta.\n• Urbanidade e impessoalidade no atendimento; vedado usar recursos públicos para fins particulares.\n• Sigilo sobre assuntos da repartição, ressalvada a transparência prevista em lei.\n• Aceitar vantagem em razão do cargo pode configurar corrupção passiva e improbidade."
      },
      {
        "titulo": "Cidadania",
        "texto": "• Cidadania combina direitos (civis, políticos, sociais) e deveres (respeitar leis, contribuir com a coletividade).\n• Moralidade administrativa vai além da legalidade formal: exige honestidade e lealdade às instituições."
      }
    ],
    "pegadinhas": [
      "Presente de valor elevado de interessado em decisão do servidor não é 'gentileza': é vedado."
    ]
  },
  {
    "id": "fisica",
    "titulo": "Física",
    "selo": "Só PRF",
    "fontes": [
      {
        "trilha": "prf",
        "materia": "Física"
      }
    ],
    "resumo": "Cinemática e dinâmica aplicadas ao trânsito: velocidade, frenagem, atrito e energia.",
    "topicos": [
      {
        "titulo": "Movimento e velocidade",
        "texto": "• Converter km/h → m/s: dividir por 3,6 (72 km/h = 20 m/s).\n• MRU: velocidade constante, aceleração nula. Queda livre: g ≈ 9,8 m/s² (prova usa 10).\n• Velocidade média = distância total ÷ tempo total."
      },
      {
        "titulo": "Frenagem, atrito e energia",
        "texto": "• Distância de frenagem cresce com o quadrado da velocidade: dobrar a velocidade quadruplica a distância.\n• Energia cinética Ec = (m·v²)/2 — por isso colisões rápidas são tão destrutivas.\n• O atrito pneu–asfalto permite frear, acelerar e fazer curvas; pista molhada reduz o atrito."
      }
    ],
    "pegadinhas": [
      "A banca mistura km/h com m/s sem avisar: converta antes de calcular."
    ]
  },
  {
    "id": "geopolitica",
    "titulo": "Geopolítica",
    "selo": "Só PRF",
    "fontes": [
      {
        "trilha": "prf",
        "materia": "Geopolítica"
      }
    ],
    "resumo": "Brasil no mundo e na América do Sul, Amazônia, fronteiras e integração regional.",
    "topicos": [
      {
        "titulo": "Brasil e América do Sul",
        "texto": "• Maior país da América do Sul; fronteira com 10 países (todos, exceto Chile e Equador).\n• Mercosul: Brasil, Argentina, Paraguai e Uruguai (Tratado de Assunção, 1991).\n• Aquífero Guarani: um dos maiores reservatórios subterrâneos do mundo (BR, AR, PY, UY)."
      },
      {
        "titulo": "Amazônia e integração",
        "texto": "• Amazônia Legal: 9 estados (AC, AM, AP, MA parcial, MT, PA, RO, RR, TO) — não é só o Amazonas.\n• BR-174: Manaus–Boa Vista. BR-319: Manaus–Porto Velho. Zona Franca de Manaus: incentivos fiscais desde 1967."
      }
    ],
    "pegadinhas": [
      "Trocar BR-319 (Porto Velho) com BR-174 (Boa Vista) é pegadinha clássica para quem mira o Amazonas."
    ]
  },
  {
    "id": "direitos-humanos",
    "titulo": "Direitos Humanos",
    "selo": "Só PRF",
    "fontes": [
      {
        "trilha": "prf",
        "materia": "Direitos Humanos"
      }
    ],
    "resumo": "Declaração Universal, Pacto de San José, status dos tratados e uso da força.",
    "topicos": [
      {
        "titulo": "Marcos e características",
        "texto": "• Declaração Universal dos Direitos Humanos: ONU, 1948.\n• Características: universalidade, inalienabilidade, indivisibilidade e interdependência.\n• Convenção Americana = Pacto de San José da Costa Rica (1969; Brasil ratificou em 1992)."
      },
      {
        "titulo": "Tratados e uso da força",
        "texto": "• Tratado de direitos humanos aprovado com quórum de emenda (3/5, dois turnos) equivale a emenda constitucional.\n• Uso da força por agentes de segurança: legalidade, necessidade, proporcionalidade e moderação."
      }
    ],
    "pegadinhas": [
      "Nem todo tratado de direitos humanos é emenda: só o aprovado pelo rito do art. 5º, §3º."
    ]
  },
  {
    "id": "amazonas",
    "titulo": "Geografia e História do Amazonas",
    "selo": "Só PC-AM",
    "fontes": [
      {
        "trilha": "pcam",
        "materia": "Geografia e História do Amazonas"
      }
    ],
    "resumo": "A matéria regional da FGV: rios, ciclo da borracha, Zona Franca, Cabanagem e formação do estado.",
    "topicos": [
      {
        "titulo": "Geografia",
        "texto": "• Encontro das águas: rio Negro (águas escuras) + Solimões (águas barrentas) formam o Amazonas.\n• Fronteiras internacionais: Peru, Colômbia e Venezuela. Clima equatorial úmido.\n• Barcelos é o maior município do estado em área. Pico da Neblina (2.995 m), ponto mais alto do Brasil, fica no norte do AM.\n• BR-319 liga Manaus a Porto Velho; BR-174, a Boa Vista."
      },
      {
        "titulo": "História",
        "texto": "• Província do Amazonas criada em 1850, desmembrada do Grão-Pará; capital Manaus.\n• Cabanagem (1835–1840): revolta de índios, negros e mestiços pobres contra as elites e o governo imperial.\n• Ciclo da borracha financiou o Teatro Amazonas (1896) e a belle époque manauara.\n• Zona Franca de Manaus (1967): incentivos fiscais para desenvolver e integrar a Amazônia Ocidental."
      }
    ],
    "pegadinhas": [
      "A Cabanagem ocorreu na Província do Grão-Pará, antes da criação da Província do Amazonas."
    ]
  },
  {
    "id": "administracao",
    "titulo": "Noções de Administração",
    "selo": "Só PC-AM",
    "fontes": [
      {
        "trilha": "pcam",
        "materia": "Noções de Administração"
      }
    ],
    "resumo": "Teorias clássicas, funções do administrador, motivação, liderança e planejamento — decoreba com lógica.",
    "topicos": [
      {
        "titulo": "Funções e teorias",
        "texto": "• PODC: Planejar, Organizar, Dirigir, Controlar.\n• Taylor: eficiência na tarefa, tempos e movimentos. Fayol: estrutura e funções administrativas. Weber: burocracia (hierarquia, regras, impessoalidade).\n• Eficiência = fazer certo (menos recursos). Eficácia = fazer a coisa certa (atingir o objetivo)."
      },
      {
        "titulo": "Motivação e liderança",
        "texto": "• Maslow: fisiológicas → segurança → sociais → estima → autorrealização.\n• Herzberg: fatores higiênicos (salário, condições) evitam insatisfação; motivacionais (reconhecimento, crescimento) motivam.\n• Liderança autocrática decide sozinha; democrática participa; liberal dá liberdade total."
      },
      {
        "titulo": "Estrutura e estratégia",
        "texto": "• SWOT: forças/fraquezas (interno), oportunidades/ameaças (externo).\n• Planejamento estratégico: longo prazo, toda a organização. Tático: departamental. Operacional: tarefas.\n• Descentralização distribui decisões; estrutura linear tem unidade de comando; matricial tem dupla subordinação.\n• PDCA: Planejar, Executar, Verificar, Agir (melhoria contínua). Caminho crítico determina a duração do projeto."
      }
    ],
    "pegadinhas": [
      "Salário, para Herzberg, é fator higiênico — não motiva, só evita insatisfação.",
      "Recrutamento atrai candidatos; seleção escolhe entre eles."
    ]
  },
  {
    "id": "contabilidade",
    "titulo": "Noções de Contabilidade",
    "selo": "Só PC-AM",
    "fontes": [
      {
        "trilha": "pcam",
        "materia": "Noções de Contabilidade"
      }
    ],
    "resumo": "Equação patrimonial, balanço, DRE, partidas dobradas e índices de liquidez resolvem a maior parte das questões.",
    "topicos": [
      {
        "titulo": "Patrimônio e balanço",
        "texto": "• Ativo = Passivo + Patrimônio Líquido. PL = Ativo − Passivo exigível.\n• Ativo circulante: caixa, bancos, estoques, contas a receber. Passivo circulante: fornecedores, obrigações de curto prazo.\n• Balanço patrimonial é a 'fotografia' numa data; a DRE mostra o resultado do período.\n• Capital social e reservas ficam no PL. Empréstimo acima de 12 meses é passivo não circulante."
      },
      {
        "titulo": "Escrituração e regimes",
        "texto": "• Partidas dobradas: para cada débito, um crédito de igual valor.\n• Contas do ativo e despesas: natureza devedora. Passivo, PL e receitas: credora.\n• Regime de competência: reconhece pelo fato gerador, não pelo pagamento. Regime de caixa: só com entrada/saída de dinheiro.\n• Princípio da entidade: patrimônio da empresa separado do patrimônio dos sócios."
      },
      {
        "titulo": "Resultado e índices",
        "texto": "• Lucro bruto = receita líquida − custo das mercadorias vendidas.\n• Depreciação: perda de valor do imobilizado pelo uso/obsolescência ao longo da vida útil.\n• Liquidez corrente = ativo circulante ÷ passivo circulante. Liquidez seca exclui os estoques.\n• Comprar mercadoria a prazo: ativo e passivo aumentam juntos. Integralizar capital: ativo e PL aumentam (não é receita)."
      }
    ],
    "pegadinhas": [
      "Integralização de capital não é receita — é aumento de PL.",
      "Na liquidez seca, retire os estoques do ativo circulante antes de dividir."
    ]
  }
];
