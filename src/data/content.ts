// Conteúdo extraído fielmente do PDF "REVISÃO – PORTUGUÊS JURÍDICO".
// Não adicionar conteúdos externos ao slide.

export type Difficulty = "facil" | "medio" | "dificil";

export interface Question {
  q: string;
  options: string[];
  answer: number; // index
  explanation: string;
  difficulty: Difficulty;
  topicId?: string;
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface ExampleItem {
  phrase: string;
  correct: boolean;
  reason: string;
  fix?: string;
}

export interface MindMapNode {
  tema: string;
  regra: string;
  exemplo: string;
  pegadinha: string;
  dica: string;
}

export interface Revisao3min {
  essenciais: string[]; // 5
  evitar: string[]; // 3
  pegadinhas: string[]; // 3
  fraseFinal: string;
}

export interface Topic {
  id: string;
  numero: number;
  titulo: string;
  keywords: [string, string, string];
  resumo: string[];
  exemplos: ExampleItem[];
  mapa: MindMapNode[];
  questoes: Question[];
  flashcards: Flashcard[];
  revisao: Revisao3min;
}

const mk = (q: string, options: string[], answer: number, explanation: string, difficulty: Difficulty): Question =>
  ({ q, options, answer, explanation, difficulty });

export const TOPICS: Topic[] = [
  {
    id: "portugues-juridico",
    numero: 1,
    titulo: "Português Jurídico e Comunicação Jurídica",
    keywords: ["clareza", "técnica", "fundamentação"],
    resumo: [
      "Português jurídico é uma modalidade técnica da língua portuguesa voltada à atividade forense, acadêmica e institucional do Direito.",
      "A CF/88, em seu art. 93, IX, exige que todas as decisões do Poder Judiciário sejam fundamentadas.",
      "A linguagem jurídica deve ter: clareza, precisão, coerência, objetividade, técnica e adequação normativa.",
      "A comunicação jurídica busca: convencer, informar, fundamentar, interpretar e argumentar.",
      "O excesso de rebuscamento prejudica a compreensão; a tendência é reduzir o 'juridiquês'.",
      "O CPC, art. 489, §1º, reforça a necessidade de fundamentação racional das decisões.",
    ],
    exemplos: [
      { phrase: "Art. 93, IX, CF: julgamentos públicos e decisões fundamentadas.", correct: true, reason: "Base constitucional da fundamentação jurídica." },
      { phrase: "Texto rebuscado e cheio de juridiquês para impressionar a banca.", correct: false, reason: "A tendência atual valoriza linguagem clara e objetiva.", fix: "Preferir linguagem clara, técnica e objetiva." },
    ],
    mapa: [
      { tema: "Português jurídico", regra: "modalidade técnica do idioma", exemplo: "petições, sentenças, pareceres", pegadinha: "confundir técnica com rebuscamento", dica: "técnica ≠ juridiquês" },
      { tema: "Art. 93, IX, CF", regra: "decisões devem ser fundamentadas", exemplo: "sentença motivada", pegadinha: "achar que fundamentação é opcional", dica: "é exigência constitucional" },
      { tema: "Art. 489, §1º, CPC", regra: "fundamentação racional", exemplo: "rejeição de sentença genérica", pegadinha: "decisão padrão não é fundamentada", dica: "exige análise concreta" },
    ],
    questoes: [
      mk("O português jurídico é classificado como:", ["modalidade coloquial", "modalidade técnica da língua portuguesa", "dialeto regional", "gíria forense", "linguagem literária"], 1, "É modalidade técnica voltada à atividade forense, acadêmica e institucional do Direito.", "facil"),
      mk("Qual artigo da CF/88 exige fundamentação das decisões judiciais?", ["Art. 5º, LV", "Art. 37", "Art. 93, IX", "Art. 102", "Art. 5º, XXXV"], 2, "Art. 93, IX, CF: julgamentos públicos e decisões fundamentadas.", "facil"),
      mk("Não é característica exigida da linguagem jurídica segundo o material:", ["clareza", "precisão", "rebuscamento", "técnica", "objetividade"], 2, "O rebuscamento prejudica a compreensão; deve ser evitado.", "facil"),
      mk("A comunicação jurídica NÃO tem por objetivo direto:", ["convencer", "informar", "fundamentar", "entreter", "argumentar"], 3, "Os objetivos são convencer, informar, fundamentar, interpretar e argumentar.", "medio"),
      mk("Sobre o juridiquês, é correto afirmar:", ["é incentivado pelos tribunais", "garante clareza", "deve ser reduzido segundo a tendência contemporânea", "é sinônimo de técnica", "substitui a fundamentação"], 2, "A tendência atual valoriza a redução do juridiquês.", "medio"),
      mk("O art. 489, §1º, do CPC trata de:", ["recursos cíveis", "fundamentação racional das decisões", "competência", "prazos processuais", "tutela provisória"], 1, "Reforça a necessidade de fundamentação racional.", "medio"),
      mk("Adequação normativa, no português jurídico, significa:", ["uso de gírias", "uso adequado à norma culta e ao Direito", "regionalismos", "linguagem informal", "uso de figuras de linguagem"], 1, "Adequação à norma culta e ao contexto jurídico-normativo.", "medio"),
      mk("Uma decisão sem fundamentação racional viola:", ["apenas o CPC", "apenas a CF", "tanto a CF (art. 93, IX) quanto o CPC (art. 489, §1º)", "somente o regimento interno", "nenhuma norma"], 2, "Há violação simultânea da CF e do CPC.", "dificil"),
      mk("Assinale a afirmação que melhor traduz o espírito do material:", ["clareza é dispensável quando há técnica", "técnica e clareza caminham juntas no Direito atual", "fundamentar é optar pelo rebuscamento", "objetividade prejudica a argumentação", "linguagem jurídica deve ser inacessível"], 1, "O Direito atual une técnica, clareza, objetividade e fundamentação.", "dificil"),
      mk("Considere: 'A decisão foi proferida sem qualquer motivação concreta.' Essa decisão:", ["é válida porque o juiz é autoridade", "viola o art. 93, IX, CF e o art. 489, §1º, CPC", "é apenas irregular, não nula", "depende de recurso para ser examinada", "é constitucional"], 1, "Falta de fundamentação viola CF e CPC.", "dificil"),
    ],
    flashcards: [
      { front: "O que é português jurídico?", back: "Modalidade técnica da língua portuguesa voltada ao Direito." },
      { front: "Onde está a exigência de fundamentação das decisões?", back: "Art. 93, IX, da Constituição Federal." },
      { front: "Cite 3 atributos da linguagem jurídica.", back: "Clareza, precisão e coerência (também objetividade, técnica e adequação normativa)." },
      { front: "Quais os objetivos da comunicação jurídica?", back: "Convencer, informar, fundamentar, interpretar e argumentar." },
      { front: "O que é juridiquês?", back: "Excesso de rebuscamento que prejudica a compreensão; deve ser reduzido." },
      { front: "Qual artigo do CPC reforça a fundamentação?", back: "Art. 489, §1º, do CPC." },
      { front: "Técnica jurídica é sinônimo de rebuscamento?", back: "Não. Técnica é precisão e adequação; rebuscamento é vício." },
      { front: "Como deve ser a fundamentação segundo o CPC?", back: "Racional, concreta e adequada ao caso." },
    ],
    revisao: {
      essenciais: [
        "Português jurídico é modalidade técnica do idioma.",
        "CF/88, art. 93, IX: decisões devem ser fundamentadas.",
        "CPC, art. 489, §1º: fundamentação racional.",
        "Atributos: clareza, precisão, coerência, objetividade, técnica, adequação.",
        "Objetivos: convencer, informar, fundamentar, interpretar, argumentar.",
      ],
      evitar: ["rebuscamento inútil", "juridiquês", "fundamentação genérica"],
      pegadinhas: [
        "confundir técnica com rebuscamento",
        "achar que fundamentação é só formalidade",
        "trocar art. 93, IX, CF por outro dispositivo",
      ],
      fraseFinal: "Linguagem jurídica = técnica + clareza + fundamentação.",
    },
  },
  {
    id: "metodo-questoes",
    numero: 2,
    titulo: "Método para Resolver Questões de Português Jurídico",
    keywords: ["5 passos", "conectivos", "alternativas extremas"],
    resumo: [
      "Método em 5 passos: 1) identificar o tema central; 2) ler o trecho sem pressa; 3) procurar incoerências; 4) eliminar alternativas extremas; 5) priorizar clareza e lógica.",
      "Questões podem tratar de gramática, interpretação, coerência, conectivos, ambiguidade, clareza e lógica textual.",
      "Palavras como embora, contudo, portanto, pois, logo, todavia e entretanto mudam o sentido.",
      "Procurar contradições internas, ambiguidade, quebra de lógica, erro de paralelismo e erro de concordância.",
      "Alternativas com sempre, nunca, apenas, exclusivamente, qualquer e automaticamente costumam ser perigosas.",
      "A alternativa mais técnica costuma ser objetiva, lógica, precisa e gramaticalmente correta.",
    ],
    exemplos: [
      { phrase: "Sempre, nunca, exclusivamente, qualquer, automaticamente.", correct: false, reason: "Alternativas extremas costumam estar erradas no Direito (interpretação sistemática).", fix: "Preferir alternativas equilibradas e técnicas." },
      { phrase: "Ler os conectivos primeiro para captar a lógica do trecho.", correct: true, reason: "Os conectivos revelam a estrutura lógica e a coerência argumentativa." },
    ],
    mapa: [
      { tema: "Passo 1", regra: "identificar o tema central", exemplo: "é gramática? interpretação?", pegadinha: "ler sem foco", dica: "classifique antes" },
      { tema: "Passo 2", regra: "ler sem pressa", exemplo: "atenção em embora, portanto", pegadinha: "ignorar conectivos", dica: "1 palavra muda tudo" },
      { tema: "Passo 3", regra: "procurar incoerências", exemplo: "contradição interna", pegadinha: "aceitar premissa falsa", dica: "checar lógica" },
      { tema: "Passo 4", regra: "eliminar extremos", exemplo: "sempre, nunca, apenas", pegadinha: "se apegar ao extremo", dica: "Direito é sistemático" },
      { tema: "Passo 5", regra: "clareza + lógica", exemplo: "alternativa técnica", pegadinha: "preferir a 'bonita'", dica: "objetiva e precisa vence" },
    ],
    questoes: [
      mk("O 1º passo do método é:", ["chutar", "identificar o tema central", "marcar a primeira", "ler só o enunciado", "eliminar a maior"], 1, "Identificar o tema central da questão.", "facil"),
      mk("Qual alternativa costuma estar errada em provas?", ["a mais técnica", "a com 'sempre' ou 'nunca'", "a mais curta", "a mais longa", "a que cita lei"], 1, "Extremos como 'sempre' e 'nunca' costumam estar errados.", "facil"),
      mk("Os conectivos servem para:", ["enfeitar", "revelar a estrutura lógica e a coerência", "alongar o texto", "confundir", "substituir vírgulas"], 1, "Revelam a lógica do trecho.", "facil"),
      mk("São pontos a procurar na leitura:", ["rimas", "contradições internas, ambiguidade e quebra de lógica", "metáforas", "sinônimos", "regionalismos"], 1, "Esses são os focos do passo 3.", "medio"),
      mk("Qual conectivo expressa concessão?", ["portanto", "logo", "embora", "pois", "porque"], 2, "'Embora' expressa concessão.", "medio"),
      mk("A alternativa mais técnica geralmente é:", ["vaga", "objetiva, lógica e precisa", "extremada", "informal", "longa e rebuscada"], 1, "Passo 5: priorizar clareza e lógica.", "medio"),
      mk("Eliminar alternativas extremas faz sentido porque o Direito:", ["é literal", "trabalha com interpretação sistemática", "é matemático", "é absoluto", "é coloquial"], 1, "Por isso extremos costumam ser falsos.", "medio"),
      mk("Considere uma questão com a palavra 'portanto'. Ela sinaliza:", ["oposição", "conclusão", "causa", "concessão", "tempo"], 1, "'Portanto' = conclusão.", "dificil"),
      mk("Numa alternativa diz: 'qualquer ato administrativo é nulo'. Isso é:", ["correto", "suspeito por ser extremo, provavelmente errado", "irrelevante", "neutro", "verdade absoluta"], 1, "Extremos são suspeitos.", "dificil"),
      mk("A leitura focada em conectivos é melhor para identificar:", ["ortografia", "estrutura lógica e coerência argumentativa", "acentuação", "regência", "concordância nominal"], 1, "Conectivos revelam a lógica do trecho.", "dificil"),
    ],
    flashcards: [
      { front: "Quantos passos tem o método?", back: "5 passos." },
      { front: "Qual é o 4º passo?", back: "Eliminar alternativas extremas." },
      { front: "Quais palavras tornam alternativa suspeita?", back: "Sempre, nunca, apenas, exclusivamente, qualquer, automaticamente." },
      { front: "Por que 'embora' importa?", back: "Indica concessão e muda o sentido da frase." },
      { front: "Qual o foco do passo 3?", back: "Procurar incoerências, ambiguidade e quebra de lógica." },
      { front: "Por que ler os conectivos primeiro?", back: "Eles revelam a estrutura lógica do texto." },
      { front: "Como costuma ser a alternativa correta?", back: "Objetiva, lógica, precisa e gramaticalmente correta." },
      { front: "Direito trabalha com interpretação...", back: "...sistemática (por isso extremos são suspeitos)." },
    ],
    revisao: {
      essenciais: [
        "5 passos: tema, leitura, incoerências, eliminar extremos, clareza/lógica.",
        "Conectivos mudam o sentido.",
        "Extremos são suspeitos.",
        "A correta é objetiva e técnica.",
        "Direito = interpretação sistemática.",
      ],
      evitar: ["chutar sem ler conectivos", "se apegar a alternativa extrema", "ignorar contradições"],
      pegadinhas: ["'portanto' onde cabia 'porém'", "'sempre/nunca' como pegadinha", "alternativa longa parecendo correta"],
      fraseFinal: "Leia conectivos, fuja de extremos, prefira a técnica.",
    },
  },
  {
    id: "interpretacao-juridica",
    numero: 3,
    titulo: "Interpretação Jurídica",
    keywords: ["literal", "sistemática", "teleológica"],
    resumo: [
      "Métodos: literal/gramatical, sistemática, teleológica e conforme a Constituição.",
      "Interpretação literal analisa texto, palavras e estrutura gramatical, mas NÃO é absoluta.",
      "Interpretação sistemática analisa a norma junto com o ordenamento jurídico; a CF ocupa posição central.",
      "Nenhuma lei deve ser interpretada isoladamente da CF.",
      "Interpretação teleológica busca a finalidade da norma (objetivo social, proteção constitucional).",
      "Interpretação conforme a Constituição preserva a constitucionalidade da norma sempre que possível; muito usada pelo STF.",
    ],
    exemplos: [
      { phrase: "Interpretar uma lei só pela letra, ignorando a CF.", correct: false, reason: "Nenhuma lei deve ser interpretada isoladamente da Constituição.", fix: "Aplicar interpretação sistemática e conforme a CF." },
      { phrase: "Buscar a finalidade da norma para resolver o caso.", correct: true, reason: "É a essência da interpretação teleológica." },
    ],
    mapa: [
      { tema: "Literal", regra: "texto e gramática", exemplo: "letra da lei", pegadinha: "achar absoluta", dica: "não é absoluta" },
      { tema: "Sistemática", regra: "norma + ordenamento", exemplo: "lei + CF", pegadinha: "ler isolada", dica: "CF é central" },
      { tema: "Teleológica", regra: "finalidade", exemplo: "para que existe?", pegadinha: "ignorar fim social", dica: "objetivo da norma" },
      { tema: "Conforme a CF", regra: "preservar constitucionalidade", exemplo: "STF aplica", pegadinha: "declarar nula sem necessidade", dica: "se possível, preserva" },
    ],
    questoes: [
      mk("A interpretação literal é:", ["sempre absoluta", "não absoluta", "irrelevante", "proibida", "exclusiva do STF"], 1, "Não é absoluta.", "facil"),
      mk("Qual método busca a finalidade da norma?", ["literal", "sistemática", "teleológica", "histórica", "autêntica"], 2, "Teleológica = finalidade.", "facil"),
      mk("Qual método analisa a norma com o ordenamento?", ["literal", "sistemática", "teleológica", "gramatical", "autêntica"], 1, "Sistemática.", "facil"),
      mk("A interpretação conforme a CF visa:", ["declarar nulidade rapidamente", "preservar a constitucionalidade quando possível", "ignorar a CF", "criar lei nova", "restringir direitos"], 1, "Preserva a constitucionalidade.", "medio"),
      mk("Nenhuma lei deve ser interpretada:", ["em conjunto com a CF", "isoladamente da CF", "com base em sua finalidade", "sistematicamente", "conforme a CF"], 1, "Não pode ser isolada da CF.", "medio"),
      mk("Quem utiliza amplamente a interpretação conforme?", ["o juiz singular apenas", "o STF", "o tribunal de contas", "o legislativo", "o MP"], 1, "O STF a utiliza amplamente.", "medio"),
      mk("Pergunta-chave da interpretação teleológica:", ["o que diz a letra?", "para que essa norma existe?", "qual a data?", "quem assinou?", "quantos artigos?"], 1, "Foco na finalidade.", "medio"),
      mk("Considere uma norma ambígua. Pela interpretação conforme a CF:", ["deve ser declarada nula", "deve ser lida de modo a preservar a constitucionalidade", "deve ser revogada", "deve ser interpretada literalmente", "deve ser ignorada"], 1, "Sempre que possível preserva-se a constitucionalidade.", "dificil"),
      mk("Combinar finalidade + CF + ordenamento corresponde a:", ["interpretação isolada", "uso conjugado dos métodos, com destaque sistemático e teleológico", "abandono da literalidade", "interpretação autêntica", "interpretação histórica"], 1, "Métodos podem se conjugar.", "dificil"),
      mk("A interpretação literal isolada tende a:", ["ser a mais segura", "gerar resultados injustos por desprezar finalidade e sistema", "preservar a CF", "ser absoluta", "ser preferida pelo STF"], 1, "Por isso não é absoluta.", "dificil"),
    ],
    flashcards: [
      { front: "A literal é absoluta?", back: "Não." },
      { front: "O que faz a interpretação sistemática?", back: "Analisa a norma em conjunto com o ordenamento, com a CF no centro." },
      { front: "Foco da teleológica?", back: "A finalidade da norma." },
      { front: "Qual método o STF usa amplamente?", back: "Interpretação conforme a Constituição." },
      { front: "Pergunta da teleológica?", back: "Para que essa norma existe?" },
      { front: "Pode-se interpretar lei isoladamente da CF?", back: "Não." },
      { front: "Objetivo da interpretação conforme?", back: "Preservar a constitucionalidade da norma." },
      { front: "Quais 4 métodos cita o material?", back: "Literal, sistemática, teleológica e conforme a CF." },
    ],
    revisao: {
      essenciais: [
        "Literal não é absoluta.",
        "Sistemática conecta a norma ao ordenamento.",
        "Teleológica = finalidade.",
        "Conforme a CF preserva a constitucionalidade.",
        "STF usa muito a conforme.",
      ],
      evitar: ["interpretar lei isolada da CF", "achar a literal absoluta", "ignorar finalidade"],
      pegadinhas: ["trocar teleológica por literal", "confundir sistemática com gramatical", "achar que o STF prefere a literal"],
      fraseFinal: "Texto + sistema + finalidade + CF = interpretação correta.",
    },
  },
  {
    id: "coerencia",
    numero: 4,
    titulo: "Coerência Textual",
    keywords: ["lógica interna", "premissa", "conclusão"],
    resumo: [
      "Coerência é a lógica interna do texto.",
      "O texto precisa fazer sentido e ter compatibilidade entre as ideias.",
      "A banca explora contradição lógica e incompatibilidade argumentativa.",
      "Dica prática: a conclusão decorre logicamente da premissa? Se NÃO, há incoerência.",
    ],
    exemplos: [
      { phrase: "Há provas suficientes, mas não existe materialidade.", correct: false, reason: "Contradição: se há provas suficientes, normalmente deveria haver comprovação (materialidade).", fix: "Reescrever sem contradição entre premissa e conclusão." },
    ],
    mapa: [
      { tema: "Coerência", regra: "lógica interna", exemplo: "premissa → conclusão coerente", pegadinha: "premissa contradita conclusão", dica: "teste 'decorre logicamente?'" },
    ],
    questoes: [
      mk("Coerência textual é:", ["coesão", "lógica interna do texto", "concordância", "pontuação", "acentuação"], 1, "É a lógica interna.", "facil"),
      mk("'Há provas suficientes, mas não existe materialidade.' Há:", ["coerência", "contradição lógica", "ambiguidade somente", "erro de paralelismo", "erro de concordância"], 1, "Premissa e conclusão se contradizem.", "facil"),
      mk("A banca explora:", ["acentuação", "contradição lógica e incompatibilidade argumentativa", "rimas", "ortografia apenas", "regência verbal apenas"], 1, "Coerência cobra contradições.", "facil"),
      mk("Teste prático para detectar incoerência:", ["contar palavras", "verificar se a conclusão decorre logicamente da premissa", "checar vírgulas", "checar acentos", "checar plural"], 1, "Pergunta-chave do material.", "medio"),
      mk("Coerência se relaciona principalmente com:", ["som das palavras", "compatibilidade entre ideias", "número de parágrafos", "tipo de letra", "extensão da frase"], 1, "Compatibilidade entre ideias.", "medio"),
      mk("Marque a frase incoerente:", ["O contrato foi cumprido integralmente.", "Há provas suficientes, mas não existe materialidade.", "O juiz fundamentou a decisão.", "A parte apresentou recurso.", "A sentença foi publicada."], 1, "É o exemplo clássico do PDF.", "medio"),
      mk("Coerência é problema de:", ["forma apenas", "sentido e lógica", "ortografia", "fonologia", "morfologia"], 1, "Lógica e sentido.", "medio"),
      mk("Considere: 'O réu confessou o crime; logo, é inocente.' A frase é:", ["coerente", "incoerente, pois a conclusão não decorre da premissa", "apenas mal pontuada", "ambígua somente", "erro de concordância"], 1, "Quebra de coerência argumentativa.", "dificil"),
      mk("Coerência não se resolve com:", ["revisão lógica", "checagem de premissas e conclusões", "trocar conectivos sem rever a lógica", "reescrita do trecho", "reorganização das ideias"], 2, "Trocar conectivo sem rever a lógica não corrige incoerência real.", "dificil"),
      mk("Em prova jurídica, incoerência costuma estar em:", ["acentuação", "relação premissa-conclusão", "número de páginas", "uso de itálico", "fonte do texto"], 1, "Relação lógica entre ideias.", "dificil"),
    ],
    flashcards: [
      { front: "Coerência é...", back: "...a lógica interna do texto." },
      { front: "Pergunta-chave da coerência?", back: "A conclusão decorre logicamente da premissa?" },
      { front: "Exemplo clássico de incoerência no PDF?", back: "'Há provas suficientes, mas não existe materialidade.'" },
      { front: "O que a banca explora?", back: "Contradição lógica e incompatibilidade argumentativa." },
      { front: "Coerência se confunde com coesão?", back: "Não. Coerência = lógica; coesão = ligação." },
      { front: "Como testar coerência?", back: "Verificar se as ideias se compatibilizam." },
      { front: "Texto coerente é aquele que...", back: "...faz sentido como um todo." },
      { front: "Trocar conectivo corrige incoerência?", back: "Não, sem revisar a lógica." },
    ],
    revisao: {
      essenciais: [
        "Coerência = lógica interna.",
        "Premissa → conclusão devem se sustentar.",
        "Exemplo: provas suficientes ≠ ausência de materialidade.",
        "Banca explora contradição.",
        "Pergunte: 'decorre logicamente?'",
      ],
      evitar: ["misturar coerência com coesão", "premissas contraditórias", "conclusão fora da premissa"],
      pegadinhas: ["frase 'bonita' mas ilógica", "uso de 'portanto' sem nexo causal", "premissa negativa com conclusão positiva"],
      fraseFinal: "Coerência: as ideias precisam se sustentar.",
    },
  },
  {
    id: "coesao",
    numero: 5,
    titulo: "Coesão Textual",
    keywords: ["ligação", "conectivos", "retomada"],
    resumo: [
      "Coesão é a ligação entre as partes do texto.",
      "Ocorre por conectivos, pronomes, substituições e retomadas referenciais.",
      "Coesão é diferente de coerência: coesão é forma de ligação; coerência é a lógica interna.",
    ],
    exemplos: [
      { phrase: "O réu apresentou defesa. Ele alegou nulidade.", correct: true, reason: "Coesão por pronome ('Ele' retoma 'o réu')." },
    ],
    mapa: [
      { tema: "Coesão", regra: "ligação entre partes", exemplo: "pronomes, conectivos", pegadinha: "achar que é lógica", dica: "coesão = forma" },
    ],
    questoes: [
      mk("Coesão textual é:", ["lógica interna", "ligação entre partes do texto", "ortografia", "fonética", "regência"], 1, "Coesão = ligação.", "facil"),
      mk("Não é mecanismo de coesão:", ["conectivos", "pronomes", "substituições", "retomadas", "acentuação"], 4, "Acentuação não é mecanismo de coesão.", "facil"),
      mk("Pronome em 'Ele alegou nulidade' tem função:", ["estilística apenas", "coesiva (retoma o sujeito anterior)", "ornamental", "pejorativa", "literal"], 1, "Coesão referencial.", "facil"),
      mk("Coesão e coerência:", ["são sinônimas", "são distintas: coesão é ligação; coerência é lógica", "são opostas e incompatíveis", "nunca se relacionam", "são figuras de linguagem"], 1, "Distintas e complementares.", "medio"),
      mk("Conectivo é mecanismo de:", ["coerência apenas", "coesão", "concordância", "regência", "acentuação"], 1, "Conectivo gera coesão.", "medio"),
      mk("Retomada referencial é:", ["repetição inútil", "mecanismo de coesão que retoma termo anterior", "erro gramatical", "ambiguidade", "redundância proibida"], 1, "Faz parte da coesão.", "medio"),
      mk("Substituição lexical contribui para:", ["incoerência", "coesão, evitando repetições e ligando ideias", "ambiguidade", "rebuscamento", "informalidade"], 1, "Coesão.", "medio"),
      mk("A frase coesa, mas incoerente, é possível?", ["não", "sim, pois coesão é forma; coerência, lógica", "só na poesia", "só em sentença", "só em petição"], 1, "Coesão ≠ coerência.", "dificil"),
      mk("Sem coesão, o texto:", ["fica mais claro", "perde fluidez e ligação entre ideias", "fica mais técnico", "fica mais correto", "fica mais curto"], 1, "Perde fluidez.", "dificil"),
      mk("Os principais elos coesivos são:", ["acentos e crases", "conectivos, pronomes, substituições e retomadas", "vírgulas e travessões", "maiúsculas e minúsculas", "tempos verbais"], 1, "São os mecanismos do PDF.", "dificil"),
    ],
    flashcards: [
      { front: "Coesão é...", back: "...a ligação entre partes do texto." },
      { front: "Mecanismos de coesão?", back: "Conectivos, pronomes, substituições e retomadas." },
      { front: "Coesão = coerência?", back: "Não. Coesão é forma; coerência é lógica." },
      { front: "Exemplo de coesão por pronome?", back: "'O réu... Ele alegou.'" },
      { front: "Conectivo é mecanismo de?", back: "Coesão." },
      { front: "Retomada referencial é?", back: "Mecanismo coesivo que retoma termo anterior." },
      { front: "Sem coesão o texto...", back: "...perde fluidez e ligação." },
      { front: "Substituição lexical serve para?", back: "Evitar repetição e ligar ideias." },
    ],
    revisao: {
      essenciais: [
        "Coesão = ligação.",
        "Mecanismos: conectivos, pronomes, substituições, retomadas.",
        "Diferente de coerência.",
        "Coesão é forma.",
        "Conectivos são protagonistas.",
      ],
      evitar: ["confundir coesão com coerência", "abusar de pronomes ambíguos", "ignorar conectivos"],
      pegadinhas: ["chamar acento de coesão", "achar que coesão garante lógica", "ver coesão só nos conectivos"],
      fraseFinal: "Coesão liga; coerência sustenta.",
    },
  },
  {
    id: "coesao-referencial",
    numero: 6,
    titulo: "Coesão Referencial",
    keywords: ["este", "esse", "aquele"],
    resumo: [
      "Problema principal: ambiguidade. O pronome ou demonstrativo precisa deixar claro a referência.",
      "ESTE: refere-se ao termo mais próximo.",
      "AQUELE: refere-se ao termo mais distante.",
      "ESSE: retoma algo já mencionado.",
      "No texto jurídico, ambiguidade compromete a validade argumentativa; clareza é requisito essencial.",
    ],
    exemplos: [
      { phrase: "O contrato e a procuração foram juntados; este é mais recente.", correct: true, reason: "'Este' retoma o termo mais próximo (a procuração)." },
      { phrase: "O contrato e a procuração foram juntados; aquele é mais antigo.", correct: true, reason: "'Aquele' retoma o termo mais distante (o contrato)." },
      { phrase: "Sobre o contrato: esse documento é essencial.", correct: true, reason: "'Esse' retoma algo já mencionado." },
    ],
    mapa: [
      { tema: "Este", regra: "termo mais próximo", exemplo: "X e Y; este = Y", pegadinha: "confundir com 'esse'", dica: "próximo" },
      { tema: "Aquele", regra: "termo mais distante", exemplo: "X e Y; aquele = X", pegadinha: "trocar por 'este'", dica: "distante" },
      { tema: "Esse", regra: "retoma algo já mencionado", exemplo: "esse documento", pegadinha: "usar em vez de 'este'", dica: "retomada" },
    ],
    questoes: [
      mk("'Este' refere-se ao termo:", ["mais distante", "mais próximo", "qualquer", "ausente", "futuro"], 1, "Este = mais próximo.", "facil"),
      mk("'Aquele' refere-se ao termo:", ["mais próximo", "mais distante", "qualquer", "futuro", "ausente"], 1, "Aquele = distante.", "facil"),
      mk("'Esse' é usado para:", ["termo mais próximo", "retomar algo já mencionado", "antecipar termo futuro", "lugar físico", "tempo"], 1, "Retoma o já mencionado.", "facil"),
      mk("Ambiguidade no texto jurídico:", ["é estilística", "compromete a validade argumentativa", "é exigida", "é neutra", "é desejável"], 1, "Prejudica a argumentação.", "medio"),
      mk("'O autor e o réu... este apresentou defesa.' 'Este' é:", ["o autor", "o réu", "ambos", "indefinido", "o juiz"], 1, "Termo mais próximo = o réu.", "medio"),
      mk("'O autor e o réu... aquele apresentou defesa.' 'Aquele' é:", ["o autor", "o réu", "o juiz", "ambos", "indefinido"], 0, "Termo mais distante = o autor.", "medio"),
      mk("Clareza no texto jurídico é:", ["dispensável", "requisito essencial", "opcional", "literária", "estilística"], 1, "Requisito essencial.", "medio"),
      mk("Considere: 'O contrato não foi cumprido.' O problema típico é:", ["acentuação", "ambiguidade quanto a quem descumpriu", "concordância", "regência", "ortografia"], 1, "Ambiguidade referencial.", "dificil"),
      mk("Para evitar ambiguidade, o mais seguro é:", ["usar 'o mesmo' como pronome", "nomear expressamente o referente", "trocar por sinônimo qualquer", "usar 'aquilo'", "omitir o referente"], 1, "Nomear é mais seguro.", "dificil"),
      mk("Marque o uso correto: 'Foram juntados o contrato e a procuração; ___ é mais antigo.':", ["este", "aquele", "esse", "o mesmo", "qual"], 1, "Contrato é o mais distante → 'aquele'.", "dificil"),
    ],
    flashcards: [
      { front: "Este refere-se a?", back: "Termo mais próximo." },
      { front: "Aquele refere-se a?", back: "Termo mais distante." },
      { front: "Esse refere-se a?", back: "Algo já mencionado." },
      { front: "Por que evitar ambiguidade no Direito?", back: "Compromete a validade argumentativa." },
      { front: "Qual é o requisito essencial?", back: "Clareza." },
      { front: "Como evitar ambiguidade na retomada?", back: "Nomear expressamente o referente." },
      { front: "'O autor e o réu; este...' refere-se a quem?", back: "Ao réu (mais próximo)." },
      { front: "'O autor e o réu; aquele...' refere-se a quem?", back: "Ao autor (mais distante)." },
    ],
    revisao: {
      essenciais: [
        "Este = próximo.",
        "Aquele = distante.",
        "Esse = retomada.",
        "Ambiguidade prejudica argumentação.",
        "Clareza é essencial.",
      ],
      evitar: ["confundir este/esse", "deixar pronome ambíguo", "usar 'o mesmo' como pronome pessoal"],
      pegadinhas: ["inverter este e aquele", "esse em vez de este", "referente implícito"],
      fraseFinal: "Próximo é este; distante é aquele; retomada é esse.",
    },
  },
  {
    id: "conectivos",
    numero: 7,
    titulo: "Conectivos e Relações Lógicas",
    keywords: ["portanto", "embora", "contudo"],
    resumo: [
      "Portanto: conclusão. Logo: conclusão.",
      "Contudo, entretanto, porém: oposição.",
      "Pois: explicação ou conclusão.",
      "Embora: concessão. Porque: causa.",
      "Técnica: ler os conectivos primeiro — revelam a estrutura lógica e a coerência argumentativa.",
    ],
    exemplos: [
      { phrase: "O réu confessou; portanto, deve ser condenado.", correct: true, reason: "'Portanto' = conclusão coerente com a premissa." },
      { phrase: "Embora o contrato fosse válido, foi cumprido.", correct: false, reason: "'Embora' indica concessão (oposição esperada). Aqui a conclusão não contraria a premissa.", fix: "Embora o contrato fosse válido, não foi cumprido." },
    ],
    mapa: [
      { tema: "Conclusão", regra: "portanto, logo, pois", exemplo: "premissa → conclusão", pegadinha: "trocar por 'porém'", dica: "fechamento lógico" },
      { tema: "Oposição", regra: "contudo, entretanto, porém", exemplo: "X, contudo Y contrário", pegadinha: "usar em conclusão", dica: "contraste" },
      { tema: "Concessão", regra: "embora", exemplo: "embora chova, sairei", pegadinha: "tratar como causa", dica: "admite + contraria" },
      { tema: "Causa", regra: "porque", exemplo: "não saiu porque chovia", pegadinha: "trocar por 'portanto'", dica: "explica o motivo" },
    ],
    questoes: [
      mk("'Portanto' expressa:", ["oposição", "conclusão", "causa", "concessão", "tempo"], 1, "Conclusão.", "facil"),
      mk("'Embora' expressa:", ["conclusão", "oposição", "concessão", "causa", "modo"], 2, "Concessão.", "facil"),
      mk("'Porque' expressa:", ["causa", "conclusão", "oposição", "concessão", "tempo"], 0, "Causa.", "facil"),
      mk("'Contudo' expressa:", ["causa", "conclusão", "oposição", "concessão", "explicação"], 2, "Oposição.", "medio"),
      mk("'Pois' pode expressar:", ["apenas conclusão", "explicação ou conclusão", "apenas causa", "apenas concessão", "apenas oposição"], 1, "Explicação ou conclusão.", "medio"),
      mk("Qual técnica do PDF para resolver questões?", ["ler do fim para o início", "ler os conectivos primeiro", "contar parágrafos", "buscar acentos", "ignorar conectivos"], 1, "Conectivos revelam a estrutura.", "medio"),
      mk("'Logo' equivale a:", ["porém", "portanto", "porque", "embora", "se'"], 1, "Conclusão.", "medio"),
      mk("'Embora o réu tenha confessado, foi absolvido.' O conectivo:", ["indica causa", "indica concessão e introduz contraste com a expectativa", "indica conclusão", "indica oposição direta", "indica tempo"], 1, "Concessão.", "dificil"),
      mk("Trocar 'portanto' por 'porém' em uma frase:", ["mantém o sentido", "inverte de conclusão para oposição, alterando a lógica", "corrige a frase", "não muda nada", "afeta só estilística"], 1, "Muda a lógica.", "dificil"),
      mk("Em texto jurídico, ler conectivos primeiro ajuda a identificar:", ["acentos", "estrutura lógica e coerência argumentativa", "concordância", "regência", "ortografia"], 1, "Lógica e coerência.", "dificil"),
    ],
    flashcards: [
      { front: "Portanto?", back: "Conclusão." },
      { front: "Embora?", back: "Concessão." },
      { front: "Contudo?", back: "Oposição." },
      { front: "Porque?", back: "Causa." },
      { front: "Pois?", back: "Explicação ou conclusão." },
      { front: "Logo?", back: "Conclusão." },
      { front: "Por que ler conectivos primeiro?", back: "Revelam a estrutura lógica e a coerência." },
      { front: "Trocar 'portanto' por 'porém'...", back: "...inverte conclusão por oposição." },
    ],
    revisao: {
      essenciais: [
        "Portanto/Logo = conclusão.",
        "Contudo/Entretanto/Porém = oposição.",
        "Embora = concessão.",
        "Porque = causa; Pois = explicação/conclusão.",
        "Ler conectivos primeiro.",
      ],
      evitar: ["trocar 'portanto' por 'porém'", "usar 'embora' sem contraste", "ignorar a função do conectivo"],
      pegadinhas: ["conclusão disfarçada de oposição", "'pois' parecendo causa quando é conclusão", "concessão sem contraste"],
      fraseFinal: "Conectivo é bússola lógica do texto.",
    },
  },
  {
    id: "coerencia-argumentativa",
    numero: 8,
    titulo: "Coerência Argumentativa",
    keywords: ["premissa", "conclusão", "contradição"],
    resumo: [
      "A coerência argumentativa exige relação lógica entre afirmação e conclusão.",
      "Contradição argumentativa ocorre quando a conclusão não decorre da premissa.",
      "Exemplo do PDF: 'O réu descumpriu o contrato. Portanto, agiu conforme pactuado.' Há contradição.",
    ],
    exemplos: [
      { phrase: "O réu descumpriu o contrato. Portanto, agiu conforme pactuado.", correct: false, reason: "Contradição: a conclusão é o oposto do que a premissa permite.", fix: "O réu descumpriu o contrato. Portanto, NÃO agiu conforme pactuado." },
    ],
    mapa: [
      { tema: "Coerência argumentativa", regra: "conclusão decorre da premissa", exemplo: "descumpriu → não cumpriu", pegadinha: "conclusão invertida", dica: "teste lógico" },
    ],
    questoes: [
      mk("Coerência argumentativa exige:", ["rimas", "relação lógica entre afirmação e conclusão", "frases longas", "rebuscamento", "concordância apenas"], 1, "Relação lógica.", "facil"),
      mk("'Descumpriu o contrato. Portanto, agiu conforme pactuado.' Há:", ["coerência", "contradição argumentativa", "ambiguidade só", "erro de paralelismo", "erro de concordância"], 1, "Conclusão contraria a premissa.", "facil"),
      mk("A conclusão de um argumento deve:", ["contrariar a premissa", "decorrer logicamente da premissa", "ser surpresa", "ser irrelevante", "ser estética"], 1, "Decorrer da premissa.", "facil"),
      mk("Trocar 'portanto' por 'porém' resolveria a frase do exemplo?", ["sim, totalmente", "parcialmente, porque seguiria havendo problema lógico", "não, e ainda quebraria a coerência", "indiferente", "depende"], 2, "Não resolve sem rever a lógica.", "medio"),
      mk("Contradição argumentativa é típica de:", ["coesão", "coerência", "concordância", "regência", "pontuação"], 1, "Coerência.", "medio"),
      mk("O melhor teste é:", ["contar palavras", "perguntar se a conclusão decorre da premissa", "checar acentos", "checar vírgulas", "checar maiúsculas"], 1, "Teste lógico.", "medio"),
      mk("'A norma foi cumprida. Portanto, é nula.' É:", ["coerente", "incoerente argumentativamente", "ambígua apenas", "erro de regência", "erro de concordância"], 1, "Conclusão não decorre da premissa.", "medio"),
      mk("Como corrigir o exemplo do PDF?", ["mudar a fonte", "ajustar a conclusão para refletir o descumprimento (não agiu conforme)", "remover o ponto", "trocar 'réu' por 'autor'", "remover 'portanto'"], 1, "Corrige a relação lógica.", "dificil"),
      mk("Em coerência argumentativa, o vilão é:", ["a vírgula", "a contradição entre premissa e conclusão", "o adjetivo", "a regência nominal", "o pronome relativo"], 1, "Contradição lógica.", "dificil"),
      mk("O exemplo clássico do PDF envolve qual conectivo mal aplicado?", ["porém", "embora", "portanto", "porque", "pois"], 2, "'Portanto' indica conclusão incoerente ali.", "dificil"),
    ],
    flashcards: [
      { front: "O que é coerência argumentativa?", back: "Relação lógica entre afirmação e conclusão." },
      { front: "Exemplo de contradição argumentativa do PDF?", back: "'Descumpriu o contrato. Portanto, agiu conforme pactuado.'" },
      { front: "Como testar?", back: "Verificar se a conclusão decorre da premissa." },
      { front: "Qual conectivo aparece mal aplicado no exemplo?", back: "'Portanto'." },
      { front: "Correção possível do exemplo?", back: "'Portanto, NÃO agiu conforme pactuado.'" },
      { front: "Contradição argumentativa é defeito de?", back: "Coerência." },
      { front: "Conclusão deve ser?", back: "Decorrência lógica da premissa." },
      { front: "Trocar só o conectivo resolve?", back: "Não; a lógica precisa ser revista." },
    ],
    revisao: {
      essenciais: [
        "Conclusão decorre da premissa.",
        "Contradição = vilã.",
        "Exemplo: descumprir ≠ agir conforme.",
        "Conectivo mal aplicado denuncia.",
        "Teste lógico simples.",
      ],
      evitar: ["conclusão invertida", "uso indevido de 'portanto'", "contradição entre premissa e conclusão"],
      pegadinhas: ["conclusão parece técnica mas é incoerente", "'portanto' em frases contraditórias", "premissa negativa + conclusão positiva"],
      fraseFinal: "Premissa e conclusão precisam dialogar com lógica.",
    },
  },
  {
    id: "clareza-precisao",
    numero: 9,
    titulo: "Clareza e Precisão Terminológica",
    keywords: ["precisão", "vago", "técnico"],
    resumo: [
      "A linguagem jurídica exige precisão.",
      "Expressões ruins (vagas): 'aquilo que entende devido', 'algo correto', 'providências cabíveis' sem especificação.",
      "Expressões adequadas: 'requer a procedência', 'condenação do réu', 'pagamento de indenização', 'tutela provisória'.",
    ],
    exemplos: [
      { phrase: "Requer aquilo que entende devido.", correct: false, reason: "Expressão vaga; não especifica o pedido.", fix: "Requer a procedência do pedido com a condenação do réu ao pagamento de indenização." },
      { phrase: "Requer a tutela provisória.", correct: true, reason: "Expressão técnica e precisa." },
    ],
    mapa: [
      { tema: "Clareza", regra: "precisão técnica", exemplo: "pedido específico", pegadinha: "providências cabíveis", dica: "diga o que quer" },
    ],
    questoes: [
      mk("É expressão vaga, segundo o PDF:", ["requer a procedência", "providências cabíveis", "condenação do réu", "pagamento de indenização", "tutela provisória"], 1, "É vaga.", "facil"),
      mk("É expressão adequada:", ["aquilo que entende devido", "algo correto", "providências cabíveis", "requer a procedência", "coisas necessárias"], 3, "Expressão técnica.", "facil"),
      mk("A linguagem jurídica exige:", ["informalidade", "precisão", "rebuscamento", "regionalismos", "ambiguidade"], 1, "Precisão.", "facil"),
      mk("'Algo correto' é:", ["adequado", "vago", "técnico", "preciso", "técnico-preciso"], 1, "Vago.", "medio"),
      mk("'Condenação do réu' é:", ["vago", "preciso", "ambíguo", "rebuscado", "metafórico"], 1, "Preciso.", "medio"),
      mk("Por que evitar termos vagos?", ["porque são bonitos", "porque prejudicam a precisão e o pedido", "porque são curtos", "porque são técnicos", "porque são modernos"], 1, "Vagueza prejudica precisão.", "medio"),
      mk("'Tutela provisória' é:", ["informal", "expressão técnica adequada", "vaga", "ambígua", "redundante"], 1, "Técnica.", "medio"),
      mk("Marque a opção totalmente vaga:", ["pagamento de indenização", "aquilo que entende devido", "tutela provisória", "condenação do réu", "procedência do pedido"], 1, "Vaga.", "dificil"),
      mk("A precisão terminológica relaciona-se diretamente com:", ["coesão", "clareza e técnica", "rebuscamento", "informalidade", "concordância"], 1, "Clareza e técnica.", "dificil"),
      mk("Reescrita correta de 'providências cabíveis':", ["mantém como está", "'requer a tutela provisória de urgência para...' (especificar)", "providencia algo", "providência adequada", "tomar atitudes"], 1, "Especificar é o caminho.", "dificil"),
    ],
    flashcards: [
      { front: "Expressão vaga do PDF?", back: "'Providências cabíveis' sem especificação." },
      { front: "Expressão adequada do PDF?", back: "'Requer a procedência' / 'condenação do réu'." },
      { front: "A linguagem jurídica exige?", back: "Precisão." },
      { front: "Problema de 'algo correto'?", back: "Vagueza." },
      { front: "'Tutela provisória' é?", back: "Expressão técnica adequada." },
      { front: "Por que evitar termos vagos?", back: "Prejudicam clareza e precisão." },
      { front: "Cite 1 expressão adequada.", back: "Pagamento de indenização." },
      { front: "Cite 1 expressão vaga.", back: "Aquilo que entende devido." },
    ],
    revisao: {
      essenciais: [
        "Precisão é regra.",
        "Vagas: 'algo correto', 'providências cabíveis'.",
        "Adequadas: 'procedência', 'condenação', 'tutela provisória'.",
        "Linguagem técnica especifica.",
        "Clareza > beleza.",
      ],
      evitar: ["expressões vagas", "pedidos genéricos", "termos ornamentais"],
      pegadinhas: ["'providências cabíveis' parece técnica, mas é vaga", "'algo' como palavra-coringa", "rebuscado ≠ preciso"],
      fraseFinal: "Diga exatamente o que quer, com termo técnico.",
    },
  },
  {
    id: "paralelismo",
    numero: 10,
    titulo: "Paralelismo Sintático",
    keywords: ["mesma estrutura", "substantivo", "verbo"],
    resumo: [
      "Os elementos da frase devem possuir a mesma estrutura sintática.",
      "Correto: 'Requer a condenação do réu e o pagamento de indenização.' (substantivo + substantivo).",
      "Inadequado: 'Requer a condenação do réu e pagar indenização.' (substantivo + verbo).",
    ],
    exemplos: [
      { phrase: "Requer a condenação do réu e o pagamento de indenização.", correct: true, reason: "Paralelismo: substantivo + substantivo." },
      { phrase: "Requer a condenação do réu e pagar indenização.", correct: false, reason: "Quebra do paralelismo: mistura substantivo e verbo.", fix: "Requer a condenação do réu e o pagamento de indenização." },
    ],
    mapa: [
      { tema: "Paralelismo", regra: "mesma estrutura", exemplo: "subst + subst", pegadinha: "subst + verbo", dica: "espelhe a estrutura" },
    ],
    questoes: [
      mk("Paralelismo sintático exige:", ["estruturas distintas", "mesma estrutura entre elementos coordenados", "rimas", "ordem alfabética", "concordância nominal apenas"], 1, "Mesma estrutura.", "facil"),
      mk("Está correto:", ["Requer a condenação e pagar.", "Requer a condenação e o pagamento.", "Requer condenar e o pagamento.", "Requer condenar e pagamento.", "Requer condenado e pagar."], 1, "Subst + subst.", "facil"),
      mk("Inadequado:", ["a condenação do réu e o pagamento", "condenar o réu e pagar a indenização", "a condenação do réu e pagar indenização", "condenar e pagar", "as duas medidas"], 2, "Mistura substantivo e verbo.", "facil"),
      mk("Quebra de paralelismo é defeito de:", ["pontuação", "sintaxe", "ortografia", "acentuação", "fonologia"], 1, "Sintaxe.", "medio"),
      mk("Correto: 'É necessário ler, estudar e ___ atento.':", ["ficando", "ficar", "fica", "fique", "ficaria"], 1, "Manter infinitivos em série.", "medio"),
      mk("Correto: 'O candidato deve ser pontual e ___.':", ["responsabilidade", "ser responsável", "responsável", "responsabiliza-se", "responsabilizando"], 2, "Adjetivo + adjetivo.", "medio"),
      mk("Quando se coordena dois itens, eles devem:", ["ter estruturas diferentes", "ter estrutura semelhante", "ser de classes opostas", "ser sinônimos", "ser antônimos"], 1, "Mesma estrutura.", "medio"),
      mk("Em 'Requer a condenação do réu e o pagamento de indenização.', há:", ["quebra de paralelismo", "paralelismo correto", "ambiguidade", "incoerência", "erro de regência"], 1, "Paralelismo correto.", "dificil"),
      mk("Em 'Requer a condenação do réu e pagar indenização.', o problema é:", ["concordância", "regência", "quebra de paralelismo sintático", "ambiguidade", "pontuação"], 2, "Paralelismo.", "dificil"),
      mk("Para corrigir 'É necessário ler e atenção':", ["É necessário ler e atento", "É necessário leitura e atenção", "É necessário ler e atendendo", "É necessário ler e atender", "É necessário lendo e atenção"], 1, "Substantivo + substantivo.", "dificil"),
    ],
    flashcards: [
      { front: "Paralelismo é?", back: "Manter mesma estrutura sintática entre elementos coordenados." },
      { front: "Exemplo correto do PDF?", back: "'Requer a condenação do réu e o pagamento de indenização.'" },
      { front: "Exemplo inadequado do PDF?", back: "'Requer a condenação do réu e pagar indenização.'" },
      { front: "Por que o inadequado erra?", back: "Mistura substantivo (condenação) com verbo (pagar)." },
      { front: "Defeito é de?", back: "Sintaxe." },
      { front: "Como corrigir?", back: "Igualar as estruturas (subst + subst ou verbo + verbo)." },
      { front: "Boa dica?", back: "Espelhar a estrutura dos itens." },
      { front: "Adjetivo deve coordenar com?", back: "Outro adjetivo." },
    ],
    revisao: {
      essenciais: [
        "Mesma estrutura entre coordenados.",
        "Subst + subst ou verbo + verbo.",
        "Exemplo certo do PDF.",
        "Exemplo errado do PDF.",
        "Defeito de sintaxe.",
      ],
      evitar: ["substantivo + verbo", "infinitivo + gerúndio", "adjetivo + substantivo"],
      pegadinhas: ["frases longas com coordenação desigual", "verbo entrando no lugar de substantivo", "paralelismo só semântico"],
      fraseFinal: "Coordenou? Espelhe a estrutura.",
    },
  },
  {
    id: "erros-gramaticais",
    numero: 11,
    titulo: "Principais Erros Gramaticais Cobrados",
    keywords: ["haver", "fazer", "onde"],
    resumo: [
      "HAVER no sentido de existir é IMPESSOAL. Correto: 'Havia muitos vícios'. Errado: 'Haviam muitos vícios'.",
      "FAZER indicando tempo também é IMPESSOAL. Correto: 'Faz dois anos'. Errado: 'Fazem dois anos'.",
      "HAJA VISTA: forma tradicional aceita, sem concordância obrigatória.",
      "ONDE: só para lugar físico. Errado: 'A sentença onde o juiz analisou...'. Correto: 'A sentença em que o juiz analisou...'.",
      "O MESMO: evitar como pronome pessoal. Prefira 'ele', 'o réu', 'a parte'.",
    ],
    exemplos: [
      { phrase: "Havia muitos vícios.", correct: true, reason: "Haver = existir é impessoal: fica no singular." },
      { phrase: "Haviam muitos vícios.", correct: false, reason: "Haver impessoal não flexiona.", fix: "Havia muitos vícios." },
      { phrase: "Faz dois anos.", correct: true, reason: "Fazer (tempo) é impessoal." },
      { phrase: "Fazem dois anos.", correct: false, reason: "Fazer impessoal não flexiona.", fix: "Faz dois anos." },
      { phrase: "A sentença onde o juiz analisou...", correct: false, reason: "'Onde' só para lugar físico.", fix: "A sentença em que o juiz analisou..." },
    ],
    mapa: [
      { tema: "Haver = existir", regra: "impessoal", exemplo: "Havia vícios", pegadinha: "Haviam vícios", dica: "sempre singular" },
      { tema: "Fazer = tempo", regra: "impessoal", exemplo: "Faz dois anos", pegadinha: "Fazem dois anos", dica: "sempre singular" },
      { tema: "Haja vista", regra: "forma tradicional", exemplo: "haja vista os autos", pegadinha: "exigir concordância", dica: "sem concordância obrigatória" },
      { tema: "Onde", regra: "lugar físico", exemplo: "cidade onde mora", pegadinha: "lei onde se prevê", dica: "use 'em que'" },
      { tema: "O mesmo", regra: "evitar como pronome", exemplo: "o réu", pegadinha: "o mesmo causou prejuízo", dica: "prefira nominal" },
    ],
    questoes: [
      mk("Correto:", ["Haviam muitos vícios.", "Havia muitos vícios.", "Houveram muitos vícios.", "Havemos vícios.", "Há vícios fazem 3 anos."], 1, "Haver = existir é impessoal.", "facil"),
      mk("Correto:", ["Fazem dois anos.", "Faz dois anos.", "Fazemos dois anos.", "Fazia dois anos hoje.", "Fazem 24 horas."], 1, "Fazer = tempo é impessoal.", "facil"),
      mk("'Onde' é adequado para:", ["leis", "ações judiciais", "lugar físico", "tempo", "modo"], 2, "Só lugar físico.", "facil"),
      mk("Substitua corretamente: 'A sentença onde o juiz analisou...':", ["a sentença que o juiz analisou", "a sentença em que o juiz analisou", "a sentença a qual analisou", "a sentença sobre que analisou", "a sentença donde analisou"], 1, "Use 'em que'.", "medio"),
      mk("'O mesmo causou prejuízo' deve virar:", ["o ele causou", "o réu (ou ele) causou prejuízo", "manter como está", "a parte mesmo causou", "o senhor mesmo causou"], 1, "Evitar 'o mesmo' como pronome.", "medio"),
      mk("'Haja vista' tem concordância obrigatória?", ["sim, sempre", "não, é forma tradicional aceita", "só no plural", "só no feminino", "só com sujeito posposto"], 1, "Sem concordância obrigatória.", "medio"),
      mk("Errado:", ["Havia provas suficientes.", "Faz dois anos do fato.", "Fazem dois anos do fato.", "Há provas suficientes.", "Houve provas suficientes."], 2, "Fazer (tempo) é impessoal.", "medio"),
      mk("'Haviam' só é admitido quando:", ["existir", "auxiliar de tempo composto", "tempo", "lugar", "nunca"], 1, "Como auxiliar pode flexionar; impessoal não.", "dificil"),
      mk("Marque a opção correta no padrão jurídico:", ["A sentença onde o juiz analisou...", "Haviam vários vícios no contrato.", "Faz três anos do contrato e havia vícios.", "Fazem três anos e haviam vícios.", "O mesmo apresentou defesa."], 2, "Faz/havia no singular.", "dificil"),
      mk("Reescritura correta para 'O contrato onde se prevê...':", ["o contrato onde prevê", "o contrato em que se prevê", "o contrato aonde prevê", "o contrato no qual onde prevê", "o contrato cujo onde prevê"], 1, "Use 'em que'.", "dificil"),
    ],
    flashcards: [
      { front: "Haver = existir?", back: "Impessoal: fica no singular. 'Havia vícios'." },
      { front: "Errado: 'Haviam muitos vícios.' Por quê?", back: "Haver impessoal não flexiona." },
      { front: "Fazer indicando tempo?", back: "Impessoal. 'Faz dois anos'." },
      { front: "Onde é para?", back: "Lugar físico apenas." },
      { front: "Substituto de 'onde' em texto não-locativo?", back: "'Em que'." },
      { front: "Haja vista tem concordância obrigatória?", back: "Não, forma tradicional aceita." },
      { front: "Como evitar 'o mesmo'?", back: "Usar 'ele', 'o réu', 'a parte'." },
      { front: "'A sentença onde o juiz analisou...' Correção?", back: "'A sentença em que o juiz analisou...'" },
    ],
    revisao: {
      essenciais: [
        "Haver (existir) e fazer (tempo) = impessoais.",
        "Onde = lugar físico.",
        "Haja vista sem concordância obrigatória.",
        "Evitar 'o mesmo' como pronome.",
        "Prefira nomeação clara.",
      ],
      evitar: ["'haviam' impessoal", "'fazem dois anos'", "'onde' para coisa/abstrato"],
      pegadinhas: ["confundir haver auxiliar com impessoal", "trocar 'em que' por 'onde'", "haja vistos no plural"],
      fraseFinal: "Haver/fazer impessoais ficam no singular; 'onde' é lugar.",
    },
  },
  {
    id: "pontuacao",
    numero: 12,
    titulo: "Pontuação no Texto Jurídico",
    keywords: ["vírgula", "intercalada", "sujeito-verbo"],
    resumo: [
      "Orações intercaladas devem ser isoladas por vírgulas. Ex.: 'O juiz, ao analisar o caso, verificou...'.",
      "NÃO separar sujeito do verbo por vírgula.",
      "NÃO separar verbo do complemento por vírgula.",
    ],
    exemplos: [
      { phrase: "O juiz, ao analisar o caso, verificou...", correct: true, reason: "Oração intercalada isolada por vírgulas." },
      { phrase: "O juiz, verificou o caso.", correct: false, reason: "Vírgula separando sujeito do verbo.", fix: "O juiz verificou o caso." },
      { phrase: "O juiz analisou, o caso.", correct: false, reason: "Vírgula separando verbo do complemento.", fix: "O juiz analisou o caso." },
    ],
    mapa: [
      { tema: "Pontuação", regra: "intercaladas entre vírgulas", exemplo: "O juiz, ao analisar..., verificou", pegadinha: "separar sujeito/verbo", dica: "não separe núcleos" },
    ],
    questoes: [
      mk("Orações intercaladas devem:", ["ficar sem vírgula", "ser isoladas por vírgulas", "vir entre travessões só", "ficar entre aspas", "ficar entre parênteses obrigatórios"], 1, "Isoladas por vírgulas.", "facil"),
      mk("Errado:", ["O juiz, ao analisar o caso, verificou...", "O juiz verificou o caso.", "O juiz, verificou o caso.", "O juiz analisou o caso.", "O juiz, ao analisar o caso, decidiu."], 2, "Vírgula entre sujeito e verbo.", "facil"),
      mk("Errado:", ["O juiz analisou o caso.", "O juiz analisou, o caso.", "O juiz analisou cuidadosamente o caso.", "O juiz analisou tudo.", "O juiz analisou o caso ontem."], 1, "Vírgula entre verbo e complemento.", "facil"),
      mk("Correto: 'O juiz ___ ao analisar o caso ___ verificou...':", [", - ", " - ,", ", - ,", "- - ", "- - ,"], 2, "Isoladas por vírgulas dos dois lados.", "medio"),
      mk("Vírgula entre sujeito e verbo é:", ["facultativa", "obrigatória", "proibida", "regional", "exigida no plural"], 2, "Proibida.", "medio"),
      mk("Vírgula entre verbo e complemento é:", ["permitida", "proibida", "estilística", "obrigatória", "indiferente"], 1, "Proibida.", "medio"),
      mk("Marque o uso correto:", ["A parte, apresentou defesa.", "A parte apresentou, defesa.", "A parte, ao ser intimada, apresentou defesa.", "A parte ao ser intimada apresentou defesa.", "A parte apresentou defesa,"], 2, "Intercalada isolada.", "medio"),
      mk("Em 'O réu, em virtude da intimação, compareceu', a vírgula:", ["separa sujeito do verbo", "isola oração intercalada", "separa verbo do complemento", "é desnecessária", "é proibida"], 1, "Intercalada.", "dificil"),
      mk("Reescrita correta de 'O autor, requereu a tutela.':", ["mantém como está", "O autor requereu a tutela.", "O autor; requereu a tutela.", "O autor: requereu a tutela.", "O autor — requereu a tutela."], 1, "Remover vírgula entre sujeito e verbo.", "dificil"),
      mk("Reescrita correta de 'O juiz proferiu, a sentença ontem.':", ["O juiz proferiu a sentença ontem.", "O juiz, proferiu a sentença ontem.", "O juiz proferiu a sentença, ontem", "O juiz; proferiu a sentença ontem.", "O juiz : proferiu a sentença"], 0, "Remover vírgula entre verbo e complemento.", "dificil"),
    ],
    flashcards: [
      { front: "Orações intercaladas?", back: "Isoladas por vírgulas." },
      { front: "Vírgula entre sujeito e verbo?", back: "Proibida." },
      { front: "Vírgula entre verbo e complemento?", back: "Proibida." },
      { front: "Exemplo do PDF?", back: "'O juiz, ao analisar o caso, verificou...'" },
      { front: "'O juiz, verificou o caso.' Erro?", back: "Vírgula entre sujeito e verbo." },
      { front: "'O juiz analisou, o caso.' Erro?", back: "Vírgula entre verbo e complemento." },
      { front: "Quando usar vírgula?", back: "Para isolar elementos acessórios e intercalados." },
      { front: "Regra de ouro?", back: "Não fragmentar os núcleos." },
    ],
    revisao: {
      essenciais: [
        "Intercaladas → vírgulas.",
        "Sujeito-verbo: sem vírgula.",
        "Verbo-complemento: sem vírgula.",
        "Ex.: 'O juiz, ao analisar..., verificou'.",
        "Vírgula isola, não fragmenta.",
      ],
      evitar: ["fragmentar o núcleo", "vírgulas decorativas", "intercaladas sem vírgula de fechamento"],
      pegadinhas: ["vírgula 'estética' antes do verbo", "esquecer a 2ª vírgula da intercalada", "vírgula antes do objeto"],
      fraseFinal: "Vírgula isola; nunca separa sujeito do verbo nem verbo do complemento.",
    },
  },
  {
    id: "logica-juridica",
    numero: 13,
    titulo: "Interpretação e Lógica Jurídica",
    keywords: ["controle", "analogia", "integração"],
    resumo: [
      "Controle difuso e concentrado: a questão exige comparação, identificação de contraste e interpretação relacional.",
      "Analogia e princípios gerais: a banca explora diferença funcional, carga valorativa e integração normativa.",
    ],
    exemplos: [
      { phrase: "Controle difuso ↔ controle concentrado: comparar e identificar contrastes.", correct: true, reason: "Exige interpretação relacional." },
    ],
    mapa: [
      { tema: "Controle difuso/concentrado", regra: "comparar e contrastar", exemplo: "STF vs juiz singular", pegadinha: "tratar como sinônimos", dica: "interpretação relacional" },
      { tema: "Analogia/princípios", regra: "integração normativa", exemplo: "preenche lacunas", pegadinha: "ignorar carga valorativa", dica: "diferença funcional" },
    ],
    questoes: [
      mk("Controle difuso e concentrado exigem:", ["memorização literal apenas", "comparação e interpretação relacional", "ignorar a CF", "interpretação só literal", "rebuscamento"], 1, "Comparação e relação.", "facil"),
      mk("Analogia e princípios gerais relacionam-se com:", ["criação livre de leis", "integração normativa", "interpretação literal", "decisão sem fundamentação", "ambiguidade"], 1, "Integração normativa.", "facil"),
      mk("A banca explora, nesse tópico:", ["acentuação", "diferença funcional, carga valorativa e integração", "ortografia", "concordância nominal", "regência"], 1, "Exatamente esses pontos.", "facil"),
      mk("'Comparação + contraste + interpretação relacional' relaciona-se a:", ["controle de constitucionalidade", "concordância", "regência", "ortografia", "pontuação"], 0, "Controle de constitucionalidade.", "medio"),
      mk("Integração normativa serve para:", ["criar nova lei", "preencher lacunas com analogia e princípios", "revogar leis", "interpretar literalmente", "ignorar a CF"], 1, "Integração.", "medio"),
      mk("Carga valorativa aparece em:", ["princípios gerais e analogia", "ortografia", "acentuação", "concordância", "pontuação"], 0, "Princípios.", "medio"),
      mk("Interpretação relacional exige:", ["isolamento", "comparação entre normas e institutos", "rebuscamento", "ambiguidade", "informalidade"], 1, "Comparação.", "medio"),
      mk("Confundir controle difuso e concentrado é erro de:", ["acentuação", "interpretação relacional", "regência", "ortografia", "pontuação"], 1, "Interpretação relacional.", "dificil"),
      mk("Quando se usa analogia?", ["sempre", "apenas com lei expressa", "para integrar normas diante de lacunas", "para revogar", "para criar tributo"], 2, "Integração normativa.", "dificil"),
      mk("Comparar dois institutos exige observar:", ["apenas semelhanças", "diferenças funcionais e carga valorativa", "apenas datas", "apenas autores", "apenas conclusões"], 1, "Conforme o PDF.", "dificil"),
    ],
    flashcards: [
      { front: "Controle difuso e concentrado exige?", back: "Comparação e interpretação relacional." },
      { front: "Analogia/princípios fazem?", back: "Integração normativa." },
      { front: "O que a banca explora?", back: "Diferença funcional, carga valorativa e integração." },
      { front: "Interpretação relacional é?", back: "Comparar e contrastar institutos/normas." },
      { front: "Para que serve analogia?", back: "Preencher lacunas." },
      { front: "Princípios gerais têm?", back: "Carga valorativa relevante." },
      { front: "Erro típico do tópico?", back: "Tratar institutos distintos como sinônimos." },
      { front: "Foco do estudo?", back: "Diferença funcional entre institutos." },
    ],
    revisao: {
      essenciais: [
        "Difuso × concentrado: comparar.",
        "Analogia/princípios: integração.",
        "Diferença funcional importa.",
        "Carga valorativa importa.",
        "Interpretação relacional é a chave.",
      ],
      evitar: ["confundir institutos", "ignorar valor", "leitura isolada"],
      pegadinhas: ["sinonimizar difuso e concentrado", "achar analogia como criação", "esquecer integração"],
      fraseFinal: "Compare, contraste e integre.",
    },
  },
  {
    id: "lembretes",
    numero: 14,
    titulo: "Lembretes Importantes",
    keywords: ["regra de ouro", "evitar", "técnica"],
    resumo: [
      "Regra de ouro: clareza + lógica + objetividade + técnica.",
      "Evite: frases excessivamente longas, ambiguidades, rebuscamento inútil, pronomes vagos, repetição ilógica e conectivos inadequados.",
    ],
    exemplos: [
      { phrase: "Texto claro, lógico, objetivo e técnico.", correct: true, reason: "Aplica a regra de ouro." },
      { phrase: "Frase longa, ambígua, rebuscada, com pronomes vagos.", correct: false, reason: "Viola a regra de ouro.", fix: "Reescrever com clareza, objetividade e técnica." },
    ],
    mapa: [
      { tema: "Regra de ouro", regra: "clareza+lógica+objetividade+técnica", exemplo: "petição enxuta", pegadinha: "rebuscamento", dica: "menos é mais" },
    ],
    questoes: [
      mk("A regra de ouro é:", ["criatividade", "clareza + lógica + objetividade + técnica", "rebuscamento", "ambiguidade", "informalidade"], 1, "É a regra de ouro do PDF.", "facil"),
      mk("Não se deve usar:", ["objetividade", "rebuscamento inútil", "técnica", "clareza", "lógica"], 1, "Evitar.", "facil"),
      mk("Frases longas em excesso:", ["ajudam", "prejudicam clareza", "são neutras", "são exigidas", "são técnicas"], 1, "Prejudicam.", "facil"),
      mk("Conectivos inadequados:", ["devem ser evitados", "devem ser preferidos", "são neutros", "são facultativos", "são estilísticos"], 0, "Evitar.", "medio"),
      mk("Ambiguidade:", ["é desejável", "deve ser evitada", "é neutra", "é exigida", "é técnica"], 1, "Evitar.", "medio"),
      mk("Pronomes vagos:", ["aumentam clareza", "geram ambiguidade", "ajudam a fundamentar", "são preferidos", "são neutros"], 1, "Geram ambiguidade.", "medio"),
      mk("Repetição ilógica:", ["é estilística", "deve ser evitada", "exigida", "neutra", "técnica"], 1, "Evitar.", "medio"),
      mk("Texto jurídico ideal combina:", ["clareza, técnica, objetividade e lógica", "rebuscamento e ambiguidade", "regionalismo e gíria", "informalidade e improviso", "estética e literatura"], 0, "Regra de ouro.", "dificil"),
      mk("'Tomar as providências cabíveis' é exemplo de:", ["clareza", "vagueza/pronome vago", "técnica", "objetividade", "lógica"], 1, "Vagueza.", "dificil"),
      mk("Evitar 'o mesmo' está relacionado a:", ["clareza e precisão", "estética", "fonologia", "morfologia exclusiva", "concordância apenas"], 0, "Clareza e precisão.", "dificil"),
    ],
    flashcards: [
      { front: "Regra de ouro?", back: "Clareza + lógica + objetividade + técnica." },
      { front: "Evitar?", back: "Frases longas, ambiguidades, rebuscamento, pronomes vagos, repetição ilógica, conectivos inadequados." },
      { front: "Frases longas em excesso?", back: "Prejudicam clareza." },
      { front: "Pronomes vagos?", back: "Geram ambiguidade." },
      { front: "Conectivos inadequados?", back: "Quebram a lógica." },
      { front: "Repetição ilógica?", back: "Polui o texto." },
      { front: "Texto jurídico ideal?", back: "Claro, lógico, objetivo e técnico." },
      { front: "Vagueza prejudica?", back: "Clareza e precisão." },
    ],
    revisao: {
      essenciais: [
        "Clareza + lógica + objetividade + técnica.",
        "Evitar frases longas.",
        "Evitar ambiguidade e rebuscamento.",
        "Evitar pronomes vagos.",
        "Evitar conectivos inadequados.",
      ],
      evitar: ["rebuscamento", "ambiguidade", "pronomes vagos"],
      pegadinhas: ["confundir técnico com rebuscado", "achar que longo é técnico", "usar 'providências cabíveis' como precisão"],
      fraseFinal: "Regra de ouro: claro, lógico, objetivo e técnico.",
    },
  },
];

// 30 questões mistas para o simulado geral (todas baseadas no PDF).
export const SIMULADO: Question[] = [
  { ...TOPICS[0].questoes[1], topicId: TOPICS[0].id },
  { ...TOPICS[0].questoes[5], topicId: TOPICS[0].id },
  { ...TOPICS[0].questoes[2], topicId: TOPICS[0].id },
  { ...TOPICS[1].questoes[0], topicId: TOPICS[1].id },
  { ...TOPICS[1].questoes[4], topicId: TOPICS[1].id },
  { ...TOPICS[1].questoes[8], topicId: TOPICS[1].id },
  { ...TOPICS[2].questoes[1], topicId: TOPICS[2].id },
  { ...TOPICS[2].questoes[3], topicId: TOPICS[2].id },
  { ...TOPICS[2].questoes[7], topicId: TOPICS[2].id },
  { ...TOPICS[3].questoes[1], topicId: TOPICS[3].id },
  { ...TOPICS[3].questoes[7], topicId: TOPICS[3].id },
  { ...TOPICS[4].questoes[0], topicId: TOPICS[4].id },
  { ...TOPICS[4].questoes[3], topicId: TOPICS[4].id },
  { ...TOPICS[5].questoes[0], topicId: TOPICS[5].id },
  { ...TOPICS[5].questoes[3], topicId: TOPICS[5].id },
  { ...TOPICS[5].questoes[9], topicId: TOPICS[5].id },
  { ...TOPICS[6].questoes[1], topicId: TOPICS[6].id },
  { ...TOPICS[6].questoes[5], topicId: TOPICS[6].id },
  { ...TOPICS[6].questoes[8], topicId: TOPICS[6].id },
  { ...TOPICS[7].questoes[1], topicId: TOPICS[7].id },
  { ...TOPICS[7].questoes[7], topicId: TOPICS[7].id },
  { ...TOPICS[8].questoes[0], topicId: TOPICS[8].id },
  { ...TOPICS[8].questoes[1], topicId: TOPICS[8].id },
  { ...TOPICS[9].questoes[1], topicId: TOPICS[9].id },
  { ...TOPICS[9].questoes[8], topicId: TOPICS[9].id },
  { ...TOPICS[10].questoes[0], topicId: TOPICS[10].id },
  { ...TOPICS[10].questoes[1], topicId: TOPICS[10].id },
  { ...TOPICS[10].questoes[3], topicId: TOPICS[10].id },
  { ...TOPICS[11].questoes[1], topicId: TOPICS[11].id },
  { ...TOPICS[11].questoes[8], topicId: TOPICS[11].id },
];

export const REVISAO_FINAL = {
  resumo: [
    "Português jurídico é modalidade técnica: clareza, precisão, coerência, objetividade, técnica e adequação.",
    "CF/88, art. 93, IX e CPC, art. 489, §1º: exigem fundamentação racional.",
    "Método em 5 passos: tema → leitura → incoerências → eliminar extremos → clareza/lógica.",
    "Interpretação: literal (não absoluta), sistemática, teleológica, conforme a CF.",
    "Coerência = lógica interna; Coesão = ligação (conectivos, pronomes, retomadas).",
    "Este/Aquele/Esse: próximo, distante, retomada.",
    "Conectivos: portanto/logo (conclusão), contudo/entretanto/porém (oposição), pois (explicação/conclusão), embora (concessão), porque (causa).",
    "Paralelismo: mesma estrutura sintática.",
    "Haver (existir) e fazer (tempo) são impessoais.",
    "Onde: só lugar físico. Use 'em que'.",
    "Evite 'o mesmo' como pronome.",
    "Pontuação: isolar intercaladas; nunca separar sujeito-verbo nem verbo-complemento.",
    "Regra de ouro: clareza + lógica + objetividade + técnica.",
  ],
  conectivos: [
    { c: "Portanto / Logo", s: "conclusão" },
    { c: "Contudo / Entretanto / Porém", s: "oposição" },
    { c: "Pois", s: "explicação/conclusão" },
    { c: "Embora", s: "concessão" },
    { c: "Porque", s: "causa" },
  ],
  erros: [
    "Haviam muitos vícios → Havia muitos vícios.",
    "Fazem dois anos → Faz dois anos.",
    "A sentença onde o juiz analisou → A sentença em que o juiz analisou.",
    "O mesmo causou prejuízo → O réu (ou ele) causou prejuízo.",
    "O juiz, verificou o caso → O juiz verificou o caso.",
  ],
  perguntas: [
    { q: "Português jurídico é modalidade...", a: "técnica da língua portuguesa." },
    { q: "Art. 93, IX, CF exige...", a: "fundamentação das decisões." },
    { q: "Art. 489, §1º, CPC exige...", a: "fundamentação racional." },
    { q: "Coerência é...", a: "lógica interna do texto." },
    { q: "Coesão é...", a: "ligação entre as partes do texto." },
    { q: "Este refere-se a...", a: "termo mais próximo." },
    { q: "Aquele refere-se a...", a: "termo mais distante." },
    { q: "Esse refere-se a...", a: "algo já mencionado." },
    { q: "Portanto indica...", a: "conclusão." },
    { q: "Embora indica...", a: "concessão." },
    { q: "Contudo indica...", a: "oposição." },
    { q: "Porque indica...", a: "causa." },
    { q: "Paralelismo exige...", a: "mesma estrutura sintática." },
    { q: "Haver existir é...", a: "impessoal: 'Havia vícios'." },
    { q: "Fazer tempo é...", a: "impessoal: 'Faz dois anos'." },
    { q: "Haja vista...", a: "forma tradicional, sem concordância obrigatória." },
    { q: "'Onde' serve para...", a: "lugar físico apenas." },
    { q: "Substituto de 'onde' não-locativo?", a: "'Em que'." },
    { q: "'O mesmo' como pronome?", a: "Evitar; use ele/o réu/a parte." },
    { q: "Regra de ouro?", a: "Clareza + lógica + objetividade + técnica." },
  ],
};
