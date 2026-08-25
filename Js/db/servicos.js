const servicos = {
    "01.01": {
        "Codigo": "01.01",
        "Descricao": "Análise e desenvolvimento de sistemas."
    },
    "01.02": {
        "Codigo": "01.02",
        "Descricao": "Programação."
    },
    "01.03": {
        "Codigo": "01.03",
        "Descricao": "Processamento, armazenamento ou hospedagem de dados, textos, imagens, vídeos, páginas eletrônicas, aplicativos e sistemas de informação, entre outros formatos, e congêneres. (Redação dada pela Lei Complementar nº 157, de 2016)"
    },
    "01.04": {
        "Codigo": "01.04",
        "Descricao": "Elaboração de programas de computadores, inclusive de jogos eletrônicos, independentemente da arquitetura construtiva da máquina em que o programa será executado, incluindo tablets, smartphones e congêneres. (Redação dada pela Lei Complementar nº 157, de 2016)"
    },
    "01.05": {
        "Codigo": "01.05",
        "Descricao": "Licenciamento ou cessão de direito de uso de programas de computação."
    },
    "01.06": {
        "Codigo": "01.06",
        "Descricao": "Assessoria e consultoria em informática."
    },
    "01.07": {
        "Codigo": "01.07",
        "Descricao": "Suporte técnico em informática, inclusive instalação, configuração e manutenção de programas de computação e bancos de dados."
    },
    "01.08": {
        "Codigo": "01.08",
        "Descricao": "Planejamento, confecção, manutenção e atualização de páginas eletrônicas."
    },
    "01.09": {
        "Codigo": "01.09",
        "Descricao": "Disponibilização, sem cessão definitiva, de conteúdos de áudio, vídeo, imagem e texto por meio da internet, respeitada a imunidade de livros, jornais e periódicos (exceto a distribuição de conteúdos pelas prestadoras de Serviço de Acesso Condicionado, de que trata a Lei no 12.485, de 12 de setembro de 2011, sujeita ao ICMS).  (Incluído pela Lei Complementar nº 157, de 2016)"
    },
    "02.01": {
        "Codigo": "02.01",
        "Descricao": "Serviços de pesquisas e desenvolvimento de qualquer natureza."
    },
    "03.01": {
        "Codigo": "03.01",
        "Descricao": "Cessão de direito de uso de marcas e de sinais de propaganda."
    },
    "03.02": {
        "Codigo": "03.02",
        "Descricao": "Exploração de salões de festas, centro de convenções, escritórios virtuais, stands, quadras esportivas, estádios, ginásios, auditórios, casas de espetáculos, parques de diversões, canchas e congêneres, para realização de eventos ou negócios de qualquer natureza."
    },
    "03.03": {
        "Codigo": "03.03",
        "Descricao": "Locação, sublocação, arrendamento, direito de passagem ou permissão de uso, compartilhado ou não, de ferrovia, rodovia, postes, cabos, dutos e condutos de qualquer natureza."
    },
    "03.04": {
        "Codigo": "03.04",
        "Descricao": "Cessão de andaimes, palcos, coberturas e outras estruturas de uso temporário."
    },
    "04.01": {
        "Codigo": "04.01",
        "Descricao": "Medicina e biomedicina."
    },
    "04.02": {
        "Codigo": "04.02",
        "Descricao": "Análises clínicas, patologia, eletricidade médica, radioterapia, quimioterapia, ultra-sonografia, ressonância magnética, radiologia, tomografia e congêneres."
    },
    "04.03": {
        "Codigo": "04.03",
        "Descricao": "Hospitais, clínicas, laboratórios, sanatórios, manicômios, casas de saúde, prontos-socorros, ambulatórios e congêneres."
    },
    "04.04": {
        "Codigo": "04.04",
        "Descricao": "Instrumentação cirúrgica."
    },
    "04.05": {
        "Codigo": "04.05",
        "Descricao": "Acupuntura."
    },
    "04.06": {
        "Codigo": "04.06",
        "Descricao": "Enfermagem, inclusive serviços auxiliares."
    },
    "04.07": {
        "Codigo": "04.07",
        "Descricao": "Serviços farmacêuticos."
    },
    "04.08": {
        "Codigo": "04.08",
        "Descricao": "Terapia ocupacional, fisioterapia e fonoaudiologia."
    },
    "04.09": {
        "Codigo": "04.09",
        "Descricao": "Terapias de qualquer espécie destinadas ao tratamento físico, orgânico e mental."
    },
    "04.10": {
        "Codigo": "04.10",
        "Descricao": "Nutrição."
    },
    "04.11": {
        "Codigo": "04.11",
        "Descricao": "Obstetrícia."
    },
    "04.12": {
        "Codigo": "04.12",
        "Descricao": "Odontologia."
    },
    "04.13": {
        "Codigo": "04.13",
        "Descricao": "Ortóptica."
    },
    "04.14": {
        "Codigo": "04.14",
        "Descricao": "Próteses sob encomenda."
    },
    "04.15": {
        "Codigo": "04.15",
        "Descricao": "Psicanálise."
    },
    "04.16": {
        "Codigo": "04.16",
        "Descricao": "Psicologia."
    },
    "04.17": {
        "Codigo": "04.17",
        "Descricao": "Casas de repouso e de recuperação, creches, asilos e congêneres."
    },
    "04.18": {
        "Codigo": "04.18",
        "Descricao": "Inseminação artificial, fertilização in vitro e congêneres."
    },
    "04.19": {
        "Codigo": "04.19",
        "Descricao": "Bancos de sangue, leite, pele, olhos, óvulos, sêmen e congêneres."
    },
    "04.20": {
        "Codigo": "04.20",
        "Descricao": "Coleta de sangue, leite, tecidos, sêmen, órgãos e materiais biológicos de qualquer espécie."
    },
    "04.21": {
        "Codigo": "04.21",
        "Descricao": "Unidade de atendimento, assistência ou tratamento móvel e congêneres."
    },
    "04.22": {
        "Codigo": "04.22",
        "Descricao": "Planos de medicina de grupo ou individual e convênios para prestação de assistência médica, hospitalar, odontológica e congêneres.  (Vide Lei Complementar nº 175, de 2020)"
    },
    "04.23": {
        "Codigo": "04.23",
        "Descricao": "Outros planos de saúde que se cumpram através de serviços de terceiros contratados, credenciados, cooperados ou apenas pagos pelo operador do plano mediante indicação do beneficiário.  (Vide Lei Complementar nº 175, de 2020)"
    },
    "05.01": {
        "Codigo": "05.01",
        "Descricao": "Medicina veterinária e zootecnia."
    },
    "05.02": {
        "Codigo": "05.02",
        "Descricao": "Hospitais, clínicas, ambulatórios, prontos-socorros e congêneres, na área veterinária."
    },
    "05.03": {
        "Codigo": "05.03",
        "Descricao": "Laboratórios de análise na área veterinária."
    },
    "05.04": {
        "Codigo": "05.04",
        "Descricao": "Inseminação artificial, fertilização in vitro e congêneres."
    },
    "05.05": {
        "Codigo": "05.05",
        "Descricao": "Bancos de sangue e de órgãos e congêneres."
    },
    "05.06": {
        "Codigo": "05.06",
        "Descricao": "Coleta de sangue, leite, tecidos, sêmen, órgãos e materiais biológicos de qualquer espécie."
    },
    "05.07": {
        "Codigo": "05.07",
        "Descricao": "Unidade de atendimento, assistência ou tratamento móvel e congêneres."
    },
    "05.08": {
        "Codigo": "05.08",
        "Descricao": "Guarda, tratamento, amestramento, embelezamento, alojamento e congêneres."
    },
    "05.09": {
        "Codigo": "05.09",
        "Descricao": "Planos de atendimento e assistência médico-veterinária.  (Vide Lei Complementar nº 175, de 2020)"
    },
    "06.01": {
        "Codigo": "06.01",
        "Descricao": "Barbearia, cabeleireiros, manicuros, pedicuros e congêneres."
    },
    "06.02": {
        "Codigo": "06.02",
        "Descricao": "Esteticistas, tratamento de pele, depilação e congêneres."
    },
    "06.03": {
        "Codigo": "06.03",
        "Descricao": "Banhos, duchas, sauna, massagens e congêneres."
    },
    "06.04": {
        "Codigo": "06.04",
        "Descricao": "Ginástica, dança, esportes, natação, artes marciais e demais atividades físicas."
    },
    "06.05": {
        "Codigo": "06.05",
        "Descricao": "Centros de emagrecimento, spa e congêneres."
    },
    "06.06": {
        "Codigo": "06.06",
        "Descricao": "Aplicação de tatuagens, piercings e congêneres.  (Incluído pela Lei Complementar nº 157, de 2016)"
    },
    "07.01": {
        "Codigo": "07.01",
        "Descricao": "Engenharia, agronomia, agrimensura, arquitetura, geologia, urbanismo, paisagismo e congêneres."
    },
    "07.02": {
        "Codigo": "07.02",
        "Descricao": "Execução, por administração, empreitada ou subempreitada, de obras de construção civil, hidráulica ou elétrica e de outras obras semelhantes, inclusive sondagem, perfuração de poços, escavação, drenagem e irrigação, terraplanagem, pavimentação, concretagem e a instalação e montagem de produtos, peças e equipamentos (exceto o fornecimento de mercadorias produzidas pelo prestador de serviços fora do local da prestação dos serviços, que fica sujeito ao ICMS)."
    },
    "07.03": {
        "Codigo": "07.03",
        "Descricao": "Elaboração de planos diretores, estudos de viabilidade, estudos organizacionais e outros, relacionados com obras e serviços de engenharia; elaboração de anteprojetos, projetos básicos e projetos executivos para trabalhos de engenharia."
    },
    "07.04": {
        "Codigo": "07.04",
        "Descricao": "Demolição."
    },
    "07.05": {
        "Codigo": "07.05",
        "Descricao": "Reparação, conservação e reforma de edifícios, estradas, pontes, portos e congêneres (exceto o fornecimento de mercadorias produzidas pelo prestador dos serviços, fora do local da prestação dos serviços, que fica sujeito ao ICMS)."
    },
    "07.06": {
        "Codigo": "07.06",
        "Descricao": "Colocação e instalação de tapetes, carpetes, assoalhos, cortinas, revestimentos de parede, vidros, divisórias, placas de gesso e congêneres, com material fornecido pelo tomador do serviço."
    },
    "07.07": {
        "Codigo": "07.07",
        "Descricao": "Recuperação, raspagem, polimento e lustração de pisos e congêneres."
    },
    "07.08": {
        "Codigo": "07.08",
        "Descricao": "Calafetação."
    },
    "07.09": {
        "Codigo": "07.09",
        "Descricao": "Varrição, coleta, remoção, incineração, tratamento, reciclagem, separação e destinação final de lixo, rejeitos e outros resíduos quaisquer."
    },
    "07.10": {
        "Codigo": "07.10",
        "Descricao": "Limpeza, manutenção e conservação de vias e logradouros públicos, imóveis, chaminés, piscinas, parques, jardins e congêneres."
    },
    "07.11": {
        "Codigo": "07.11",
        "Descricao": "Decoração e jardinagem, inclusive corte e poda de árvores."
    },
    "07.12": {
        "Codigo": "07.12",
        "Descricao": "Controle e tratamento de efluentes de qualquer natureza e de agentes físicos, químicos e biológicos."
    },
    "07.13": {
        "Codigo": "07.13",
        "Descricao": "Dedetização, desinfecção, desinsetização, imunização, higienização, desratização, pulverização e congêneres."
    },
    "07.14": {
        "Codigo": "07.14",
        "Descricao": "Florestamento, reflorestamento, semeadura, adubação, reparação de solo, plantio, silagem, colheita, corte e descascamento de árvores, silvicultura, exploração florestal e dos serviços congêneres indissociáveis da formação, manutenção e colheita de florestas, para quaisquer fins e por quaisquer meios.  (Redação dada pela Lei Complementar nº 157, de 2016)"
    },
    "07.15": {
        "Codigo": "07.15",
        "Descricao": "Escoramento, contenção de encostas e serviços congêneres."
    },
    "07.16": {
        "Codigo": "07.16",
        "Descricao": "Limpeza e dragagem de rios, portos, canais, baías, lagos, lagoas, represas, açudes e congêneres."
    },
    "07.17": {
        "Codigo": "07.17",
        "Descricao": "Acompanhamento e fiscalização da execução de obras de engenharia, arquitetura e urbanismo."
    },
    "07.18": {
        "Codigo": "07.18",
        "Descricao": "Aerofotogrametria (inclusive interpretação), cartografia, mapeamento, levantamentos topográficos, batimétricos, geográficos, geodésicos, geológicos, geofísicos e congêneres."
    },
    "07.19": {
        "Codigo": "07.19",
        "Descricao": "Pesquisa, perfuração, cimentação, mergulho, perfilagem, concretação, testemunhagem, pescaria, estimulação e outros serviços relacionados com a exploração e explotação de petróleo, gás natural e de outros recursos minerais."
    },
    "07.20": {
        "Codigo": "07.20",
        "Descricao": "Nucleação e bombardeamento de nuvens e congêneres."
    },
    "08.01": {
        "Codigo": "08.01",
        "Descricao": "Ensino regular pré-escolar, fundamental, médio e superior."
    },
    "08.02": {
        "Codigo": "08.02",
        "Descricao": "Instrução, treinamento, orientação pedagógica e educacional, avaliação de conhecimentos de qualquer natureza."
    },
    "09.01": {
        "Codigo": "09.01",
        "Descricao": "Hospedagem de qualquer natureza em hotéis, apart-service condominiais, flat, apart-hotéis, hotéis residência, residence-service, suite service, hotelaria marítima, motéis, pensões e congêneres; ocupação por temporada com fornecimento de serviço (o valor da alimentação e gorjeta, quando incluído no preço da diária, fica sujeito ao Imposto Sobre Serviços)."
    },
    "09.02": {
        "Codigo": "09.02",
        "Descricao": "Agenciamento, organização, promoção, intermediação e execução de programas de turismo, passeios, viagens, excursões, hospedagens e congêneres."
    },
    "09.03": {
        "Codigo": "09.03",
        "Descricao": "Guias de turismo."
    },
    "10.01": {
        "Codigo": "10.01",
        "Descricao": "Agenciamento, corretagem ou intermediação de câmbio, de seguros, de cartões de crédito, de planos de saúde e de planos de previdência privada."
    },
    "10.02": {
        "Codigo": "10.02",
        "Descricao": "Agenciamento, corretagem ou intermediação de títulos em geral, valores mobiliários e contratos quaisquer."
    },
    "10.03": {
        "Codigo": "10.03",
        "Descricao": "Agenciamento, corretagem ou intermediação de direitos de propriedade industrial, artística ou literária."
    },
    "10.04": {
        "Codigo": "10.04",
        "Descricao": "Agenciamento, corretagem ou intermediação de contratos de arrendamento mercantil (leasing), de franquia (franchising) e de faturização (factoring)."
    },
    "10.05": {
        "Codigo": "10.05",
        "Descricao": "Agenciamento, corretagem ou intermediação de bens móveis ou imóveis, não abrangidos em outros itens ou subitens, inclusive aqueles realizados no âmbito de Bolsas de Mercadorias e Futuros, por quaisquer meios."
    },
    "10.06": {
        "Codigo": "10.06",
        "Descricao": "Agenciamento marítimo."
    },
    "10.07": {
        "Codigo": "10.07",
        "Descricao": "Agenciamento de notícias."
    },
    "10.08": {
        "Codigo": "10.08",
        "Descricao": "Agenciamento de publicidade e propaganda, inclusive o agenciamento de veiculação por quaisquer meios."
    },
    "10.09": {
        "Codigo": "10.09",
        "Descricao": "Representação de qualquer natureza, inclusive comercial."
    },
    "10.10": {
        "Codigo": "10.10",
        "Descricao": "Distribuição de bens de terceiros."
    },
    "11.01": {
        "Codigo": "11.01",
        "Descricao": "Guarda e estacionamento de veículos terrestres automotores, de aeronaves e de embarcações."
    },
    "11.02": {
        "Codigo": "11.02",
        "Descricao": "Vigilância, segurança ou monitoramento de bens, pessoas e semoventes. (Redação dada pela Lei Complementar nº 157, de 2016)"
    },
    "11.03": {
        "Codigo": "11.03",
        "Descricao": "Escolta, inclusive de veículos e cargas."
    },
    "11.04": {
        "Codigo": "11.04",
        "Descricao": "Armazenamento, depósito, carga, descarga, arrumação e guarda de bens de qualquer espécie."
    },
    "11.05": {
        "Codigo": "11.05",
        "Descricao": "Serviços relacionados ao monitoramento e rastreamento a distância, em qualquer via ou local, de veículos, cargas, pessoas e semoventes em circulação ou movimento, realizados por meio de telefonia móvel, transmissão de satélites, rádio ou qualquer outro meio, inclusive pelas empresas de Tecnologia da Informação Veicular, independentemente de o prestador de serviços ser proprietário ou não da infraestrutura de telecomunicações que utiliza.         (Incluído pela Lei Complementar nº 183, de 2021)"
    },
    "12.01": {
        "Codigo": "12.01",
        "Descricao": "Espetáculos teatrais."
    },
    "12.02": {
        "Codigo": "12.02",
        "Descricao": "Exibições cinematográficas."
    },
    "12.03": {
        "Codigo": "12.03",
        "Descricao": "Espetáculos circenses."
    },
    "12.04": {
        "Codigo": "12.04",
        "Descricao": "Programas de auditório."
    },
    "12.05": {
        "Codigo": "12.05",
        "Descricao": "Parques de diversões, centros de lazer e congêneres."
    },
    "12.06": {
        "Codigo": "12.06",
        "Descricao": "Boates, taxi-dancing e congêneres."
    },
    "12.07": {
        "Codigo": "12.07",
        "Descricao": "Shows, ballet, danças, desfiles, bailes, óperas, concertos, recitais, festivais e congêneres."
    },
    "12.08": {
        "Codigo": "12.08",
        "Descricao": "Feiras, exposições, congressos e congêneres."
    },
    "12.09": {
        "Codigo": "12.09",
        "Descricao": "Bilhares, boliches e diversões eletrônicas ou não."
    },
    "12.10": {
        "Codigo": "12.10",
        "Descricao": "Corridas e competições de animais."
    },
    "12.11": {
        "Codigo": "12.11",
        "Descricao": "Competições esportivas ou de destreza física ou intelectual, com ou sem a participação do espectador."
    },
    "12.12": {
        "Codigo": "12.12",
        "Descricao": "Execução de música."
    },
    "12.13": {
        "Codigo": "12.13",
        "Descricao": "Produção, mediante ou sem encomenda prévia, de eventos, espetáculos, entrevistas, shows, ballet, danças, desfiles, bailes, teatros, óperas, concertos, recitais, festivais e congêneres."
    },
    "12.14": {
        "Codigo": "12.14",
        "Descricao": "Fornecimento de música para ambientes fechados ou não, mediante transmissão por qualquer processo."
    },
    "12.15": {
        "Codigo": "12.15",
        "Descricao": "Desfiles de blocos carnavalescos ou folclóricos, trios elétricos e congêneres."
    },
    "12.16": {
        "Codigo": "12.16",
        "Descricao": "Exibição de filmes, entrevistas, musicais, espetáculos, shows, concertos, desfiles, óperas, competições esportivas, de destreza intelectual ou congêneres."
    },
    "12.17": {
        "Codigo": "12.17",
        "Descricao": "Recreação e animação, inclusive em festas e eventos de qualquer natureza."
    },
    "13.01": {
        "Codigo": "13.01",
        "Descricao": "Fonografia ou gravação de sons, inclusive trucagem, dublagem, mixagem e congêneres."
    },
    "13.02": {
        "Codigo": "13.02",
        "Descricao": "Fotografia e cinematografia, inclusive revelação, ampliação, cópia, reprodução, trucagem e congêneres."
    },
    "13.03": {
        "Codigo": "13.03",
        "Descricao": "Reprografia, microfilmagem e digitalização."
    },
    "13.04": {
        "Codigo": "13.04",
        "Descricao": "Composição gráfica, fotocomposição, clicheria, zincografia, litografia, fotolitografia."
    },
    "13.05": {
        "Codigo": "13.05",
        "Descricao": "Composição gráfica, inclusive confecção de impressos gráficos, fotocomposição, clicheria, zincografia, litografia e fotolitografia, exceto se destinados a posterior operação de comercialização ou industrialização, ainda que incorporados, de qualquer forma, a outra mercadoria que deva ser objeto de posterior circulação, tais como bulas, rótulos, etiquetas, caixas, cartuchos, embalagens e manuais técnicos e de instrução, quando ficarão sujeitos ao ICMS."
    },
    "14.01": {
        "Codigo": "14.01",
        "Descricao": "Lubrificação, limpeza, lustração, revisão, carga e recarga, conserto, restauração, blindagem, manutenção e conservação de máquinas, veículos, aparelhos, equipamentos, motores, elevadores ou de qualquer objeto (exceto peças e partes empregadas, que ficam sujeitas ao ICMS)."
    },
    "14.02": {
        "Codigo": "14.02",
        "Descricao": "Assistência técnica."
    },
    "14.03": {
        "Codigo": "14.03",
        "Descricao": "Recondicionamento de motores (exceto peças e partes empregadas, que ficam sujeitas ao ICMS)."
    },
    "14.04": {
        "Codigo": "14.04",
        "Descricao": "Recauchutagem ou regeneração de pneus."
    },
    "14.05": {
        "Codigo": "14.05",
        "Descricao": "Restauração, recondicionamento, acondicionamento, pintura, beneficiamento, lavagem, secagem, tingimento, galvanoplastia, anodização, corte, recorte, plastificação, costura, acabamento, polimento e congêneres de objetos quaisquer.  (Redação dada pela Lei Complementar nº 157, de 2016)"
    },
    "14.06": {
        "Codigo": "14.06",
        "Descricao": "Instalação e montagem de aparelhos, máquinas e equipamentos, inclusive montagem industrial, prestados ao usuário final, exclusivamente com material por ele fornecido."
    },
    "14.07": {
        "Codigo": "14.07",
        "Descricao": "Colocação de molduras e congêneres."
    },
    "14.08": {
        "Codigo": "14.08",
        "Descricao": "Encadernação, gravação e douração de livros, revistas e congêneres."
    },
    "14.09": {
        "Codigo": "14.09",
        "Descricao": "Alfaiataria e costura, quando o material for fornecido pelo usuário final, exceto aviamento."
    },
    "14.10": {
        "Codigo": "14.10",
        "Descricao": "Tinturaria e lavanderia."
    },
    "14.11": {
        "Codigo": "14.11",
        "Descricao": "Tapeçaria e reforma de estofamentos em geral."
    },
    "14.12": {
        "Codigo": "14.12",
        "Descricao": "Funilaria e lanternagem."
    },
    "14.13": {
        "Codigo": "14.13",
        "Descricao": "Carpintaria e serralheria."
    },
    "14.14": {
        "Codigo": "14.14",
        "Descricao": "Guincho intramunicipal, guindaste e içamento. (Redação dada pela Lei Complementar nº 157, de 2016)"
    },
    "15.01": {
        "Codigo": "15.01",
        "Descricao": "Administração de fundos quaisquer, de consórcio, de cartão de crédito ou débito e congêneres, de carteira de clientes, de cheques pré-datados e congêneres.     (Vide Lei Complementar nº 175, de 2020)"
    },
    "15.02": {
        "Codigo": "15.02",
        "Descricao": "Abertura de contas em geral, inclusive conta-corrente, conta de investimentos e aplicação e caderneta de poupança, no País e no exterior, bem como a manutenção das referidas contas ativas e inativas."
    },
    "15.03": {
        "Codigo": "15.03",
        "Descricao": "Locação e manutenção de cofres particulares, de terminais eletrônicos, de terminais de atendimento e de bens e equipamentos em geral."
    },
    "15.04": {
        "Codigo": "15.04",
        "Descricao": "Fornecimento ou emissão de atestados em geral, inclusive atestado de idoneidade, atestado de capacidade financeira e congêneres."
    },
    "15.05": {
        "Codigo": "15.05",
        "Descricao": "Cadastro, elaboração de ficha cadastral, renovação cadastral e congêneres, inclusão ou exclusão no Cadastro de Emitentes de Cheques sem Fundos – CCF ou em quaisquer outros bancos cadastrais."
    },
    "15.06": {
        "Codigo": "15.06",
        "Descricao": "Emissão, reemissão e fornecimento de avisos, comprovantes e documentos em geral; abono de firmas; coleta e entrega de documentos, bens e valores; comunicação com outra agência ou com a administração central; licenciamento eletrônico de veículos; transferência de veículos; agenciamento fiduciário ou depositário; devolução de bens em custódia."
    },
    "15.07": {
        "Codigo": "15.07",
        "Descricao": "Acesso, movimentação, atendimento e consulta a contas em geral, por qualquer meio ou processo, inclusive por telefone, fac-símile, internet e telex, acesso a terminais de atendimento, inclusive vinte e quatro horas; acesso a outro banco e a rede compartilhada; fornecimento de saldo, extrato e demais informações relativas a contas em geral, por qualquer meio ou processo."
    },
    "15.08": {
        "Codigo": "15.08",
        "Descricao": "Emissão, reemissão, alteração, cessão, substituição, cancelamento e registro de contrato de crédito; estudo, análise e avaliação de operações de crédito; emissão, concessão, alteração ou contratação de aval, fiança, anuência e congêneres; serviços relativos a abertura de crédito, para quaisquer fins."
    },
    "15.09": {
        "Codigo": "15.09",
        "Descricao": "Arrendamento mercantil (leasing) de quaisquer bens, inclusive cessão de direitos e obrigações, substituição de garantia, alteração, cancelamento e registro de contrato, e demais serviços relacionados ao arrendamento mercantil (leasing).  (Vide Lei Complementar nº 175, de 2020)"
    },
    "15.10": {
        "Codigo": "15.10",
        "Descricao": "Serviços relacionados a cobranças, recebimentos ou pagamentos em geral, de títulos quaisquer, de contas ou carnês, de câmbio, de tributos e por conta de terceiros, inclusive os efetuados por meio eletrônico, automático ou por máquinas de atendimento; fornecimento de posição de cobrança, recebimento ou pagamento; emissão de carnês, fichas de compensação, impressos e documentos em geral."
    },
    "15.11": {
        "Codigo": "15.11",
        "Descricao": "Devolução de títulos, protesto de títulos, sustação de protesto, manutenção de títulos, reapresentação de títulos, e demais serviços a eles relacionados."
    },
    "15.12": {
        "Codigo": "15.12",
        "Descricao": "Custódia em geral, inclusive de títulos e valores mobiliários."
    },
    "15.13": {
        "Codigo": "15.13",
        "Descricao": "Serviços relacionados a operações de câmbio em geral, edição, alteração, prorrogação, cancelamento e baixa de contrato de câmbio; emissão de registro de exportação ou de crédito; cobrança ou depósito no exterior; emissão, fornecimento e cancelamento de cheques de viagem; fornecimento, transferência, cancelamento e demais serviços relativos a carta de crédito de importação, exportação e garantias recebidas; envio e recebimento de mensagens em geral relacionadas a operações de câmbio."
    },
    "15.14": {
        "Codigo": "15.14",
        "Descricao": "Fornecimento, emissão, reemissão, renovação e manutenção de cartão magnético, cartão de crédito, cartão de débito, cartão salário e congêneres."
    },
    "15.15": {
        "Codigo": "15.15",
        "Descricao": "Compensação de cheques e títulos quaisquer; serviços relacionados a depósito, inclusive depósito identificado, a saque de contas quaisquer, por qualquer meio ou processo, inclusive em terminais eletrônicos e de atendimento."
    },
    "15.16": {
        "Codigo": "15.16",
        "Descricao": "Emissão, reemissão, liquidação, alteração, cancelamento e baixa de ordens de pagamento, ordens de crédito e similares, por qualquer meio ou processo; serviços relacionados à transferência de valores, dados, fundos, pagamentos e similares, inclusive entre contas em geral."
    },
    "15.17": {
        "Codigo": "15.17",
        "Descricao": "Emissão, fornecimento, devolução, sustação, cancelamento e oposição de cheques quaisquer, avulso ou por talão."
    },
    "15.18": {
        "Codigo": "15.18",
        "Descricao": "Serviços relacionados a crédito imobiliário, avaliação e vistoria de imóvel ou obra, análise técnica e jurídica, emissão, reemissão, alteração, transferência e renegociação de contrato, emissão e reemissão do termo de quitação e demais serviços relacionados a crédito imobiliário."
    },
    "16.01": {
        "Codigo": "16.01",
        "Descricao": "Serviços de transporte coletivo municipal rodoviário, metroviário, ferroviário e aquaviário de passageiros. (Redação dada pela Lei Complementar nº 157, de 2016)"
    },
    "16.02": {
        "Codigo": "16.02",
        "Descricao": "Outros serviços de transporte de natureza municipal. (Incluído pela Lei Complementar nº 157, de 2016)"
    },
    "17.01": {
        "Codigo": "17.01",
        "Descricao": "Assessoria ou consultoria de qualquer natureza, não contida em outros itens desta lista; análise, exame, pesquisa, coleta, compilação e fornecimento de dados e informações de qualquer natureza, inclusive cadastro e similares."
    },
    "17.02": {
        "Codigo": "17.02",
        "Descricao": "Datilografia, digitação, estenografia, expediente, secretaria em geral, resposta audível, redação, edição, interpretação, revisão, tradução, apoio e infra-estrutura administrativa e congêneres."
    },
    "17.03": {
        "Codigo": "17.03",
        "Descricao": "Planejamento, coordenação, programação ou organização técnica, financeira ou administrativa."
    },
    "17.04": {
        "Codigo": "17.04",
        "Descricao": "Recrutamento, agenciamento, seleção e colocação de mão-de-obra."
    },
    "17.05": {
        "Codigo": "17.05",
        "Descricao": "Fornecimento de mão-de-obra, mesmo em caráter temporário, inclusive de empregados ou trabalhadores, avulsos ou temporários, contratados pelo prestador de serviço."
    },
    "17.06": {
        "Codigo": "17.06",
        "Descricao": "Propaganda e publicidade, inclusive promoção de vendas, planejamento de campanhas ou sistemas de publicidade, elaboração de desenhos, textos e demais materiais publicitários."
    },
    "17.07": {
        "Codigo": "17.07",
        "Descricao": "Franquia (franchising)."
    },
    "17.08": {
        "Codigo": "17.08",
        "Descricao": "Perícias, laudos, exames técnicos e análises técnicas."
    },
    "17.09": {
        "Codigo": "17.09",
        "Descricao": "Planejamento, organização e administração de feiras, exposições, congressos e congêneres."
    },
    "17.10": {
        "Codigo": "17.10",
        "Descricao": "Organização de festas e recepções; bufê (exceto o fornecimento de alimentação e bebidas, que fica sujeito ao ICMS)."
    },
    "17.11": {
        "Codigo": "17.11",
        "Descricao": "Administração em geral, inclusive de bens e negócios de terceiros."
    },
    "17.12": {
        "Codigo": "17.12",
        "Descricao": "Leilão e congêneres."
    },
    "17.13": {
        "Codigo": "17.13",
        "Descricao": "Advocacia."
    },
    "17.14": {
        "Codigo": "17.14",
        "Descricao": "Arbitragem de qualquer espécie, inclusive jurídica."
    },
    "17.15": {
        "Codigo": "17.15",
        "Descricao": "Auditoria."
    },
    "17.16": {
        "Codigo": "17.16",
        "Descricao": "Análise de Organização e Métodos."
    },
    "17.17": {
        "Codigo": "17.17",
        "Descricao": "Atuária e cálculos técnicos de qualquer natureza."
    },
    "17.18": {
        "Codigo": "17.18",
        "Descricao": "Contabilidade, inclusive serviços técnicos e auxiliares."
    },
    "17.19": {
        "Codigo": "17.19",
        "Descricao": "Consultoria e assessoria econômica ou financeira."
    },
    "17.20": {
        "Codigo": "17.20",
        "Descricao": "Estatística."
    },
    "17.21": {
        "Codigo": "17.21",
        "Descricao": "Cobrança em geral."
    },
    "17.22": {
        "Codigo": "17.22",
        "Descricao": "Assessoria, análise, avaliação, atendimento, consulta, cadastro, seleção, gerenciamento de informações, administração de contas a receber ou a pagar e em geral, relacionados a operações de faturização (factoring)."
    },
    "17.23": {
        "Codigo": "17.23",
        "Descricao": "Apresentação de palestras, conferências, seminários e congêneres."
    },
    "17.24": {
        "Codigo": "17.24",
        "Descricao": "Inserção de textos, desenhos e outros materiais de propaganda e publicidade, em qualquer meio (exceto em livros, jornais, periódicos e nas modalidades de serviços de radiodifusão sonora e de sons e imagens de recepção livre e gratuita). (Incluído pela Lei Complementar nº 157, de 2016)"
    },
    "18.01": {
        "Codigo": "18.01",
        "Descricao": "Serviços de regulação de sinistros vinculados a contratos de seguros; inspeção e avaliação de riscos para cobertura de contratos de seguros; prevenção e gerência de riscos seguráveis e congêneres."
    },
    "19.01": {
        "Codigo": "19.01",
        "Descricao": "Serviços de distribuição e venda de bilhetes e demais produtos de loteria, bingos, cartões, pules ou cupons de apostas, sorteios, prêmios, inclusive os decorrentes de títulos de capitalização e congêneres."
    },
    "20.01": {
        "Codigo": "20.01",
        "Descricao": "Serviços portuários, ferroportuários, utilização de porto, movimentação de passageiros, reboque de embarcações, rebocador escoteiro, atracação, desatracação, serviços de praticagem, capatazia, armazenagem de qualquer natureza, serviços acessórios, movimentação de mercadorias, serviços de apoio marítimo, de movimentação ao largo, serviços de armadores, estiva, conferência, logística e congêneres."
    },
    "20.02": {
        "Codigo": "20.02",
        "Descricao": "Serviços aeroportuários, utilização de aeroporto, movimentação de passageiros, armazenagem de qualquer natureza, capatazia, movimentação de aeronaves, serviços de apoio aeroportuários, serviços acessórios, movimentação de mercadorias, logística e congêneres."
    },
    "20.03": {
        "Codigo": "20.03",
        "Descricao": "Serviços de terminais rodoviários, ferroviários, metroviários, movimentação de passageiros, mercadorias, inclusive     suas operações, logística e congêneres."
    },
    "21.01": {
        "Codigo": "21.01",
        "Descricao": "Serviços de registros públicos, cartorários e notariais."
    },
    "22.01": {
        "Codigo": "22.01",
        "Descricao": "Serviços de exploração de rodovia mediante cobrança de preço ou pedágio dos usuários, envolvendo execução de serviços de conservação, manutenção, melhoramentos para adequação de capacidade e segurança de trânsito, operação, monitoração, assistência aos usuários e outros serviços definidos em contratos, atos de concessão ou de permissão ou em      normas oficiais."
    },
    "23.01": {
        "Codigo": "23.01",
        "Descricao": "Serviços de programação e comunicação visual, desenho industrial e congêneres."
    },
    "24.01": {
        "Codigo": "24.01",
        "Descricao": "Serviços de chaveiros, confecção de carimbos, placas, sinalização visual, banners, adesivos e congêneres."
    },
    "25.01": {
        "Codigo": "25.01",
        "Descricao": "Funerais, inclusive fornecimento de caixão, urna ou esquifes; aluguel de capela; transporte do corpo cadavérico; fornecimento de flores, coroas e outros paramentos; desembaraço de certidão de óbito; fornecimento de véu, essa e outros adornos; embalsamento, embelezamento, conservação ou restauração de cadáveres."
    },
    "25.02": {
        "Codigo": "25.02",
        "Descricao": "Translado intramunicipal e cremação de corpos e partes de corpos cadavéricos.  (Redação dada pela Lei Complementar nº 157, de 2016)"
    },
    "25.03": {
        "Codigo": "25.03",
        "Descricao": "Planos ou convênio funerários."
    },
    "25.04": {
        "Codigo": "25.04",
        "Descricao": "Manutenção e conservação de jazigos e cemitérios."
    },
    "25.05": {
        "Codigo": "25.05",
        "Descricao": "Cessão de uso de espaços em cemitérios para sepultamento. (Incluído pela Lei Complementar nº 157, de 2016)"
    },
    "26.01": {
        "Codigo": "26.01",
        "Descricao": "Serviços de coleta, remessa ou entrega de correspondências, documentos, objetos, bens ou valores, inclusive pelos correios e suas agências franqueadas; courrier e congêneres."
    },
    "27.01": {
        "Codigo": "27.01",
        "Descricao": "Serviços de assistência social."
    },
    "28.01": {
        "Codigo": "28.01",
        "Descricao": "Serviços de avaliação de bens e serviços de qualquer natureza."
    },
    "29.01": {
        "Codigo": "29.01",
        "Descricao": "Serviços de biblioteconomia."
    },
    "30.01": {
        "Codigo": "30.01",
        "Descricao": "Serviços de biologia, biotecnologia e química."
    },
    "31.01": {
        "Codigo": "31.01",
        "Descricao": "Serviços técnicos em edificações, eletrônica, eletrotécnica, mecânica, telecomunicações e congêneres."
    },
    "32.01": {
        "Codigo": "32.01",
        "Descricao": "Serviços de desenhos técnicos."
    },
    "33.01": {
        "Codigo": "33.01",
        "Descricao": "Serviços de desembaraço aduaneiro, comissários, despachantes e congêneres."
    },
    "34.01": {
        "Codigo": "34.01",
        "Descricao": "Serviços de investigações particulares, detetives e congêneres."
    },
    "35.01": {
        "Codigo": "35.01",
        "Descricao": "Serviços de reportagem, assessoria de imprensa, jornalismo e relações públicas."
    },
    "36.01": {
        "Codigo": "36.01",
        "Descricao": "Serviços de meteorologia."
    },
    "37.01": {
        "Codigo": "37.01",
        "Descricao": "Serviços de artistas, atletas, modelos e manequins."
    },
    "38.01": {
        "Codigo": "38.01",
        "Descricao": "Serviços de museologia."
    },
    "39.01": {
        "Codigo": "39.01",
        "Descricao": "Serviços de ourivesaria e lapidação (quando o material for fornecido pelo tomador do serviço)."
    },
    "40.01": {
        "Codigo": "40.01",
        "Descricao": "Obras de arte sob encomenda."
    }
};

export default servicos;