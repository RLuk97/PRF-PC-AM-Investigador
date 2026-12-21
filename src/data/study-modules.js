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
    "resumo": "Português é a matéria que mais pesa nas duas provas somadas, porque aparece muito e ajuda a entender todas as outras. Na PC-AM (FGV) cai interpretação do texto junto com gramática; na PRF (Cebraspe) cai reescrever frases sem mudar o sentido e sem errar a gramática. Comece por concordância, regência, crase e pontuação, que são os assuntos mais cobrados.",
    "topicos": [
      {
        "titulo": "Concordância verbal — os casos que caem",
        "texto": "Pense assim: concordância verbal é fazer o verbo combinar com o sujeito, quem faz a ação: sujeito no plural, verbo no plural; no singular, verbo no singular. As bancas cobram os casos em que isso engana.\n\n1. 'Haver' com sentido de existir é impessoal. Impessoal quer dizer: não tem sujeito, então o verbo fica sempre no singular, mesmo que a frase fale de muitas coisas. Certo: 'Havia muitos candidatos'. Errado: ✗ 'haviam muitos candidatos'. O plural está em 'candidatos', mas quem manda no verbo não é ele.\n\n2. 'Fazer' indicando tempo passado também é impessoal, pelo mesmo motivo: não há sujeito. Certo: 'Faz dois anos que estudo'. Errado: ✗ 'fazem dois anos'.\n\n3. Já 'existir' não é impessoal: ele tem sujeito e concorda com ele. Certo: 'Existem vagas' e 'Existe uma vaga'. Trocar 'haver' por 'existir' muda a regra, e é aí que a banca pega muita gente.\n\n4. Na partícula apassivadora, o 'se' transforma a frase em voz passiva, ou seja, o sujeito sofre a ação em vez de praticar. Esse sujeito é chamado de sujeito paciente, e o verbo concorda com ele: 'Vendem-se casas' (casas são vendidas) e 'Vende-se casa'.\n\n5. No índice de indeterminação do sujeito, o verbo pede a preposição 'de' (é transitivo indireto) e vem com 'se'. Nesse caso não há sujeito para concordar, então o verbo fica no singular: 'Precisa-se de investigadores'. Errado: ✗ 'precisam-se de investigadores'.\n\nNa prova: primeiro pergunte 'quem é o sujeito?'. Se não houver sujeito ('haver' existir, 'fazer' tempo, verbo com 'de' + 'se'), deixe o verbo no singular. Se houver, faça o verbo combinar com ele."
      },
      {
        "titulo": "Regência e crase",
        "texto": "Pense assim: regência é a preposição que cada verbo exige para se ligar ao seu complemento, como uma peça que só encaixa de um jeito. Errar a preposição muda o sentido ou deixa a frase errada. Crase, por sua vez, não é um acento solto: é a soma de duas letras 'a'.\n\n1. 'Assistir a' significa presenciar, ver acontecer: 'assistiu à audiência'. Já 'assistir alguém', sem preposição, significa ajudar: 'o médico assistiu o paciente'. O sentido muda conforme a preposição aparece ou não.\n\n2. Alguns verbos sempre pedem 'a': 'obedecer a' ('obedeceu ao delegado'), 'aspirar a' no sentido de desejar ('aspira ao cargo') e 'visar a' no sentido de objetivar ('visa à aprovação').\n\n3. 'Preferir' compara assim: prefere-se uma coisa a outra, sem 'do que' e sem 'mais'. Certo: 'Prefiro português a matemática'. Errado: ✗ 'prefiro mais português do que matemática', porque 'preferir' já traz a ideia de 'mais' dentro dele.\n\n4. Crase é preposição 'a' + artigo 'a', e o sinal é o acento grave: 'à'. Só pode existir antes de palavra feminina determinada, isto é, uma palavra feminina específica, que aceita o artigo 'a'. Nunca há crase antes de verbo ('começou a estudar'), antes de palavra masculina ('foi a pé') nem antes de pronome pessoal ('entregou a ela'), porque nesses casos não existe o artigo 'a' para somar.\n\nNa prova: use o teste da troca por palavra masculina. 'Foi à delegacia' vira 'foi ao distrito': se apareceu 'ao', há crase. Se virar só 'a', não há. E confira a preposição de cada verbo antes de aceitar a frase."
      },
      {
        "titulo": "Pontuação e sintaxe",
        "texto": "Pense assim: a vírgula serve para separar partes da frase e deixar o sentido claro, não para marcar pausa na respiração. Quem coloca vírgula onde 'soa bem' costuma errar; quem entende a função de cada parte acerta.\n\n1. Nunca separe com vírgula o sujeito do verbo, nem o verbo do seu objeto (o objeto é aquilo que completa o verbo, como 'o relatório' em 'entregou o relatório'). Errado: ✗ 'O investigador, entregou o relatório' e ✗ 'O investigador entregou, o relatório'. Sujeito, verbo e objeto formam um bloco que não se parte.\n\n2. Oração adjetiva é um trecho que caracteriza um nome, geralmente começando com 'que'. Se ela só acrescenta uma informação extra, é explicativa e vem entre vírgulas: 'Os candidatos, que estudaram, foram aprovados' (todos estudaram). Se ela serve para identificar de quais estamos falando, é restritiva e vai sem vírgulas: 'Os candidatos que estudaram foram aprovados' (só alguns). A vírgula muda o sentido.\n\n3. Aposto explicativo é uma explicação encaixada logo depois de um nome, isolada por vírgulas: 'Manaus, capital do Amazonas, fica às margens do rio Negro'. Se tirar o aposto, a frase continua fazendo sentido.\n\n4. Agente da passiva é quem pratica a ação quando a frase está na voz passiva (quando o sujeito sofre a ação). Em 'O documento foi entregue pelo escrivão', quem entregou foi o escrivão, então ele é o agente da passiva, geralmente introduzido por 'por'.\n\nNa prova: diante de uma vírgula, pergunte o que ela está separando. Se separa sujeito de verbo ou verbo de objeto, está errada. Se isola explicação, está certa, e a falta dela pode mudar o sentido."
      },
      {
        "titulo": "Conectivos e sentido",
        "texto": "Pense assim: conectivos são as palavras que ligam ideias e mostram a relação entre elas, como placas que indicam se o caminho continua, vira ou volta. Trocar o conectivo troca o sentido, mesmo que o resto da frase fique igual.\n\n1. Concessão é admitir um fato contrário sem desistir da ideia principal: 'embora', 'apesar de', 'ainda que'. Exemplo: 'Embora estivesse cansado, continuou estudando'. O cansaço é real, mas não impediu o estudo.\n\n2. Oposição é contraste direto entre duas ideias: 'mas', 'porém', 'contudo', 'todavia'. Exemplo: 'Estudou muito, mas não foi aprovado'. Concessão e oposição são parecidas, mas a concessão reconhece um obstáculo; a oposição só contrapõe.\n\n3. Causa explica o motivo: 'porque', 'visto que', 'uma vez que'. Consequência mostra o resultado: 'portanto', 'logo', 'por isso'. Exemplo: 'Choveu muito, portanto a estrada foi interditada'. Inverter causa e consequência é erro clássico de reescrita.\n\n4. 'Conforme' significa 'de acordo com': 'conforme o edital'. 'Conquanto' significa 'embora', é concessão, e não tem nada a ver com 'portanto', apesar de o som ser parecido. Confundir os dois inverte a lógica da frase.\n\n5. Negar 'todos' não é dizer 'nenhum': é dizer 'pelo menos um não'. Se a frase diz 'todos passaram', para ela ser falsa basta um não passar. Isso vale também para as reescritas do Cebraspe, que trocam palavras de sentido parecido, mas não igual.\n\nNa prova: sublinhe o conectivo e nomeie a relação (causa, oposição, concessão ou consequência). Na reescrita, só aceite a alternativa se a relação continuar a mesma."
      },
      {
        "titulo": "Colocação pronominal e verbos",
        "texto": "Pense assim: colocação pronominal é decidir se o pronomezinho ('me', 'te', 'se', 'o', 'a') vem antes ou depois do verbo. Algumas palavras funcionam como ímã e puxam o pronome para antes do verbo.\n\n1. Palavra negativa, advérbio e conjunção subordinativa atraem o pronome. Advérbio é a palavra que modifica o verbo, como 'sempre' ou 'já'. Conjunção subordinativa é a que liga uma oração dependente, como 'quando', 'se' e 'porque'. Exemplos: 'Não me disseram nada' (o 'não' atrai), 'Sempre me chamam' (o advérbio atrai) e 'Quando me chamaram, eu saí' (o 'quando' atrai). Errado na norma culta: ✗ 'Não disseram-me nada'.\n\n2. Na norma culta, que é o português formal cobrado na prova, não se começa frase com pronome oblíquo átono, ou seja, esses pronomes fracos como 'me', 'te' e 'se'. Errado: ✗ 'Me disseram que passei'. Certo: 'Disseram-me que passei' ou 'Disseram que passei'.\n\n3. Futuro do subjuntivo é a forma usada depois de 'se' e 'quando' para falar de algo que ainda pode acontecer: 'se ele vier', 'quando eu puder', 'se houver vaga'. Errado: ✗ 'se ele vir' e ✗ 'quando eu poder', porque essas formas não existem nesse tempo verbal.\n\n4. Mais-que-perfeito indica uma ação passada que aconteceu antes de outra também passada: 'Ele tinha saído quando cheguei'. Primeiro ele saiu, depois eu cheguei. O 'tinha' + particípio marca essa ordem.\n\nNa prova: procure a palavra-ímã antes do verbo (negação, advérbio, 'quando', 'se'). Se ela existir, o pronome vem antes. E desconfie de frase começando com 'me' ou 'se': na norma culta, está errada."
      }
    ],
    "pegadinhas": [
      "O Cebraspe troca palavras parecidas para mudar o sentido: 'mas' indica oposição ('estudou, mas não passou'), enquanto 'mais' indica quantidade ('estudou mais'). Do mesmo jeito, 'a fim de' significa finalidade ('estudou a fim de passar') e 'afim' significa semelhante ('matérias afins'). Leia a palavra inteira antes de julgar o item.",
      "Na FGV, a alternativa certa costuma dizer a mesma coisa que o texto, com outras palavras. Desconfie de alternativas que exageram com 'sempre', 'nunca' ou 'todos' quando o texto foi mais cauteloso: esse exagero, chamado de extrapolação, torna a alternativa errada mesmo parecendo verdadeira.",
      "'É proibido entrada' está certo porque, sem artigo, 'entrada' é genérica e o adjetivo fica no masculino. 'É proibida a entrada' também está certo porque, com o artigo 'a', o adjetivo concorda com 'entrada'. O erro é misturar os dois: ✗ 'é proibido a entrada' e ✗ 'é proibida entrada'."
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
    "resumo": "Raciocínio lógico-matemático tem poucas questões, mas é uma das matérias mais treináveis: quem aprende os modelos de questão acerta quase sempre. O que mais cai é lógica das proposições (frases de verdadeiro ou falso), porcentagem, regra de três e sequências. Comece pela lógica proposicional, que segue regras fixas, e depois treine as contas de porcentagem.",
    "topicos": [
      {
        "titulo": "Lógica proposicional",
        "texto": "Pense assim: proposição é uma frase que só pode ser verdadeira (V) ou falsa (F), como 'Manaus é capital do Amazonas'. A lógica proposicional estuda como combinar essas frases com 'e', 'ou', 'se... então' e 'não', sem depender do assunto da frase.\n\n1. A condicional 'se p, então q' (escrita p → q) é uma promessa: 'se chover, a estrada fecha'. Ela só é falsa em um único caso: quando a primeira parte acontece e a segunda não, ou seja, V → F (choveu e a estrada não fechou). Nos outros três casos, ela é verdadeira, inclusive quando não chove: promessa não testada não foi quebrada.\n\n2. Duas frases equivalentes dizem a mesma coisa que a condicional. A contrapositiva inverte e nega as duas partes: 'se não q, então não p' ('se a estrada não fechou, então não choveu'). A outra troca o 'se... então' por 'ou': 'não p ou q' ('não choveu ou a estrada fechou').\n\n3. Negar é dizer o contrário exato. A negação de 'todos' é 'pelo menos um não' (basta um fora da regra). A negação de 'nenhum' é 'pelo menos um' (basta um existir). E a negação de 'p e q' é 'não p ou não q': para a frase com 'e' ser falsa, basta uma das partes falhar. Essa última regra se chama De Morgan.\n\n4. 'Se e somente se' é a bicondicional, uma via de mão dupla: ela é verdadeira quando p e q têm o mesmo valor (ambas V ou ambas F) e falsa quando têm valores diferentes.\n\nNa prova: monte a tabelinha de V e F quando tiver dúvida. Lembre que a condicional só quebra no V → F, e que negar 'todos' nunca é dizer 'nenhum'."
      },
      {
        "titulo": "Porcentagem e juros",
        "texto": "Pense assim: porcentagem é uma fração de 100. Dizer 20% é dizer 20 de cada 100, ou seja, multiplicar por 0,20. Quase toda questão de porcentagem se resolve transformando a porcentagem em multiplicação.\n\n1. Aumento seguido de desconto do mesmo valor não volta ao preço original, porque as bases são diferentes. Exemplo: um produto de 200 reais aumenta 10% e vai a 220. Depois, o desconto de 10% é calculado sobre 220, não sobre 200: 10% de 220 é 22, então o preço cai para 198, e não para 200. O segundo cálculo sempre usa o valor novo como base.\n\n2. Desconto de 20% significa pagar 80% do preço, ou seja, multiplicar por 0,8. Aumento de 20% significa pagar 120%, ou seja, multiplicar por 1,2. Esse atalho evita fazer a conta em duas etapas e funciona para qualquer porcentagem.\n\n3. Juros são o aluguel do dinheiro. Nos juros simples, o rendimento é sempre calculado sobre o valor inicial, o capital (C): J = C·i·t, em que i é a taxa e t é o tempo. Nos juros compostos, o rendimento de cada período entra no bolo e também rende no período seguinte, por isso o montante final é M = C·(1+i)^t. É o famoso 'juros sobre juros'.\n\n4. Atenção às unidades: se a taxa é ao mês, o tempo precisa estar em meses. Misturar taxa mensal com tempo em anos é o erro mais comum.\n\nNa prova: transforme aumento e desconto em multiplicação (1,2 ou 0,8) e confira se taxa e tempo estão na mesma unidade antes de calcular."
      },
      {
        "titulo": "Regra de três e proporções",
        "texto": "Pense assim: regra de três serve para descobrir um valor desconhecido quando duas grandezas se relacionam de forma proporcional, isto é, quando uma muda, a outra muda junto num ritmo fixo. O primeiro passo é descobrir se elas andam na mesma direção ou em direções opostas.\n\n1. Proporção direta: as grandezas andam juntas. Mais agentes trabalhando, mais serviço feito no mesmo tempo. Nesse caso, multiplica-se cruzado: monta-se a igualdade das frações e cruza os valores para achar o desconhecido.\n\n2. Proporção inversa: uma sobe e a outra desce. Mais agentes, menos tempo para terminar o mesmo serviço. Aqui o produto é constante: 4 agentes × 6 horas = 24, e 3 agentes × 8 horas = 24. Ou seja, multiplica-se em linha, mantendo o total de 'horas de trabalho' igual. Se multiplicar cruzado numa questão inversa, a resposta sai invertida.\n\n3. Velocidade média é distância dividida pelo tempo: se você percorreu 180 km em 3 horas, a média foi 60 km/h. Não é a média das velocidades de cada trecho, é sempre o total dividido pelo total.\n\n4. Para converter km/h para m/s, divida por 3,6. Exemplo: 72 km/h ÷ 3,6 = 20 m/s. Para o caminho contrário, de m/s para km/h, multiplique por 3,6.\n\nNa prova: antes de montar a conta, pergunte 'se um aumenta, o outro aumenta ou diminui?'. Mesma direção é direta (cruza); direção oposta é inversa (produto constante). E confira as unidades."
      },
      {
        "titulo": "Sequências, combinatória e probabilidade",
        "texto": "Pense assim: sequência é uma lista de números que segue um padrão escondido, e a sua tarefa é descobrir a regra. Combinatória conta de quantas maneiras algo pode ser organizado, e probabilidade mede a chance de um resultado acontecer.\n\n1. Para achar o padrão de uma sequência, observe as diferenças entre um termo e o seguinte. Em 2, 6, 12, 20, 30, as diferenças são 4, 6, 8, 10: elas crescem de 2 em 2. Então a próxima diferença é 12, e o próximo termo é 30 + 12 = 42. Quando a diferença não é fixa, olhe como ela mesma muda.\n\n2. Permutação é embaralhar a ordem de todos os elementos. Com n elementos diferentes, o número de ordens possíveis é n! (lê-se 'n fatorial'), que significa multiplicar todos os números de n até 1. Exemplo: 5 pessoas em 5 cadeiras podem se sentar de 5! = 5×4×3×2×1 = 120 maneiras. Faz sentido: a primeira cadeira tem 5 opções, a segunda tem 4, e assim por diante.\n\n3. Probabilidade é casos favoráveis divididos pelos casos possíveis. Se há 3 bolas vermelhas num total de 10 bolas, a chance de tirar uma vermelha é 3/10, ou 30%. O numerador é o que você quer; o denominador é tudo o que pode sair.\n\nNa prova: em sequência, calcule as diferenças antes de chutar a regra. Em probabilidade, conte primeiro o total de casos possíveis, depois os favoráveis, e só então divida."
      }
    ],
    "pegadinhas": [
      "Em questões de conjuntos, 'alguns' significa apenas 'pelo menos um'. Se 'alguns agentes são investigadores' e 'alguns investigadores são motoristas', não dá para garantir que exista agente que também seja motorista: os 'alguns' de cada frase podem ser pessoas diferentes. A banca conta com você imaginando uma interseção que a frase não garantiu.",
      "O Cebraspe mistura unidades de propósito: dá a velocidade em km/h e o tempo em minutos, por exemplo. Se você fizer a conta sem converter, o resultado sai errado mesmo com o raciocínio certo. Antes de calcular, deixe tudo na mesma unidade: km/h vira m/s dividindo por 3,6, e minutos viram horas dividindo por 60."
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
    "resumo": "Informática cobra o uso do computador no dia a dia: Windows, planilhas, internet e, principalmente, segurança da informação. Malware, phishing e backup são os temas favoritos das duas bancas, porque têm a ver com o trabalho policial. Comece por segurança, que rende mais questões, e depois decore os atalhos e as fórmulas mais comuns.",
    "topicos": [
      {
        "titulo": "Segurança da informação",
        "texto": "Pense assim: segurança da informação é proteger os dados de quem quer roubar, espionar ou destruir. Malware é o nome geral de programa malicioso, e cada tipo age de um jeito. A banca cobra saber diferenciá-los.\n\n1. Ransomware é o sequestrador: ele criptografa os arquivos (embaralha o conteúdo com uma senha que só o criminoso tem) e exige resgate para devolver o acesso. Phishing é a fraude da isca: uma mensagem falsa que imita um banco ou órgão confiável para fazer você entregar senha e dados. Um ataca o arquivo; o outro engana a pessoa.\n\n2. Spyware é o espião: fica escondido coletando o que você digita e faz. Worm é o verme que se propaga sozinho pela rede, de computador em computador, sem precisar que ninguém clique. Vírus, ao contrário, precisa de um hospedeiro, ou seja, gruda num arquivo ou programa e só age quando ele é executado.\n\n3. Firewall e antivírus não são a mesma coisa. O firewall é o porteiro da rede: filtra o tráfego que entra e sai, barrando conexões suspeitas. O antivírus é o inspetor interno: procura, detecta e remove malware já dentro do computador. Um controla a porta; o outro limpa a casa.\n\n4. Duas boas práticas caem sempre: a autenticação em dois fatores (2FA), que pede uma segunda confirmação além da senha, como um código no celular; e o backup fora do local dos dados, porque cópia guardada no mesmo computador some junto se ele for roubado ou infectado.\n\nNa prova: associe cada nome à ação (ransomware sequestra, phishing engana, spyware espiona, worm se espalha sozinho, vírus precisa de hospedeiro) e nunca troque firewall por antivírus."
      },
      {
        "titulo": "Windows e atalhos",
        "texto": "Pense assim: atalho de teclado é uma combinação de teclas que faz em um segundo o que o mouse faria em vários cliques. A prova cobra os atalhos mais usados e a diferença entre memória de trabalho e armazenamento.\n\n1. Atalhos do Windows: Windows+L bloqueia o computador (L de lock, travar) e mostra a tela de login; Windows+E abre o Explorador de Arquivos (E de explorer). No uso geral: Ctrl+A seleciona tudo, Ctrl+C copia, Ctrl+X recorta (tira do lugar para colar em outro), Ctrl+V cola e Ctrl+Z desfaz a última ação. Copiar mantém o original; recortar move.\n\n2. RAM é a memória de trabalho, onde ficam os programas abertos. Ela é volátil, ou seja, apaga tudo ao desligar o computador, como uma mesa que é limpa no fim do dia. HD e SSD são armazenamento permanente, como um armário: guardam arquivos mesmo com o computador desligado. Confundir RAM com HD/SSD é o erro que a banca procura.\n\n3. A extensão, aquela parte depois do ponto no nome do arquivo, indica o tipo dele. Arquivo .exe é executável, um programa que roda ao ser aberto, por isso exige cautela: pode ser um malware disfarçado. Arquivo .pdf é documento portátil, feito para ser lido com a mesma aparência em qualquer aparelho.\n\nNa prova: decore os atalhos pela letra (L bloqueia, E explorador, Z desfaz) e lembre que só a RAM apaga ao desligar; HD e SSD guardam."
      },
      {
        "titulo": "Planilhas e internet",
        "texto": "Pense assim: planilha é uma tabela de células, cada uma com um endereço como A1 (coluna A, linha 1). As fórmulas começam com o sinal de igual e fazem a conta automaticamente. Na parte de internet, a prova cobra os conceitos básicos de navegação, e-mail e nuvem.\n\n1. A função =SOMA(A1:A5) soma todas as células de A1 até A5. A função =MÉDIA calcula a média dos valores indicados. O detalhe que cai na prova é o separador: dois-pontos (:) indicam intervalo, tudo entre o primeiro e o último; ponto e vírgula (;) separa células avulsas, só as listadas. =SOMA(A1:A5) soma cinco células; =SOMA(A1;A5) soma só duas.\n\n2. HTTPS é o HTTP com criptografia (a tecnologia se chama TLS): os dados viajam embaralhados, e quem interceptar não consegue ler. É o cadeado do navegador, essencial em sites de banco. IP é o endereço que identifica cada dispositivo na rede, como o número da casa na rua.\n\n3. No e-mail, Cco significa cópia oculta: quem recebe em Cco não aparece para os outros destinatários. Nuvem é usar serviços e armazenamento pela internet, sob demanda, ou seja, você acessa arquivos e programas guardados em servidores de terceiros, sem precisar tê-los no seu computador.\n\n4. Navegação anônima não grava o histórico nem os cookies no seu aparelho, mas não torna você invisível: o provedor de internet, a rede da empresa e os sites visitados continuam podendo registrar o acesso.\n\nNa prova: confira o separador da fórmula (dois-pontos é intervalo, ponto e vírgula é lista) e desconfie de alternativa que prometa anonimato total na navegação anônima."
      }
    ],
    "pegadinhas": [
      "O certificado digital ICP-Brasil é a identidade eletrônica oficial no Brasil, emitida dentro de uma cadeia de confiança reconhecida pelo governo. É ele que dá validade jurídica à assinatura eletrônica, ou seja, faz a assinatura feita no computador valer como a assinatura à mão. Sem esse certificado, a assinatura pode até existir, mas não tem essa garantia legal.",
      "SSD não é memória volátil: ele guarda os arquivos mesmo com o computador desligado, igual ao HD, só que mais rápido. Quem perde os dados ao desligar é a RAM, a memória de trabalho. A banca troca os dois para testar se você sabe a diferença entre armazenar e processar."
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
    "resumo": "Direito Constitucional é a matéria das regras mais importantes do país: a Constituição de 1988 diz o que o Estado pode fazer e quais direitos ninguém pode tirar de você. O que mais cai são os direitos fundamentais do art. 5º, as regras da administração no art. 37 e a segurança pública no art. 144. Comece pelo art. 5º, que é o coração das duas provas.",
    "topicos": [
      {
        "titulo": "Fundamentos e objetivos (arts. 1º a 4º)",
        "texto": "Pense assim: os arts. 1º a 4º são a apresentação do Brasil — dizem sobre o que o país se apoia (fundamentos) e onde ele quer chegar (objetivos).\n\nOs fundamentos, no art. 1º, são cinco: soberania (o Brasil manda em si mesmo, sem outro país dando ordens), cidadania (as pessoas participam da vida do país, por exemplo votando), dignidade da pessoa humana (toda pessoa tem valor e deve ser respeitada), valores sociais do trabalho e da livre iniciativa (trabalhar e empreender são valorizados) e pluralismo político (podem existir várias ideias e partidos, não um só).\n\nOs objetivos, no art. 3º, são as metas: construir uma sociedade livre, justa e solidária; garantir o desenvolvimento nacional; erradicar a pobreza e reduzir as desigualdades; e promover o bem de todos, sem discriminação de origem, raça, sexo, cor, idade ou qualquer outra.\n\nO erro clássico é trocar as listas: ✗ \"erradicar a pobreza é um fundamento\". Não é — é um objetivo, uma meta a alcançar. Fundamento é a base que já sustenta o país; objetivo é o destino.\n\nNa prova: a banca mistura itens das duas listas numa mesma alternativa. Decore os cinco fundamentos e, ao ver \"erradicar a pobreza\" ou \"construir sociedade livre, justa e solidária\", marque como objetivo."
      },
      {
        "titulo": "Direitos fundamentais (art. 5º)",
        "texto": "Pense assim: o art. 5º é a lista de direitos que protegem você contra abusos do Estado — é o artigo mais cobrado das duas provas.\n\nSua casa é asilo inviolável, ou seja, ninguém entra sem seu consentimento. As exceções são só quatro: flagrante delito (crime acontecendo), desastre, socorro a alguém, ou ordem judicial — e esta última só durante o dia. ✗ Entrar à noite com mandado, sem flagrante, é ilegal.\n\nTrês remédios (ações para defender direitos) caem sempre: habeas corpus protege a liberdade de ir e vir; mandado de segurança protege direito líquido e certo (claro, provado por documentos, sem precisar de investigação); habeas data serve para ver ou corrigir informações pessoais sobre você em bancos de dados públicos.\n\nNa parte penal: ninguém é considerado culpado até o trânsito em julgado (quando não cabe mais recurso) — é a presunção de inocência. A lei penal não retroage, isto é, não volta no tempo para prejudicar; só retroage se for para beneficiar o réu. A prisão deve ser comunicada imediatamente ao juiz e à família, e o preso tem direito ao silêncio e a um advogado. Prova obtida de forma ilícita (por exemplo, escuta sem autorização) é inadmissível: não pode ser usada. E você pode expressar seu pensamento livremente, mas é vedado o anonimato — tem que assumir o que disse.\n\nNa prova: a banca troca os remédios entre si e muda um detalhe (\"ordem judicial à noite\", \"lei penal retroage sempre\"). Leia cada item procurando a palavra trocada."
      },
      {
        "titulo": "Administração e servidores (art. 37)",
        "texto": "Pense assim: o art. 37 traz as regras de conduta de quem trabalha para o Estado — como a administração deve agir e como se entra e se permanece no serviço público.\n\nOs princípios expressos formam a sigla LIMPE: Legalidade (o servidor só faz o que a lei permite), Impessoalidade (tratar todos igual, sem favorecer amigos), Moralidade (agir com honestidade), Publicidade (atos públicos, transparentes) e Eficiência (fazer bem feito, sem desperdício).\n\nA entrada é por concurso público. O concurso tem validade de até 2 anos, prorrogável uma vez por igual período — ou seja, no máximo 2 + 2 anos. ✗ Não pode prorrogar duas vezes.\n\nEm regra, ninguém acumula dois cargos públicos. Só há três exceções, sempre com horários compatíveis: dois cargos de professor; um de professor com outro técnico ou científico; e dois cargos na área da saúde.\n\nDepois de aprovado e nomeado, o servidor conquista estabilidade após 3 anos de efetivo exercício, com avaliação especial de desempenho. Estabilidade não é \"nunca ser demitido\": é só perder o cargo nas hipóteses previstas, como processo administrativo com ampla defesa.\n\nNa prova: os números 2 anos (validade do concurso) e 3 anos (estabilidade) são os mais trocados pela banca. E decore as três exceções de acumulação — qualquer outra combinação está errada."
      },
      {
        "titulo": "Segurança pública (art. 144)",
        "texto": "Pense assim: o art. 144 organiza quem cuida da segurança no Brasil e qual é a tarefa de cada polícia — tema direto para quem quer PRF ou PC-AM.\n\nOs órgãos são: Polícia Federal (PF), Polícia Rodoviária Federal (PRF), polícia ferroviária federal, polícias civis, polícias militares e corpos de bombeiros militares, e polícias penais (que cuidam dos presídios).\n\nCada um tem sua função. A PRF faz o patrulhamento ostensivo das rodovias federais — ostensivo quer dizer visível, de uniforme e viatura, para prevenir e fiscalizar. A polícia civil é a polícia judiciária: investiga e apura infrações penais (exceto as militares), e é dirigida por delegado de polícia de carreira. A polícia militar faz o policiamento ostensivo e a preservação da ordem pública nas ruas.\n\nNão confunda: quem investiga crimes em regra é a polícia civil; quem patrulha visivelmente é a PM (nas cidades) e a PRF (nas rodovias federais). ✗ Dizer que a PM é a polícia judiciária estadual está errado.\n\nPor fim, a frase que abre o artigo: segurança pública é dever do Estado, direito e responsabilidade de todos. Ou seja, o Estado tem a obrigação de prestar, você tem o direito de receber e também a responsabilidade de colaborar.\n\nNa prova: a banca troca as funções entre PRF, polícia civil e PM. Associe: rodovia federal = PRF; investigação = polícia civil; ordem pública ostensiva = PM."
      }
    ],
    "pegadinhas": [
      "A banca sugere que policial pode fazer greve como qualquer servidor. Errado: pelo entendimento do STF, policiais não podem fazer greve, porque a segurança pública é atividade essencial que não pode parar. É tema recorrente na prova da PRF.",
      "Nem todo tratado internacional de direitos humanos vira regra constitucional. Só equivale a emenda constitucional o tratado aprovado com quórum de emenda: 3/5 dos votos, em dois turnos, em cada Casa do Congresso. Tratado aprovado pelo rito comum não tem essa força.",
      "Votar é obrigatório para a maioria, mas facultativo (a pessoa escolhe se vota) para três grupos: analfabetos, maiores de 70 anos e jovens de 16 a 18 anos. A banca costuma incluir idosos de 60 anos ou jovens de 15 na lista — errado."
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
    "resumo": "Direito Administrativo explica como a máquina pública funciona no dia a dia: os atos do governo, os poderes dos agentes, as compras do Estado e as regras dos servidores. O que mais cai são os atos administrativos, os poderes (principalmente o de polícia) e a Lei 8.112/1990 na PRF. Comece pelos atos administrativos, porque quase todo o resto se apoia neles.",
    "topicos": [
      {
        "titulo": "Atos administrativos",
        "texto": "Pense assim: ato administrativo é qualquer decisão oficial da administração, como uma multa de trânsito ou uma licença. Ele nasce com força especial, e pode ser desfeito de dois jeitos bem diferentes.\n\nOs atributos são três. Presunção de legitimidade: presume-se que o ato está correto até prova em contrário — quem discorda é que precisa provar o erro. Imperatividade: o ato obriga você mesmo sem sua concordância, como a multa. Autoexecutoriedade: a administração executa o ato sozinha, sem pedir autorização ao juiz, como rebocar um carro irregular.\n\nPara desfazer: anulação é para ato ilegal (nasceu errado); seus efeitos são retroativos, ex tunc — apaga tudo desde o início, como se nunca tivesse existido. Revogação é para ato legal, mas que deixou de ser conveniente ou oportuno; seus efeitos são ex nunc, só daí em diante, respeitados os direitos já adquiridos. Exemplo: licença concedida legalmente e depois revogada por mudança de interesse público não apaga o período em que valeu.\n\nAto vinculado é aquele em que a lei define tudo e o agente só cumpre, sem escolha (conceder aposentadoria a quem preencheu os requisitos). Ato discricionário dá margem de escolha dentro da lei — essa margem é o mérito administrativo, como escolher onde instalar um posto de fiscalização.\n\nE a administração pode corrigir os próprios atos sem precisar do Judiciário: isso é a autotutela, reconhecida nas Súmulas 346 e 473 do STF.\n\nNa prova: a troca favorita da banca é anulação × revogação e ex tunc × ex nunc. Ilegal = anula e retroage; inconveniente = revoga e vale para frente."
      },
      {
        "titulo": "Poderes administrativos",
        "texto": "Pense assim: poderes administrativos são as ferramentas que a lei dá ao Estado para trabalhar — cada uma serve para uma coisa, e usar a ferramenta errada ou fora do limite é abuso.\n\nO poder de polícia restringe direitos individuais em benefício do interesse público: fiscalizar, exigir licenças e aplicar multas de trânsito são exemplos. Atenção: apesar do nome, não é só coisa de policial — um fiscal da vigilância sanitária também exerce poder de polícia.\n\nO poder hierárquico organiza a casa por dentro: o chefe dá ordens, fiscaliza os subordinados, delega tarefas (passa parte da competência a outro) e avoca (puxa de volta uma tarefa do subordinado).\n\nO poder disciplinar pune quem tem vínculo com a administração — servidores e particulares ligados a ela, como uma empresa contratada. Mas nunca de qualquer jeito: sempre com processo e ampla defesa, ou seja, a pessoa pode se defender antes da punição.\n\nQuando o agente passa do limite, há abuso de poder, em duas formas: excesso de poder, quando age fora da sua competência (faz o que não é da alçada dele), e desvio de finalidade, quando usa o poder para fim diferente do previsto em lei, como multar alguém por vingança pessoal.\n\nNa prova: a banca troca excesso de poder com desvio de finalidade. Pergunte: o problema foi \"quem fez\" (competência = excesso) ou \"para quê fez\" (finalidade = desvio)?"
      },
      {
        "titulo": "Organização e licitações",
        "texto": "Pense assim: organizar a administração é como arrumar uma empresa grande — dá para dividir o trabalho dentro da mesma casa ou entregar tarefas para outra pessoa cuidar.\n\nDesconcentração distribui competências entre órgãos da mesma pessoa jurídica: por exemplo, um ministério cria departamentos internos. Continua sendo a mesma pessoa (a União), só com mais órgãos. Descentralização transfere a tarefa a outra pessoa, como uma autarquia ou uma concessionária de rodovia. ✗ Trocar esses dois nomes é o erro mais comum do tema.\n\nA administração indireta é formada por entidades criadas pelo Estado para tarefas específicas: autarquias, fundações públicas, empresas públicas e sociedades de economia mista. A administração direta, ao contrário, são os próprios órgãos do ente, como ministérios e a PRF.\n\nPara comprar e contratar, a regra é licitar (competição entre interessados), conforme a Lei 14.133/2021. O pregão é a modalidade para bens e serviços comuns — aqueles padronizados, como papel e combustível — e vence o menor preço. Há duas saídas sem licitação: inexigibilidade, quando a competição é inviável (só existe um fornecedor possível, como um artista consagrado), e dispensa, nas hipóteses que a lei lista (como emergência ou valor muito baixo).\n\nNa prova: decore a diferença prática — inexigibilidade = não dá para competir; dispensa = daria, mas a lei permite não licitar naqueles casos."
      },
      {
        "titulo": "Servidores e responsabilidade do Estado",
        "texto": "Pense assim: este tópico junta as regras de quem trabalha para o Estado federal e a pergunta \"se o Estado causar um dano, quem paga?\".\n\nNa Lei 8.112/1990, que rege os servidores federais (como os da PRF), os prazos clássicos são: posse em 30 dias (assinar e assumir formalmente o cargo) e exercício em 15 dias (começar a trabalhar de fato, contados da posse). O estágio probatório — período de avaliação no início — dura 36 meses. Para faltas leves, a punição é advertência por escrito.\n\nNem todo cargo exige concurso: o cargo em comissão é de livre nomeação e exoneração, usado para direção, chefia e assessoramento — a autoridade escolhe e pode dispensar quando quiser. ✗ Isso não vale para cargo efetivo, que exige concurso.\n\nSe um agente público causar dano a alguém no exercício da função, a responsabilidade civil do Estado é objetiva, pela teoria do risco administrativo: a vítima não precisa provar culpa do agente, só o dano e a ligação com a atuação estatal. Depois, o Estado tem direito de regresso: pode cobrar do agente que agiu com culpa ou dolo (intenção).\n\nJá a improbidade administrativa (Lei 8.429/1992) pune o agente desonesto — e, após a Lei 14.230/2021, ela exige dolo. Ou seja, erro por simples descuido (culpa) não configura mais improbidade; é preciso intenção.\n\nNa prova: os números 30, 15 e 36 são trocados o tempo todo. E lembre: Estado paga sem discussão de culpa, mas só cobra de volta do agente culpado ou doloso."
      }
    ],
    "pegadinhas": [
      "A banca tenta classificar a PRF como autarquia, como se fosse entidade separada. Errado: a PRF é órgão da administração direta federal, parte da própria União, sem personalidade jurídica própria. Autarquia é entidade da administração indireta, como o INSS.",
      "Bens públicos se dividem pelo uso. De uso comum: abertos a todos, como ruas e praças. De uso especial: usados pelo próprio serviço público, como a delegacia e a viatura. Dominicais: sem destinação pública no momento, como um terreno vazio do Estado. A banca troca viatura (uso especial) com rua (uso comum)."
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
    "resumo": "Direito Penal é a matéria que define o que é crime e qual é a punição de quem o comete. O que mais cai é a parte geral (dolo, culpa, tentativa e causas que afastam o crime) e os crimes contra a administração pública, como peculato e corrupção. Comece entendendo a diferença entre dolo e culpa, porque quase tudo o resto se apoia nela.",
    "topicos": [
      {
        "titulo": "Crime: dolo, culpa e tentativa",
        "texto": "Pense assim: antes de punir alguém, a lei pergunta \"o que passava na cabeça dessa pessoa?\". A resposta separa dolo de culpa.\n\n• Dolo é quando a pessoa quer o resultado ou assume o risco de ele acontecer. Exemplo: atirar em alguém querendo matar é dolo direto. Já dirigir em altíssima velocidade, sabendo que pode matar um pedestre e mesmo assim continuando, é dolo eventual: não era o objetivo, mas o risco foi aceito.\n• Culpa é quando a pessoa não quer o resultado, mas age com descuido. São três formas: imprudência (agir sem cuidado, como ultrapassar em curva), negligência (deixar de fazer o que devia, como esquecer de travar o freio de mão) e imperícia (não saber fazer, como operar uma máquina sem preparo).\n• Tentativa é quando a pessoa começa o crime, mas ele não se completa por algo fora da vontade dela (ex.: atira e erra). A pena é a do crime consumado (completo), reduzida de 1/3 a 2/3, porque o dano final não aconteceu.\n• Erro de tipo é confundir um fato essencial (ex.: pegar a mala idêntica de outra pessoa achando que é a sua). Esse erro exclui o dolo; a pessoa só responde por culpa se a lei previr crime culposo para aquele caso.\n• Menores de 18 anos são inimputáveis, ou seja, não podem ser punidos como adultos pelo Código Penal; respondem pelas regras do ECA (Estatuto da Criança e do Adolescente).\n\nNa prova: leia o caso e pergunte \"ele quis, assumiu o risco ou só foi descuidado?\". ✗ Marcar culpa quando a pessoa assumiu o risco é o erro clássico — isso é dolo eventual."
      },
      {
        "titulo": "Excludentes de ilicitude (art. 23 do CP)",
        "texto": "Pense assim: nem toda conduta que parece crime é crime. Às vezes a própria lei autoriza a pessoa a agir, e aí não há ilicitude (ilicitude = contrariedade ao direito). O art. 23 do Código Penal lista quatro excludentes de ilicitude, isto é, situações em que a conduta é permitida.\n\n1. Estado de necessidade: sacrificar um bem para salvar outro de perigo atual que não foi causado pela pessoa. Exemplo: quebrar a janela de um carro para tirar uma criança sufocando lá dentro.\n2. Legítima defesa: repelir (afastar) uma agressão injusta, atual ou iminente (prestes a acontecer), usando meios moderados, sem excesso. Exemplo: empurrar quem está tentando lhe agredir. ✗ Se a agressão já acabou e a pessoa revida depois, não é legítima defesa: é vingança, e isso é crime.\n3. Estrito cumprimento do dever legal: o agente público cumpre exatamente o que a lei manda. Exemplo: o policial que algema e prende quem está em flagrante.\n4. Exercício regular de direito: usar um direito que a lei reconhece. Exemplo: o médico que faz uma cirurgia autorizada pelo paciente.\n\nAtenção ao arrependimento posterior: devolver o bem ou reparar o dano depois do crime não exclui o crime; apenas reduz a pena, e só em crimes sem violência ou grave ameaça (ex.: furto). Ele existe para incentivar a reparação, não para apagar o fato.\n\nNa prova: a banca mistura excludente com arrependimento posterior. Se houve reparação depois, o crime continua existindo — só a pena diminui."
      },
      {
        "titulo": "Pena e punibilidade",
        "texto": "Pense assim: mesmo condenado, ninguém fica preso para sempre, e o Estado também tem prazo para punir. Este tópico reúne três ideias que a banca cobra com números e conceitos bem diretos.\n\n• Tempo máximo de cumprimento de pena: 40 anos, conforme o Pacote Anticrime. Isso não significa que a pena da sentença seja sempre de 40 anos; significa que, somando tudo, o tempo efetivamente cumprido não passa desse teto. ✗ Dizer que o máximo é 30 anos está desatualizado — era a regra antiga.\n• Prescrição é a perda do direito de punir porque o Estado demorou demais. Ela extingue a punibilidade (punibilidade = possibilidade de o Estado aplicar a pena). A lógica é que punir muito tempo depois perde o sentido e gera insegurança.\n• Reincidência é cometer um novo crime depois de já ter sido condenado por outro, com a condenação anterior definitiva (trânsito em julgado = quando não cabe mais recurso). ✗ Só ter sido preso ou processado antes não basta: sem condenação definitiva anterior, não há reincidência.\n• Princípio da legalidade: não há crime sem lei anterior que o defina. Ou seja, ninguém pode ser punido por algo que só virou crime depois do fato; a lei precisa existir antes, para a pessoa saber o que é proibido.\n\nNa prova: decore o número 40 anos e a sequência da reincidência (condenação definitiva primeiro, novo crime depois). Invertendo essa ordem, a alternativa está errada."
      },
      {
        "titulo": "Crimes que mais caem",
        "texto": "Pense assim: estes são os crimes que a banca mais repete, e a diferença entre eles costuma estar em um detalhe só — um verbo ou a presença de violência.\n\n• Furto x roubo: no furto, a pessoa subtrai (pega) o bem sem violência nem grave ameaça (ex.: furtar um celular da bolsa). Se há violência ou grave ameaça para pegar ou manter o bem, vira roubo, que é bem mais grave. Homicídio qualificado (matar com circunstâncias que tornam o fato mais grave, como motivo torpe ou meio cruel) tem pena de 12 a 30 anos.\n• Peculato: o funcionário público se apropria ou desvia bem de que tem a posse em razão do cargo (ex.: o servidor que fica com o dinheiro público que ele mesmo guardava). O ponto central é ele já ter o bem nas mãos por causa do trabalho.\n• Concussão: o funcionário exige vantagem indevida (ex.: \"pague ou eu travo seu processo\"). O verbo é exigir, com tom de imposição.\n• Corrupção passiva: o funcionário solicita ou recebe vantagem indevida. Corrupção ativa: o particular oferece ou promete a vantagem ao funcionário. Repare: passiva é o lado do servidor; ativa, o lado de quem oferece.\n• Concurso de pessoas: quando várias pessoas participam do crime, cada uma responde na medida da sua culpabilidade (do quanto contribuiu e do que quis), e não automaticamente igual aos demais.\n\nNa prova: sublinhe o verbo do enunciado. Exigir, solicitar/receber e oferecer/prometer apontam para crimes diferentes — é assim que a banca monta a pegadinha."
      }
    ],
    "pegadinhas": [
      "A banca troca os verbos dos crimes contra a administração: ✗ dizer que o funcionário que \"exige\" dinheiro comete corrupção passiva está errado. Exigir vantagem indevida é concussão; corrupção passiva é solicitar ou receber. Guarde pelo verbo: exigiu = concussão; pediu ou aceitou = corrupção passiva.",
      "As penas do homicídio são trocadas de propósito: ✗ afirmar que o homicídio qualificado vai de 6 a 20 anos está errado, porque essa é a pena do homicídio simples. O qualificado, por ser mais grave, vai de 12 a 30 anos. Quanto mais grave a forma, maior a pena — use isso para conferir."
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
    "resumo": "Direito Processual Penal é o caminho que um caso percorre desde a investigação até o julgamento: inquérito, prisões, provas e direitos do acusado. É a rotina do investigador e do policial rodoviário, e o que mais cai são os prazos e quem pode decretar cada prisão. Comece pelo inquérito policial, que é a primeira etapa de tudo.",
    "topicos": [
      {
        "titulo": "Inquérito policial",
        "texto": "Pense assim: antes de alguém ser julgado, é preciso investigar o que aconteceu. Essa investigação inicial é o inquérito policial, uma espécie de dossiê que reúne provas e informações sobre o crime.\n\n• O inquérito é um procedimento administrativo (não é um processo judicial) e inquisitivo, ou seja, nessa fase não há ainda uma disputa entre acusação e defesa como no julgamento; quem comanda a apuração é o delegado de polícia. A função dele é preparar a ação penal, o processo em que o acusado será julgado.\n• Prazos (regra do CPP, o Código de Processo Penal): 10 dias se o indiciado estiver preso e 30 dias se estiver solto. O prazo é menor com a pessoa presa porque a liberdade dela está em jogo — não faz sentido prender e investigar sem pressa.\n• Indiciamento é o ato fundamentado (com justificativa escrita) pelo qual a autoridade policial aponta alguém como provável autor do crime. ✗ Indiciar não é condenar: é só dizer \"há indícios contra esta pessoa\"; quem condena é o juiz, depois do processo.\n• O Ministério Público (MP), órgão que acusa em nome da sociedade, pode requisitar (pedir oficialmente) diligências (providências de investigação, como ouvir uma testemunha) e também a instauração (abertura) do inquérito. E a ação penal pública é privativa do MP: só ele pode oferecer a denúncia, que é a peça que dá início ao processo.\n\nNa prova: decore o par 10 dias (preso) e 30 dias (solto) e lembre quem faz o quê: delegado investiga e indicia; MP denuncia."
      },
      {
        "titulo": "Prisões",
        "texto": "Pense assim: prender alguém antes do julgamento é exceção, porque a regra é responder em liberdade. Por isso cada tipo de prisão tem dono certo e situação certa — e é isso que a banca cobra.\n\n• Prisão em flagrante acontece quando a pessoa está cometendo o crime, acabou de cometer, é perseguida logo após, ou é encontrada logo depois com objetos do crime. Qualquer pessoa pode prender em flagrante; já os policiais devem prender, é dever deles. Depois da prisão, a pessoa passa por audiência de custódia em até 24 horas: um juiz verifica se a prisão foi legal e se ela deve continuar.\n• Prisão preventiva é decidida pelo juiz (nunca pelo delegado, e o juiz não pode decretá-la de ofício, isto é, por conta própria, durante a investigação). Ela exige prova da materialidade (de que o crime aconteceu), indícios de autoria (sinais de quem fez) e um fundamento do art. 312 do CPP, como garantir a ordem pública ou evitar fuga.\n• Prisão temporária também só o juiz decreta, a pedido do MP ou por representação policial (representação = o pedido formal do delegado ao juiz). Ela serve para ajudar a investigação por um período determinado.\n• Fiança é um valor pago para responder em liberdade; o delegado pode concedê-la quando a pena máxima do crime é de até 4 anos.\n\nNa prova: ✗ qualquer alternativa dizendo que o delegado \"decreta\" preventiva ou temporária está errada. Delegado representa (pede); quem decreta é o juiz."
      },
      {
        "titulo": "Provas e buscas",
        "texto": "Pense assim: não basta ter uma prova; ela precisa ter sido obtida do jeito certo. Se a polícia viola a lei para conseguir uma prova, essa prova não vale — é a proteção contra abusos.\n\n• Prova ilícita (obtida violando direitos, ex.: escuta sem autorização) é inadmissível, ou seja, não pode ser usada no processo. E a prova derivada dela também cai: é a teoria dos frutos da árvore envenenada — se a árvore (a primeira prova) está envenenada, os frutos (o que foi descoberto a partir dela) também estão.\n• Busca domiciliar (entrar na casa de alguém para procurar algo) exige mandado judicial, ordem escrita do juiz, e deve ser cumprida durante o dia. As exceções para entrar sem mandado são flagrante, desastre ou socorro, situações de urgência.\n• Busca pessoal (revistar a pessoa) pode ser feita sem mandado quando há fundada suspeita (suspeita com motivo concreto, não achismo) de arma proibida ou de corpo de delito (objetos ligados ao crime), e também no caso de prisão.\n• Exame de corpo de delito é a perícia que comprova o crime que deixou vestígios (marcas, como lesões ou danos). Ele é indispensável nesses casos: nem a confissão do acusado o substitui, porque confessar pode ser falso ou forçado.\n• Cadeia de custódia é o registro que documenta toda a história do vestígio — quem coletou, guardou e analisou — para preservar sua integridade e provar que ninguém o alterou.\n\nNa prova: casa = mandado e durante o dia; pessoa = fundada suspeita. Trocar essas regras é o erro que a banca quer que você cometa."
      },
      {
        "titulo": "Direitos do acusado",
        "texto": "Pense assim: ser acusado não apaga os direitos da pessoa. O processo existe justamente para descobrir a verdade sem atropelar quem ainda não foi condenado.\n\n• Direito ao silêncio: o acusado pode ficar calado, e esse silêncio não pode prejudicá-lo (não vale interpretar \"quem cala consente\" ou \"se não falou, é culpado\"). Isso existe porque ninguém é obrigado a produzir prova contra si mesmo. O interrogatório (momento em que o juiz ouve o acusado) é meio de defesa: é a chance de ele apresentar a sua versão, e não uma armadilha para arrancar confissão.\n• Assistência da família e de advogado desde a prisão: assim que a pessoa é presa, ela tem direito de avisar a família e de ter um advogado acompanhando o caso. ✗ Dizer que o advogado só entra depois do inquérito ou no julgamento está errado: o direito começa na prisão.\n• Presunção de inocência: a pessoa é considerada inocente até o trânsito em julgado da condenação, isto é, até a decisão final, quando não cabe mais recurso. Antes disso, ela é acusada, não culpada — por isso prisões antes do julgamento são exceção e precisam de justificativa.\n\nNa prova: desconfie de alternativas que punem o silêncio ou tratam o acusado como culpado antes da condenação definitiva. As duas coisas violam direitos básicos e estão erradas."
      }
    ],
    "pegadinhas": [
      "A banca atribui ao delegado um poder que ele não tem: ✗ dizer que o delegado decreta prisão preventiva ou temporária está errado. Quem decreta prisão é o juiz; o delegado apenas representa, ou seja, pede formalmente ao juiz que decrete. Se a alternativa der a caneta da prisão ao delegado, marque como errada.",
      "O prazo do inquérito com indiciado preso é o número mais trocado: ✗ 30 dias com o indiciado preso está errado, porque 30 dias é o prazo com ele solto. Com a pessoa presa, o prazo é de apenas 10 dias, justamente porque a liberdade dela está restringida durante a investigação."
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
    "resumo": "Legislação Especial reúne leis avulsas muito cobradas nas duas provas: Drogas, Maria da Penha, Estatuto do Desarmamento, crimes hediondos e abuso de autoridade. O que mais cai são as penas e os prazos de cada lei, quase sempre comparando situações parecidas. Comece pela Lei de Drogas, separando bem uso pessoal de tráfico.",
    "topicos": [
      {
        "titulo": "Lei de Drogas (11.343/2006)",
        "texto": "Pense assim: a Lei de Drogas (Lei 11.343/2006) trata de forma totalmente diferente quem usa droga e quem vende. Confundir os dois é o erro número um — e o que a banca mais explora.\n\n• Uso pessoal (art. 28): guardar ou portar droga para consumo próprio não gera prisão. As consequências são advertência (o juiz alerta sobre os efeitos da droga), prestação de serviços à comunidade e medida educativa (como frequentar um programa de orientação). A ideia da lei é tratar o usuário como questão de saúde e educação, não de cadeia. ✗ Dizer que o usuário pode ser preso está errado.\n• Tráfico (art. 33): vender, transportar, guardar para vender e condutas parecidas têm pena de reclusão de 5 a 15 anos. Reclusão é a pena de prisão mais severa, cumprida inicialmente em regime fechado ou semiaberto. Além disso, o tráfico é equiparado a crime hediondo (tratado com o mesmo rigor dos crimes mais graves): não admite graça, anistia nem fiança. Graça e anistia são formas de perdoar a pena; fiança é pagar para responder em liberdade. No tráfico, nada disso é permitido, porque a lei considera a conduta muito grave para a sociedade.\n\nNa prova: primeiro identifique a conduta. Se é para uso próprio, pense em medidas educativas, sem prisão; se é tráfico, pense em 5 a 15 anos e rigor de crime hediondo."
      },
      {
        "titulo": "Maria da Penha (11.340/2006)",
        "texto": "Pense assim: a Lei Maria da Penha (Lei 11.340/2006) protege a mulher contra violência dentro de casa ou de relações afetivas, e violência não é só agressão física.\n\n• São cinco formas de violência: física (bater, empurrar), psicológica (ameaçar, humilhar, controlar), sexual (forçar relação ou ato sexual), patrimonial (quebrar, reter ou destruir bens e documentos da mulher) e moral (caluniar, difamar, xingar atacando a honra). A banca gosta de apresentar um caso de violência patrimonial ou psicológica e perguntar se a lei se aplica — aplica, sim.\n• Não exige coabitação: coabitar é morar junto. ✗ Dizer que a lei só vale para quem mora na mesma casa está errado. Basta existir vínculo doméstico ou familiar (ex.: irmão, pai) ou relação íntima de afeto (ex.: namorado ou ex-namorado, mesmo sem morar junto).\n• Medidas protetivas são ordens do juiz para proteger a vítima, como afastar o agressor e proibir contato. Elas devem ser decididas pelo juiz em até 48 horas, porque a proteção não pode esperar. E, em risco iminente (perigo prestes a acontecer) para a vida ou a integridade da mulher, a polícia pode afastar o agressor do lar de imediato, sem esperar o juiz — a urgência justifica agir primeiro.\n\nNa prova: decore as cinco formas e o prazo de 48 horas. Se a alternativa exigir morar junto, está errada."
      },
      {
        "titulo": "Desarmamento e hediondos",
        "texto": "Pense assim: ter arma no Brasil é exceção, não regra. O Estatuto do Desarmamento separa duas situações que a banca adora misturar: posse (arma guardada em casa ou no trabalho) e porte (arma levada na rua, junto ao corpo).\n\n• O porte de arma é proibido em regra, salvo categorias autorizadas, como as forças de segurança. Ou seja, o cidadão comum não pode andar armado só porque comprou a arma legalmente.\n• Posse irregular de arma de fogo (manter em casa arma sem registro ou autorização): detenção de 1 a 3 anos. Detenção é a pena de prisão mais branda, cumprida em regime semiaberto ou aberto. Porte ilegal de arma de uso permitido (andar com ela na rua sem autorização): reclusão de 2 a 4 anos. Repare que o porte é punido com mais rigor que a posse, porque arma circulando na rua oferece risco maior.\n• Crimes hediondos são os considerados mais graves e repugnantes pela lei; os equiparados (tratados com o mesmo rigor) são tortura, tráfico de drogas e terrorismo. Todos são insuscetíveis de graça, anistia e indulto — ou seja, a pena não pode ser perdoada por essas vias. Indulto é um perdão coletivo de pena concedido pelo Presidente; aqui, ele também é proibido.\n\nNa prova: guarde o par posse 1 a 3 anos (detenção) e porte 2 a 4 anos (reclusão). Se a banca inverter as penas, a alternativa está errada."
      },
      {
        "titulo": "Abuso de autoridade (13.869/2019)",
        "texto": "Pense assim: a Lei de Abuso de Autoridade (Lei 13.869/2019) pune o agente público que usa o cargo para perseguir ou se beneficiar — mas não pune quem simplesmente erra ao interpretar a lei.\n\n• Para haver abuso, exige-se dolo específico: uma intenção especial por trás da conduta. A lei lista três finalidades possíveis: prejudicar outra pessoa, beneficiar a si mesmo ou a terceiro, ou agir por capricho ou satisfação pessoal (por gosto, vaidade ou implicância). Sem uma dessas intenções, não há crime de abuso, mesmo que o ato do agente tenha sido errado ou anulado depois.\n• Divergência de interpretação da lei não configura abuso: se o agente interpretou uma norma de um jeito razoável, ainda que outro juiz interprete diferente, isso não é crime. ✗ Dizer que toda decisão depois anulada é abuso de autoridade está errado — a lei protege quem decide de boa-fé, para o agente não ter medo de trabalhar.\n• A lei se aplica aos policiais civis e aos policiais rodoviários federais, ou seja, exatamente às carreiras destes concursos. Por isso o tema cai tanto: a banca quer saber se o futuro policial conhece os limites do próprio poder.\n\nNa prova: procure a intenção no enunciado. Se não aparecer prejudicar, beneficiar ou capricho, provavelmente não é abuso de autoridade."
      }
    ],
    "pegadinhas": [
      "A banca tenta aplicar a pena do tráfico a quem só usa: ✗ dizer que portar droga para uso pessoal gera prisão está errado. O uso (art. 28) rende advertência, serviços à comunidade e medida educativa, sem prisão. Prisão de 5 a 15 anos é só para o tráfico (art. 33).",
      "A tortura recebe o tratamento mais rigoroso da Constituição: ✗ dizer que o crime de tortura admite fiança ou perdão da pena está errado. Pelo art. 5º, XLIII, da CF, a tortura é inafiançável (sem fiança para responder em liberdade) e insuscetível de graça ou anistia (a pena não pode ser perdoada por essas vias)."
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
    "resumo": "É a matéria mais importante da PRF: são 30 dos 120 itens da prova, ou seja, um quarto dela. Cai principalmente o Código de Trânsito Brasileiro (CTB), que é a lei que diz o que pode e o que não pode no trânsito. Comece por velocidades, infrações e penalidades, que são os temas mais cobrados.",
    "topicos": [
      {
        "titulo": "Velocidades máximas sem sinalização",
        "texto": "Pense assim: quando não há placa dizendo o limite, a própria lei já traz um limite pronto para cada tipo de via. Você precisa decorar esses limites, porque a banca pergunta direto.\n\nNas vias rurais (fora da cidade):\n• Rodovia de pista dupla (as pistas dos dois sentidos são separadas, geralmente por um canteiro): 110 km/h para automóveis.\n• Rodovia de pista simples (os dois sentidos ficam lado a lado, sem separação): 100 km/h.\n• Estrada (via rural sem pavimentação, ou seja, de terra): 60 km/h. Faz sentido ser bem menor: terra solta escorrega e levanta poeira.\n\nNas vias urbanas (dentro da cidade), o limite cai conforme a via fica mais \"de bairro\":\n• Trânsito rápido (avenida grande, sem cruzamentos no nível da rua): 80 km/h.\n• Arterial (avenida importante, que liga bairros): 60 km/h.\n• Coletora (rua que recolhe o trânsito dos bairros e leva às avenidas): 40 km/h.\n• Local (rua comum de bairro, onde as pessoas moram): 30 km/h.\n\nA lógica é simples: quanto mais gente a pé e mais cruzamentos, menor o limite, porque o risco de atropelamento é maior.\n\nE o excesso de velocidade? Se passar de 50% acima do limite (ou seja, mais da metade a mais: numa via de 110 km/h, acima de 165 km/h), a infração é gravíssima — a mais séria de todas — com multa multiplicada por 3 (3x) e suspensão imediata do direito de dirigir (a pessoa fica proibida de dirigir por um período, sem esperar acumular pontos).\n\nNa prova: o Cebraspe troca os números entre si (✗ \"pista simples: 110 km/h\"). Decore na ordem 110, 100, 60 fora da cidade e 80, 60, 40, 30 dentro dela, sempre do maior para o menor."
      },
      {
        "titulo": "Infrações e penalidades clássicas",
        "texto": "Pense assim: cada infração (desrespeito a uma regra de trânsito) tem uma gravidade, e a gravidade define quantos pontos entram na CNH (a carteira de motorista) e quanto custa a multa. Quanto mais perigosa a conduta, maior a punição.\n\nAs gravidades e os pontos são: gravíssima = 7 pontos (a mais séria), grave = 5, média = 4 e leve = 3. Algumas multas são multiplicadas: \"3x\" quer dizer três vezes o valor normal da gravíssima, porque a conduta é considerada especialmente perigosa.\n\nOs casos clássicos:\n• Dirigir sem CNH: gravíssima (3x). CNH vencida há mais de 30 dias: gravíssima.\n• Álcool ao volante: gravíssima (10x) + suspensão de 12 meses. Recusar o bafômetro (o aparelho que mede o álcool no sopro) gera as mesmas penalidades — recusar não livra ninguém.\n• Celular na mão: gravíssima. Avançar o sinal vermelho: gravíssima. Sem cinto de segurança: grave. Sem capacete na moto: gravíssima + suspensão.\n\nSomando pontos em 12 meses, a CNH é suspensa ao atingir: 40 pontos, se nenhuma infração for gravíssima; 30 pontos, se houver uma gravíssima; 20 pontos, se houver duas ou mais. A ideia: quem comete infrações muito sérias perde a carteira com menos pontos.\n\nNa prova: a banca mistura gravidade e multiplicador (✗ \"sem cinto é gravíssima\" — é grave; ✗ \"álcool é 3x\" — é 10x). Monte uma tabelinha e revise os pares: conduta → gravidade → multiplicador."
      },
      {
        "titulo": "Habilitação",
        "texto": "Pense assim: a CNH (carteira de motorista) tem categorias, como \"níveis de permissão\": cada letra autoriza dirigir um tipo de veículo. Quem dirige veículo maior do que a categoria permite está irregular.\n\n• Categoria A: motos.\n• Categoria B: carros de até 3.500 kg (três toneladas e meia) e até 8 lugares, mais o condutor (ou seja, 8 passageiros + o motorista).\n• Categorias C, D e E: veículos maiores e mais pesados. Para elas, o exame toxicológico é obrigatório — é um exame que detecta uso de drogas no corpo. A razão: quem dirige veículo grande, muitas vezes como profissão, coloca muito mais gente em risco.\n\nA validade da CNH (de quanto em quanto tempo precisa renovar) depende da idade:\n• Até 49 anos: 10 anos de validade.\n• De 50 a 69 anos: 5 anos.\n• Com 70 anos ou mais: 3 anos.\nA lógica: com a idade, visão e reflexos mudam mais rápido, então a renovação é mais frequente.\n\nCrianças: menores de 10 anos e abaixo de 1,45 m de altura devem ir no banco traseiro, com dispositivo de retenção (a cadeirinha ou o assento adequado à idade). Repare que são as duas condições juntas: idade e altura. O banco de trás protege mais, e a cadeirinha segura o corpo pequeno no impacto.\n\nNa prova: os números são a armadilha (✗ \"categoria B até 8 lugares contando o motorista\" — são 8 + o condutor; ✗ \"validade de 10 anos até os 60\" — é até os 49). Decore 10, 5 e 3 ligados às faixas 49, 50–69 e 70+."
      },
      {
        "titulo": "Circulação e sinalização",
        "texto": "Pense assim: as regras de circulação existem para todo mundo prever o que o outro vai fazer. Se cada um ultrapassasse por um lado ou avançasse sem ordem, o trânsito viraria bagunça e acidente.\n\n• Ultrapassagem é pela esquerda. Ultrapassar pela contramão (a pista do sentido contrário) numa curva sem visibilidade (sem enxergar quem vem do outro lado) é infração gravíssima, com multa multiplicada por 5 (5x). É das condutas mais perigosas: o risco é bater de frente.\n• Cruzamento sem sinalização (sem placa nem semáforo): a preferência (o direito de passar primeiro) é de quem vem pela direita. É uma regra de desempate simples para ninguém ficar travado.\n• Veículos de emergência em urgência (ambulância, viatura com sirene ligada) têm prioridade: os outros devem abrir passagem, porque ali pode haver uma vida em risco.\n\nAs placas:\n• R-1 = parada obrigatória (o famoso \"PARE\"): tem que parar, sempre.\n• R-2 = dê a preferência: reduza e só avance se não vier ninguém com preferência; não exige parar se a via estiver livre.\n• Linha contínua amarela no chão (sem interrupções) proíbe ultrapassar naquele trecho.\n• Placas de advertência são amarelas: elas avisam de um perigo à frente (curva, escola, animal na pista), não proíbem nada.\n\nNa prova: o Cebraspe troca R-1 com R-2 e diz que placa amarela \"proíbe\" (✗). Lembre: amarela = aviso de perigo; R-1 para, R-2 só dá a preferência."
      },
      {
        "titulo": "Crimes de trânsito",
        "texto": "Pense assim: nem tudo no trânsito é só multa. As condutas mais graves viram crime de trânsito, ou seja, a pessoa responde na Justiça e pode até ser presa. Infração gera multa e pontos; crime gera processo criminal.\n\n• Embriaguez ao volante (art. 306 do CTB): dirigir bêbado é crime, com detenção de 6 meses a 3 anos. Detenção é um tipo de pena de prisão (geralmente cumprida em regime mais brando que a reclusão). Isso é além da multa 10x e da suspensão que você viu no tópico anterior.\n• Omissão de socorro (art. 304): fugir sem ajudar a vítima de um acidente que você causou ou envolveu é crime: detenção de 6 meses a 1 ano ou multa. A ideia é que a vida da vítima vem primeiro.\n• Acidente sem vítima (só danos nos veículos): retire os veículos da pista, se for possível, para não travar o trânsito nem causar outro acidente. Não retirar é infração média.\n• Advertência por escrito: em vez de multa, o órgão de trânsito pode só advertir por escrito quando a infração é leve ou média e o infrator não teve nenhuma infração nos últimos 12 meses. É um \"aviso\" para quem tem bom histórico.\n• Recurso: quem recebe uma multa pode recorrer (contestar), e o prazo para isso é de no mínimo 30 dias.\n\nNa prova: a banca troca os prazos dos crimes (✗ \"omissão de socorro: até 3 anos\" — quem vai até 3 anos é a embriaguez). E atenção: advertência só substitui multa leve ou média, nunca grave ou gravíssima."
      }
    ],
    "pegadinhas": [
      "Muita gente acha que recusar o bafômetro é um direito sem consequência, porque ninguém é obrigado a produzir prova contra si. Errado: a recusa gera as mesmas penalidades de quem sopra e dá positivo — multa gravíssima multiplicada por 10 (10x) e suspensão de 12 meses. O certo é: soprar ou recusar, a punição administrativa é a mesma.",
      "A regra antiga era \"20 pontos e a CNH suspende\" para todo mundo. Hoje não é mais assim: o limite depende de quantas infrações gravíssimas a pessoa cometeu em 12 meses — 40 pontos sem nenhuma gravíssima, 30 com uma, 20 com duas ou mais. Se a questão disser que 20 pontos suspendem sempre, está errada.",
      "Não confunda quem faz o quê: quem fiscaliza e multa nas rodovias federais é a PRF (é o trabalho de rua, na pista). Já o CONTRAN é o órgão máximo normativo do SNT (Sistema Nacional de Trânsito) — normativo quer dizer que ele cria as normas e regras gerais, mas não fica na rodovia multando. A banca adora trocar os papéis dos dois."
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
    "resumo": "Na PRF, o inglês é leitura de textos curtos, não conversa: você lê um trecho e responde sobre ele. O que mais cai é gramática básica (tempos verbais e verbos modais) e vocabulário do dia a dia e do trânsito. Comece aprendendo a reconhecer os tempos verbais, porque eles mudam o sentido das frases.",
    "topicos": [
      {
        "titulo": "Tempos verbais essenciais",
        "texto": "Pense assim: em inglês, a forma do verbo mostra quando a ação acontece. Se você reconhece o tempo verbal (o \"quando\" da frase), já entende metade do texto, mesmo sem saber todas as palavras.\n\n• Past simple (passado simples): ação que aconteceu e acabou, num momento definido do passado. Exemplos: \"stopped\" (parou), \"went\" (foi). Repare que muitos verbos ganham \"-ed\" no final (stop → stopped), mas alguns mudam totalmente (go → went) — esses são os verbos irregulares, que precisam ser decorados aos poucos.\n• Present perfect (presente perfeito): ação do passado que ainda tem ligação com o presente. Exemplo: \"has worked since 2015\" = \"trabalha desde 2015\" (começou lá atrás e continua até hoje). A palavra \"since\" significa \"desde\" e marca o ponto de início. A estrutura é has/have + verbo no particípio (worked).\n• First conditional (primeira condicional): fala de uma possibilidade real no futuro. A estrutura é: If + presente, will + verbo. Exemplo: \"If it rains, the road will be slippery\" = \"Se chover, a estrada ficará escorregadia\". Note que depois do \"if\" (se) o verbo fica no presente (rains), e o \"will\" (marca de futuro) vai na outra parte.\n• Com he/she/it (ele/ela/isso), o auxiliar de negação é \"does\": \"He doesn't drive\" = \"Ele não dirige\". ✗ \"He don't drive\" está errado, porque \"don't\" é para I/you/we/they.\n\nNa prova: o Cebraspe troca o sentido dos tempos (✗ traduzir \"has worked since 2015\" como \"trabalhou em 2015\" e acabou). Pergunte sempre: a ação acabou ou continua? Isso decide a resposta."
      },
      {
        "titulo": "Modais e vocabulário",
        "texto": "Pense assim: os verbos modais são palavrinhas que vêm antes do verbo principal e mudam o tom da frase: obrigação, recomendação ou possibilidade. Eles são curtos, aparecem muito e a banca adora testar se você sabe a diferença entre eles.\n\n• Must = obrigação forte, \"tem que\". Exemplo: \"You must stop\" = \"Você tem que parar\". É regra, não sugestão.\n• Should = recomendação, \"deveria\". Exemplo: \"You should rest\" = \"Você deveria descansar\". É um conselho, não uma ordem.\n• May / might = possibilidade, \"pode ser que\". Exemplo: \"It may rain\" = \"Pode ser que chova\". Não é certeza, é chance.\nDepois do modal, o verbo vem na forma básica, sem \"to\": must stop (✗ must to stop está errado).\n\nVocabulário de trânsito que cai:\n• driver = motorista; passenger = passageiro.\n• speed limit = limite de velocidade.\n• driver's license = CNH (carteira de motorista).\n• seat belt = cinto de segurança.\n\nPlurais irregulares (que não ganham só um \"s\"):\n• policeman (policial) → policemen (policiais): o \"man\" vira \"men\".\n• child (criança) → children (crianças).\n\nNa prova: a troca clássica é must por should, transformando obrigação em conselho (✗ \"drivers should wear seat belts\" traduzido como obrigação legal forte). Leia o modal com atenção: ele decide se a frase é ordem, conselho ou possibilidade."
      }
    ],
    "pegadinhas": [
      "Falsos cognatos são palavras parecidas com o português, mas com significado diferente — e a banca vive disso. \"Actually\" não é \"atualmente\": significa \"na verdade\". \"Pretend\" não é \"pretender\": significa \"fingir\". Se a tradução parecer óbvia demais pelo som da palavra, desconfie e confira pelo contexto da frase.",
      "\"Because\" e \"because of\" significam \"porque/por causa de\", mas a estrutura muda: \"because\" vem antes de uma oração completa (sujeito + verbo: \"because it rained\" = porque choveu); \"because of\" vem antes de um substantivo (uma coisa: \"because of the rain\" = por causa da chuva). Trocar os dois deixa a frase gramaticalmente errada, e é isso que a questão testa."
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
    "resumo": "Ética e Cidadania é uma matéria curta da PRF, baseada no Código de Ética do Servidor (Decreto 1.171/1994): como o servidor deve se comportar e o que é ser cidadão. Cai em forma de situações práticas — presente de interessado, uso de bem público, atendimento ao público. Comece pela conduta do servidor, que é onde estão quase todas as questões.",
    "topicos": [
      {
        "titulo": "Conduta do servidor",
        "texto": "Pense assim: ética do servidor é a regra de comportamento de quem trabalha para o povo — não basta cumprir a lei, é preciso agir de um jeito que a sociedade possa confiar.\n\nO Código de Ética do Servidor (Decreto 1.171/1994) diz que a conduta deve ser norteada por dignidade, decoro, zelo, eficácia e consciência dos princípios morais. Traduzindo: dignidade e decoro são postura respeitável; zelo é cuidar bem do trabalho e dos bens públicos; eficácia é entregar resultado; e princípios morais são o senso de certo e errado guiando as escolhas.\n\nNo atendimento, valem urbanidade (educação e cortesia com o público) e impessoalidade (tratar todos da mesma forma, sem privilégio para conhecidos). É vedado usar recursos públicos para fins particulares: ✗ levar a viatura para passear no fim de semana ou imprimir trabalhos pessoais na repartição.\n\nSobre informações: o servidor deve guardar sigilo sobre assuntos da repartição, mas isso não é segredo absoluto — vale a transparência prevista em lei, ou seja, o que a lei manda divulgar deve ser divulgado.\n\nE o ponto mais grave: aceitar vantagem em razão do cargo — dinheiro, presente caro, favor — pode configurar corrupção passiva (crime) e improbidade administrativa. Não é \"gentileza\": é o servidor vendendo a função.\n\nNa prova: as questões descrevem uma situação e perguntam se está de acordo com a ética. Se envolve benefício pessoal, privilégio ou uso particular de bem público, a conduta está errada."
      },
      {
        "titulo": "Cidadania",
        "texto": "Pense assim: cidadania é a via de mão dupla entre você e o país — você tem direitos, mas também tem deveres com a coletividade.\n\nOs direitos do cidadão se agrupam em três tipos: civis (liberdade, propriedade, igualdade perante a lei), políticos (votar e ser votado) e sociais (saúde, educação, trabalho). Do outro lado estão os deveres: respeitar as leis e contribuir com a coletividade, por exemplo pagando impostos e cuidando dos bens públicos.\n\n✗ O erro comum é tratar cidadania só como \"ter direitos\". Quem só cobra e nunca cumpre a sua parte não exerce cidadania completa — e a banca adora alternativas que apagam o lado dos deveres.\n\nIsso se liga à moralidade administrativa: ela vai além da legalidade formal. Legalidade formal é apenas \"a lei não proibiu\"; moralidade exige também honestidade e lealdade às instituições. Um ato pode até parecer dentro da letra da lei, mas, se foi feito para beneficiar alguém de forma desonesta, fere a moralidade e pode ser anulado.\n\nExemplo: nomear um parente para cargo em comissão pode não violar uma proibição expressa em certo caso, mas a prática do nepotismo (favorecer parentes) é considerada contrária à moralidade e à impessoalidade.\n\nNa prova: se a alternativa disser que basta cumprir a lei para agir eticamente, desconfie. Para a banca, ética e moralidade pedem mais que a legalidade: pedem honestidade na intenção."
      }
    ],
    "pegadinhas": [
      "Presente de valor elevado dado por alguém interessado numa decisão do servidor não é gentileza nem costume social: é vedado pelo Código de Ética. A banca descreve a cena como algo inocente (\"agrado\", \"lembrança\"), mas, se quem dá tem interesse na decisão e o valor é alto, o servidor deve recusar — aceitar pode virar corrupção passiva e improbidade."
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
    "resumo": "A física da PRF é aplicada ao trânsito: velocidade, frenagem, atrito e energia de colisão. São poucas fórmulas, mas a banca cobra conta com troca de unidades. Comece dominando a conversão de km/h para m/s, que aparece em quase toda questão.",
    "topicos": [
      {
        "titulo": "Movimento e velocidade",
        "texto": "Pense assim: física de prova de trânsito é, no fundo, medir movimento: quanto andou, em quanto tempo, a que velocidade. O maior perigo não é a fórmula, é a unidade (km/h ou m/s) estar trocada.\n\n• Converter km/h para m/s: divida por 3,6. Exemplo: 72 km/h ÷ 3,6 = 20 m/s. Por que 3,6? Porque 1 km tem 1.000 metros e 1 hora tem 3.600 segundos; juntando as duas trocas, sobra o 3,6. Para voltar de m/s para km/h, multiplique por 3,6.\n• MRU (movimento retilíneo uniforme): é o movimento em linha reta com velocidade constante, ou seja, sem acelerar nem frear. Se a velocidade não muda, a aceleração (a mudança da velocidade) é nula, zero. Exemplo: um carro no piloto automático a 80 km/h constantes está em MRU.\n• Queda livre: quando um objeto cai só pela força da gravidade, ele acelera para baixo com g ≈ 9,8 m/s². Na prova, para facilitar a conta, usa-se g = 10 m/s². O símbolo ≈ significa \"aproximadamente\".\n• Velocidade média = distância total ÷ tempo total. É a velocidade \"no geral\" do trajeto inteiro, incluindo paradas. Exemplo: se você andou 120 km em 2 horas no total, a média foi 60 km/h, mesmo que em alguns trechos tenha ido mais rápido.\n\nNa prova: antes de qualquer conta, confira as unidades dos dados. Se a distância está em metros e a velocidade em km/h, converta primeiro (✗ calcular direto mistura unidades e o resultado sai errado)."
      },
      {
        "titulo": "Frenagem, atrito e energia",
        "texto": "Pense assim: frear um carro é transformar movimento em calor no freio e no pneu. Quanto mais rápido o carro, muito mais difícil é parar — e esse \"muito mais\" cresce depressa, não devagar.\n\n• A distância de frenagem (o espaço que o carro percorre até parar depois que o motorista pisa no freio) cresce com o quadrado da velocidade. \"Ao quadrado\" quer dizer multiplicar o número por ele mesmo. Na prática: dobrar a velocidade quadruplica a distância para parar. Exemplo: se a 40 km/h o carro para em certa distância, a 80 km/h ele precisa de 4 vezes essa distância — não só o dobro. É por isso que um pouco mais de velocidade faz tanta diferença num acidente.\n• Energia cinética é a energia do movimento: Ec = (m · v²) ÷ 2, onde m é a massa (o peso do veículo, em kg) e v é a velocidade. Repare no v²: a velocidade entra ao quadrado, então ela pesa muito mais que a massa. Dobrar a velocidade quadruplica a energia da batida — por isso colisões rápidas são tão destrutivas.\n• Atrito é a força de \"agarramento\" entre o pneu e o asfalto. É ele que permite frear, acelerar e fazer curvas sem derrapar: sem atrito, o pneu só escorregaria. Em pista molhada, a água forma uma camada entre pneu e asfalto e reduz o atrito — por isso o carro demora mais para parar na chuva.\n\nNa prova: o erro clássico é achar que dobrar a velocidade dobra a distância de frenagem ou a energia (✗). Lembre da palavra \"quadrado\": dobrou a velocidade, multiplicou por 4."
      }
    ],
    "pegadinhas": [
      "A banca mistura km/h com m/s sem avisar: a velocidade vem em km/h, a distância em metros, e quem calcula direto erra a questão. O certo é converter antes de calcular: km/h para m/s divide por 3,6 (72 km/h = 20 m/s); m/s para km/h multiplica por 3,6. Confira as unidades de todos os dados antes de montar a conta."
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
    "resumo": "Geopolítica é entender o Brasil no mapa: onde ele fica, com quem faz fronteira e como se relaciona com os vizinhos. Na PRF, o foco é a América do Sul, a Amazônia e as fronteiras — temas ligados ao trabalho de fiscalização nas rodovias. Comece pelo mapa da América do Sul e pelos países vizinhos.",
    "topicos": [
      {
        "titulo": "Brasil e América do Sul",
        "texto": "Pense assim: geopolítica é a geografia com política junto: não basta saber onde o país fica, é preciso saber quem são os vizinhos e como eles se relacionam (comércio, fronteiras, acordos).\n\n• O Brasil é o maior país da América do Sul e faz fronteira com 10 países — praticamente todos do continente. As únicas exceções são Chile e Equador, que não encostam no Brasil. Isso importa para a PRF porque fronteira longa significa muitas rotas de entrada e saída de mercadorias e pessoas para fiscalizar.\n• Mercosul é o bloco econômico do qual o Brasil faz parte junto com Argentina, Paraguai e Uruguai. Bloco econômico é um grupo de países que facilita o comércio entre si (menos impostos e burocracia). Ele foi criado pelo Tratado de Assunção, em 1991 — Assunção é a capital do Paraguai, onde o tratado foi assinado.\n• Aquífero Guarani: aquífero é um reservatório natural de água guardado debaixo da terra, nas rochas. O Guarani é um dos maiores reservatórios subterrâneos de água do mundo e fica embaixo de quatro países: Brasil, Argentina, Paraguai e Uruguai (os mesmos do Mercosul). Água doce em grande quantidade é recurso estratégico, por isso o tema cai em geopolítica.\n\nNa prova: a banca troca os países (✗ \"o Brasil faz fronteira com o Chile\" — não faz; ✗ incluir outro país no Mercosul no lugar de um dos quatro). Decore o quarteto Brasil, Argentina, Paraguai e Uruguai: ele serve para o Mercosul e para o Aquífero Guarani."
      },
      {
        "titulo": "Amazônia e integração",
        "texto": "Pense assim: \"Amazônia\" não é uma coisa só. Existe a floresta, existe o estado do Amazonas e existe a Amazônia Legal, que é um recorte feito pelo governo para planejar políticas públicas na região. Confundir os três é o erro mais comum.\n\n• Amazônia Legal: são 9 estados — AC, AM, AP, MA (parcial, só parte do Maranhão), MT, PA, RO, RR e TO. Ou seja, não é só o Amazonas: é uma região administrativa enorme, que inclui até estados que nem são cobertos só por floresta. Repare no \"MA parcial\": o Maranhão entra só em parte, detalhe que a banca adora cobrar.\n• As rodovias federais que ligam Manaus ao resto do país:\n  - BR-174: Manaus–Boa Vista (capital de Roraima, ao norte).\n  - BR-319: Manaus–Porto Velho (capital de Rondônia, ao sul).\n  Para um futuro PRF no Amazonas, essas duas estradas são o caminho de trabalho: são as ligações terrestres de Manaus com os estados vizinhos.\n• Zona Franca de Manaus: desde 1967, empresas que se instalam em Manaus recebem incentivos fiscais, ou seja, pagam menos impostos. A ideia era atrair fábricas e empregos para desenvolver e integrar a Amazônia Ocidental (a parte oeste da Amazônia) ao resto do Brasil, em vez de deixá-la isolada.\n\nNa prova: os pares trocados são o clássico (✗ \"BR-319 liga Manaus a Boa Vista\" — quem liga a Boa Vista é a BR-174). E se a questão disser que a Amazônia Legal é só o estado do Amazonas, está errada: são 9 estados."
      }
    ],
    "pegadinhas": [
      "Trocar a BR-319 com a BR-174 é pegadinha clássica para quem mira o Amazonas. O certo: BR-319 liga Manaus a Porto Velho (Rondônia, ao sul); BR-174 liga Manaus a Boa Vista (Roraima, ao norte). Um jeito de fixar: 174 sobe para Boa Vista, 319 desce para Porto Velho — confira sempre o destino, porque a banca inverte os dois de propósito."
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
    "resumo": "Direitos Humanos, na PRF, é matéria curta e muito cobrada em cima de poucos marcos: a Declaração Universal de 1948, o Pacto de San José e o status dos tratados. Também cai o uso da força pelo agente de segurança, que é o seu futuro trabalho. Comece pelos marcos e características, que são decoreba rápida e garantem questão.",
    "topicos": [
      {
        "titulo": "Marcos e características",
        "texto": "Pense assim: direitos humanos são os direitos que toda pessoa tem só por ser pessoa — ninguém precisa merecer, e nenhum governo pode simplesmente apagar.\n\nO marco mais famoso é a Declaração Universal dos Direitos Humanos, aprovada pela ONU em 1948, logo depois da Segunda Guerra Mundial. Ela lista direitos como vida, liberdade e igualdade, e serve de referência para o mundo todo.\n\nAs características que caem em prova são quatro. Universalidade: valem para todas as pessoas, em qualquer país. Inalienabilidade: ninguém pode vender, doar ou abrir mão deles — nem a própria pessoa. Indivisibilidade: formam um conjunto só, não dá para escolher só alguns e ignorar o resto. Interdependência: eles se apoiam uns nos outros; sem educação, por exemplo, fica difícil exercer a liberdade de expressão.\n\nNo continente americano, o documento central é a Convenção Americana de Direitos Humanos, conhecida como Pacto de San José da Costa Rica, de 1969. O Brasil ratificou (aceitou oficialmente) esse pacto em 1992.\n\n✗ Não confunda as datas: 1948 é a Declaração Universal (ONU); 1969 é o Pacto de San José; 1992 é o ano em que o Brasil aderiu a ele.\n\nNa prova: a banca troca anos e nomes dos documentos. Associe cada data ao seu marco e decore as quatro características com um exemplo de cada."
      },
      {
        "titulo": "Tratados e uso da força",
        "texto": "Pense assim: quando o Brasil assina um tratado de direitos humanos, surge a pergunta \"qual é a força dele aqui dentro?\" — e, para o policial, \"até onde posso ir ao usar a força?\".\n\nA regra está no art. 5º, §3º, da Constituição: tratado de direitos humanos aprovado com quórum de emenda — 3/5 dos votos, em dois turnos, em cada Casa do Congresso — equivale a emenda constitucional, ou seja, tem a mesma força da Constituição. ✗ Tratado aprovado pelo rito comum, sem esse quórum reforçado, não vira emenda, mesmo tratando de direitos humanos.\n\nÉ o mesmo quórum exigido para mudar a Constituição, e é justamente por isso que o tratado ganha esse status: o Congresso o aprovou com a mesma solenidade de uma emenda.\n\nSobre o uso da força por agentes de segurança, quatro princípios guiam a atuação: legalidade (só usar a força quando a lei permite), necessidade (só quando não há outro meio de resolver), proporcionalidade (a intensidade deve combinar com a ameaça — nada de resposta exagerada) e moderação (usar o mínimo necessário e parar quando a situação estiver controlada).\n\nExemplo: diante de uma pessoa desarmada que resiste passivamente, força excessiva fere a proporcionalidade e a moderação, mesmo que a prisão em si seja legal.\n\nNa prova: decore o quórum 3/5 em dois turnos e os quatro princípios do uso da força. A banca costuma trocar \"necessidade\" por termos inventados ou dizer que todo tratado de direitos humanos é emenda."
      }
    ],
    "pegadinhas": [
      "A afirmação \"todo tratado de direitos humanos equivale a emenda constitucional\" está errada. Só tem esse status o tratado aprovado pelo rito especial do art. 5º, §3º: 3/5 dos votos, em dois turnos, em cada Casa do Congresso. Tratado de direitos humanos aprovado pelo rito comum não equivale a emenda."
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
    "resumo": "É a matéria regional da prova da PC-AM: a FGV cobra o que só quem conhece o Amazonas sabe — rios, fronteiras, estradas e os grandes marcos da história do estado. O que mais cai é o encontro das águas, o ciclo da borracha, a Zona Franca e a Cabanagem, quase sempre com datas e nomes trocados nas alternativas. Comece pela geografia (mapa mental dos rios e das BRs) e depois ligue cada fato histórico à sua data.",
    "topicos": [
      {
        "titulo": "Geografia",
        "texto": "Pense assim: o Amazonas é um estado gigante cortado por rios enormes, e a prova quer saber se você reconhece esse mapa — os rios, os vizinhos, o clima e as duas estradas principais.\n\n• Encontro das águas: perto de Manaus, o rio Negro, de águas escuras, corre lado a lado com o Solimões, de águas barrentas (claras e cheias de sedimento, ou seja, de terra misturada). Eles não se misturam de imediato porque têm temperatura, velocidade e densidade diferentes. Depois de se juntarem, passam a se chamar rio Amazonas. ✗ Errado dizer que o Negro e o Solimões já nascem sendo o Amazonas: o nome Amazonas só vale depois do encontro.\n\n• Fronteiras internacionais: o estado faz fronteira com três países — Peru, Colômbia e Venezuela. É por isso que a região é estratégica para o Brasil. O clima é equatorial úmido: quente e chuvoso o ano inteiro, típico da faixa perto da linha do Equador.\n\n• Recordes do estado: Barcelos é o maior município do Amazonas em área (não em população — Manaus é a mais populosa). No norte do estado fica o Pico da Neblina, com 2.995 m, o ponto mais alto do Brasil.\n\n• As duas BRs: a BR-319 liga Manaus a Porto Velho (Rondônia); a BR-174 liga Manaus a Boa Vista (Roraima). Para não trocar: 174 sobe para o norte, Boa Vista; 319 desce para o sul, Porto Velho.\n\nNa prova: a FGV troca os destinos das BRs e as cores dos rios. Antes de marcar, confira: Negro = escuro, Solimões = barrento; BR-319 = Porto Velho, BR-174 = Boa Vista."
      },
      {
        "titulo": "História",
        "texto": "Pense assim: a história do Amazonas é a história de uma região rica em recursos naturais que o Brasil foi, aos poucos, tentando ocupar e integrar ao resto do país.\n\n• Criação da província (1850): antes, todo esse território pertencia à Província do Grão-Pará, governada de Belém, muito longe. Em 1850, foi criada a Província do Amazonas, desmembrada (separada) do Grão-Pará, com capital em Manaus. Província era o nome dos estados na época do Império.\n\n• Cabanagem (1835–1840): revolta popular de índios, negros e mestiços pobres contra as elites locais e o governo imperial. O nome vem das cabanas onde morava a população pobre. Repare na data: ela aconteceu ANTES de 1850, ou seja, quando ainda não existia a Província do Amazonas — o território ainda era do Grão-Pará.\n\n• Ciclo da borracha: no fim do século XIX, o mundo inteiro queria borracha para pneus e indústria, e o Amazonas era o grande fornecedor. Esse dinheiro financiou a belle époque manauara — o período de luxo e modernização de Manaus — e obras como o Teatro Amazonas, inaugurado em 1896.\n\n• Zona Franca de Manaus (1967): área com incentivos fiscais (impostos reduzidos) criada para atrair indústrias, desenvolver a região e integrar a Amazônia Ocidental (a parte oeste da Amazônia) ao resto do Brasil. A lógica era: sem incentivo, nenhuma fábrica iria para tão longe dos grandes mercados.\n\nNa prova: monte a linha do tempo — Cabanagem (1835–1840) → Província (1850) → Teatro Amazonas (1896) → Zona Franca (1967). A banca adora inverter essa ordem."
      }
    ],
    "pegadinhas": [
      "A Cabanagem (1835–1840) ocorreu na Província do Grão-Pará, ANTES da criação da Província do Amazonas (1850). Se a alternativa disser que a revolta aconteceu 'na Província do Amazonas', está errada: na época, essa província ainda não existia."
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
    "resumo": "Administração estuda como organizar pessoas e recursos para uma empresa ou órgão público funcionar bem. Na PC-AM, o que mais cai são as teorias clássicas (Taylor, Fayol, Weber), motivação (Maslow e Herzberg) e planejamento (SWOT e PDCA) — é muita decoreba, mas com lógica por trás. Comece pelas funções do administrador (PODC) e pela diferença entre eficiência e eficácia, que aparecem disfarçadas em várias questões.",
    "topicos": [
      {
        "titulo": "Funções e teorias",
        "texto": "Pense assim: administrar é fazer uma organização funcionar usando bem as pessoas e os recursos. Para isso, ele repete quatro funções: o PODC.\n\n• PODC: Planejar (decidir antes o que fazer e como), Organizar (distribuir tarefas, pessoas e recursos), Dirigir (liderar e motivar a equipe no dia a dia) e Controlar (comparar o resultado com o planejado e corrigir o rumo). É um ciclo: o controle mostra o que ajustar no próximo planejamento.\n\n• Taylor: focou na tarefa do operário. Com estudos de tempos e movimentos (cronometrar cada gesto do trabalho), buscava a máxima eficiência de cada trabalhador. É a lógica da linha de produção.\n\n• Fayol: olhou para a empresa inteira, de cima. Preocupou-se com a estrutura e com as funções administrativas — foi ele quem sistematizou ideias como o PODC.\n\n• Weber: descreveu a burocracia como modelo ideal de organização: hierarquia (cada um sabe quem é seu chefe), regras escritas e impessoalidade (a decisão vale pelo cargo, não pela pessoa). Burocracia aqui não é xingamento: é organização por regras, com previsibilidade e igualdade de tratamento.\n\n• Eficiência x eficácia: eficiência é fazer certo, gastando menos recursos (tempo, dinheiro, gente). Eficácia é fazer a coisa certa, ou seja, atingir o objetivo. Exemplo: uma equipe que entrega um relatório barato e rápido, mas que ninguém pediu, foi eficiente e ineficaz.\n\nNa prova: Taylor = tarefa/operário, Fayol = estrutura/administração, Weber = burocracia/regras. E nunca troque eficiência (meios) por eficácia (resultado)."
      },
      {
        "titulo": "Motivação e liderança",
        "texto": "Pense assim: ninguém trabalha bem só por obrigação. Esta parte da matéria explica o que move as pessoas (motivação) e os jeitos de comandar uma equipe (liderança).\n\n• Pirâmide de Maslow: as necessidades humanas têm uma ordem, da base ao topo: 1. fisiológicas (comer, dormir, salário para viver); 2. segurança (emprego estável, proteção); 3. sociais (amizade, pertencer ao grupo); 4. estima (reconhecimento, respeito); 5. autorrealização (crescer, usar todo o seu potencial). A ideia é que a pessoa só busca o nível de cima quando o de baixo está razoavelmente atendido: quem está preocupado com o aluguel dificilmente pensa em autorrealização.\n\n• Herzberg: ele separou dois grupos de fatores. Os higiênicos — salário, condições de trabalho, benefícios — não motivam ninguém; apenas evitam a insatisfação quando estão bons (e geram revolta quando estão ruins). Os motivacionais — reconhecimento, crescimento, responsabilidade — são os que realmente motivam. Exemplo: um aumento de salário agrada por um tempo, mas não faz ninguém amar o trabalho; já ser reconhecido e promovido, sim.\n\n• Estilos de liderança: o autocrático decide sozinho e impõe (bom em emergência, ruim para o clima da equipe); o democrático decide junto, ouvindo o grupo; o liberal (ou laissez-faire) dá liberdade total e quase não interfere — pode virar bagunça se a equipe não for madura.\n\nNa prova: a troca clássica é dizer que salário motiva, segundo Herzberg. ✗ Errado: salário é fator higiênico — evita insatisfação, não motiva. E decore a ordem de Maslow de baixo para cima."
      },
      {
        "titulo": "Estrutura e estratégia",
        "texto": "Pense assim: antes de agir, uma organização precisa se conhecer e conhecer o ambiente em volta dela — é para isso que servem SWOT, planejamento e PDCA.\n\n• SWOT: ferramenta para mapear quatro coisas. Dentro da organização (interno): Forças (o que ela faz bem) e Fraquezas (o que ela faz mal). Fora dela (externo): Oportunidades (chances do mercado) e Ameaças (riscos do mercado). Força e fraqueza a empresa controla; oportunidade e ameaça, não.\n\n• Níveis de planejamento: o estratégico é de longo prazo e envolve toda a organização (ex.: abrir filiais em outro estado). O tático é departamental, de médio prazo (ex.: o plano do setor de vendas). O operacional cuida das tarefas do dia a dia, no curto prazo (ex.: a escala da semana).\n\n• Estrutura: descentralização é distribuir o poder de decidir pelos níveis mais baixos, em vez de concentrar tudo no chefe. Na estrutura linear, há unidade de comando: um só chefe por pessoa. Na matricial, há dupla subordinação: dois chefes (o do setor e o do projeto) — mais flexibilidade, mas risco de ordens conflitantes.\n\n• PDCA: ciclo de melhoria contínua em quatro passos — Planejar, Executar, Verificar (checar o resultado) e Agir (corrigir e padronizar).\n\n• Caminho crítico: num projeto com várias tarefas encadeadas, é a sequência de tarefas que determina a duração total. Se uma tarefa do caminho crítico atrasa, o projeto inteiro atrasa.\n\nNa prova: confira sempre se a alternativa mistura interno com externo na SWOT e se troca os prazos dos planejamentos. Estratégico = longo prazo e organização inteira."
      }
    ],
    "pegadinhas": [
      "Para Herzberg, salário é fator higiênico: ele evita a insatisfação, mas NÃO motiva. Quem motiva são reconhecimento, crescimento e responsabilidade. Se a questão disser 'salário é o principal fator motivacional segundo Herzberg', está errada.",
      "Recrutamento e seleção são etapas diferentes: o recrutamento atrai candidatos (divulga a vaga e chama interessados); a seleção escolhe, entre os que vieram, quem fica com a vaga. A banca adora inverter os dois verbos."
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
    "resumo": "Contabilidade é o registro organizado do dinheiro e dos bens de uma empresa: o que ela tem, o que deve e se deu lucro ou prejuízo. Na PC-AM, quase tudo gira em torno da equação Ativo = Passivo + Patrimônio Líquido, do balanço patrimonial, da DRE e dos índices de liquidez. Comece entendendo essa equação com exemplos simples; o resto da matéria é consequência dela.",
    "topicos": [
      {
        "titulo": "Patrimônio e balanço",
        "texto": "Pense assim: tudo o que uma empresa tem foi comprado com dinheiro de alguém — dos donos ou de terceiros (banco, fornecedores). A contabilidade organiza exatamente isso.\n\n• A equação fundamental: Ativo = Passivo + Patrimônio Líquido. Ativo é tudo o que a empresa tem e que pode virar dinheiro (caixa, mercadorias, máquinas). Passivo é o que ela deve a terceiros. Patrimônio Líquido (PL) é o que sobra para os donos. Daí vem a outra fórmula: PL = Ativo − Passivo exigível (exigível = as dívidas que podem ser cobradas). Exemplo: a empresa tem R$ 100 mil em bens e deve R$ 60 mil; o PL é R$ 40 mil.\n\n• Circulante = curto prazo (até um ano). Ativo circulante é o que vira dinheiro em até um ano: caixa, bancos, estoques e contas a receber (o que os clientes ainda vão pagar). Passivo circulante é o que vence em até um ano: fornecedores e outras obrigações de curto prazo. Já um empréstimo que vence acima de 12 meses é passivo NÃO circulante, porque o prazo é longo.\n\n• Balanço x DRE: o balanço patrimonial é uma fotografia da empresa numa data específica — mostra o ativo, o passivo e o PL naquele dia. A DRE (Demonstração do Resultado do Exercício) é um filme do período: mostra receitas, custos e se houve lucro ou prejuízo ao longo do mês ou do ano.\n\n• Dentro do PL ficam o capital social (o dinheiro que os sócios colocaram na empresa) e as reservas (lucros guardados em vez de distribuídos).\n\nNa prova: quase toda questão pede para classificar uma conta ou aplicar PL = Ativo − Passivo. Pergunte: 'a empresa tem, deve ou é dos donos? Vence em até um ano?'"
      },
      {
        "titulo": "Escrituração e regimes",
        "texto": "Pense assim: na contabilidade, nada aparece do nada. Cada fato é anotado duas vezes, e é isso que mantém as contas batendo.\n\n• Partidas dobradas: para cada débito, existe um crédito de igual valor. Débito e crédito aqui não significam 'ruim' e 'bom': são só os dois lados do registro. Exemplo: a empresa compra mercadoria por R$ 10 mil à vista. Sai dinheiro do caixa (crédito de R$ 10 mil) e entra mercadoria no estoque (débito de R$ 10 mil). Um lado compensa o outro e a equação continua equilibrada.\n\n• Natureza das contas: contas do ativo e as despesas têm natureza devedora (aumentam com débito). Contas do passivo, do PL e as receitas têm natureza credora (aumentam com crédito).\n\n• Regime de competência x regime de caixa: no regime de competência, o fato é reconhecido quando acontece (o fato gerador), e não quando o dinheiro entra ou sai. Vendeu em dezembro para receber em janeiro? A receita é de dezembro. No regime de caixa, só conta quando o dinheiro efetivamente entra ou sai. Empresas usam o regime de competência, porque ele mostra a realidade do período.\n\n• Princípio da entidade: o patrimônio da empresa é separado do patrimônio dos sócios. O dono não pode misturar a conta da empresa com a conta pessoal — são 'pessoas' diferentes para a contabilidade, mesmo que a empresa seja de um dono só.\n\nNa prova: a banca troca os regimes ('receita só quando recebe' ✗ — isso é regime de caixa) e inverte débito e crédito. Lembre: ativo e despesa = devedora; passivo, PL e receita = credora."
      },
      {
        "titulo": "Resultado e índices",
        "texto": "Pense assim: no fim do período, a empresa quer saber: 'ganhei dinheiro?' e 'consigo pagar minhas contas em dia?'\n\n• Lucro bruto = receita líquida − custo das mercadorias vendidas. Receita líquida é o faturamento com vendas, já descontados impostos e devoluções; o custo é quanto custou o que foi vendido. Exemplo: vendeu R$ 50 mil, custo de R$ 30 mil, lucro bruto de R$ 20 mil — ainda faltam aluguel e salários para o lucro final.\n\n• Depreciação: é a perda de valor dos bens do imobilizado (máquinas, veículos, equipamentos) pelo uso e pela obsolescência (ficar ultrapassado) ao longo da vida útil. A contabilidade registra essa perda aos poucos, ano a ano.\n\n• Índices de liquidez medem se a empresa consegue pagar as dívidas de curto prazo. Liquidez corrente = ativo circulante ÷ passivo circulante. Exemplo: R$ 80 mil ÷ R$ 40 mil = 2, ou seja, R$ 2 de recursos para cada R$ 1 de dívida. A liquidez seca é mais rigorosa: exclui os estoques do ativo circulante antes de dividir, porque estoque pode demorar a virar dinheiro.\n\n• Dois fatos clássicos: comprar mercadoria a prazo aumenta o ativo (estoque) e o passivo (dívida com o fornecedor) ao mesmo tempo. Integralizar capital — o sócio colocar dinheiro na empresa — aumenta o ativo (caixa) e o PL. ✗ Isso não é receita: receita vem de vender, não de o dono aportar dinheiro.\n\nNa prova: monte a conta com calma e confira o que entra em cada índice. Na liquidez seca, tire os estoques; e nunca trate integralização de capital como receita."
      }
    ],
    "pegadinhas": [
      "Integralização de capital não é receita: quando o sócio coloca dinheiro na empresa, o ativo (caixa) e o Patrimônio Líquido aumentam, mas não houve venda nenhuma. Receita só nasce da atividade da empresa, como vender mercadorias ou prestar serviços.",
      "Na liquidez seca, retire os estoques do ativo circulante ANTES de dividir pelo passivo circulante. A banca costuma apresentar a conta com os estoques incluídos — isso seria a liquidez corrente, não a seca."
    ]
  }
];
