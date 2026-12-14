import { useEffect } from "react";
import { Link, useParams } from "../lib/local-router";
import { SeoHead } from "../components/SeoHead";
import { Footer } from "../components/Footer";
import locationsData from "../data/seoLocations.json";

const WHATSAPP_NUMBER = "5551996737359";

interface CityMeta {
  name: string;
  state: string;
  uf: string;
  regiao: string;
  descriptionSnippet: string;
}

const CITIES_METADATA: Record<string, CityMeta> = {  "brusque": {
    name: "Brusque",
    state: "Santa Catarina",
    uf: "SC",
    regiao: "no reconhecido polo têxtil, metalmecânico, comercial e de serviços de alto valor do Vale do Itajaí-Mirim",
    descriptionSnippet: "em Brusque e no Vale do Itajaí (SC)",
  },
  "viamao": {
    name: "Viamão",
    state: "Rio Grande do Sul",
    uf: "RS",
    regiao: "no importante polo comercial, residencial e de serviços da Região Metropolitana de Porto Alegre",
    descriptionSnippet: "em Viamão e na Grande Porto Alegre (RS)",
  },
  "duque-de-caxias": {
    name: "Duque de Caxias",
    state: "Rio de Janeiro",
    uf: "RJ",
    regiao: "no maior polo petroquímico, logístico, industrial e comercial da Região Metropolitana do Rio",
    descriptionSnippet: "em Duque de Caxias e Grande Rio (RJ)",
  },
  "nova-iguacu": {
    name: "Nova Iguaçu",
    state: "Rio de Janeiro",
    uf: "RJ",
    regiao: "na maior economia e polo médico, jurídico e comercial da Baixada Fluminense",
    descriptionSnippet: "em Nova Iguaçu e na Baixada Fluminense (RJ)",
  },
  "rio-claro": {
    name: "Rio Claro",
    state: "São Paulo",
    uf: "SP",
    regiao: "no tradicional polo industrial, universitário e de serviços especializados do Centro-Leste Paulista",
    descriptionSnippet: "em Rio Claro e região (SP)",
  },
  "jacarei": {
    name: "Jacareí",
    state: "São Paulo",
    uf: "SP",
    regiao: "no consolidado polo industrial, logístico e de clínicas particulares do Vale do Paraíba",
    descriptionSnippet: "em Jacareí e no Vale do Paraíba (SP)",
  },
  "taboao-da-serra": {
    name: "Taboão da Serra",
    state: "São Paulo",
    uf: "SP",
    regiao: "no denso polo comercial, médico e de serviços estratégicos do Sudoeste da Grande São Paulo",
    descriptionSnippet: "em Taboão da Serra e Região Sudoeste da Grande SP",
  },
  "diadema": {
    name: "Diadema",
    state: "São Paulo",
    uf: "SP",
    regiao: "no importante polo industrial, metalúrgico, químico e de serviços do Grande ABC Paulista",
    descriptionSnippet: "em Diadema e no Grande ABC (SP)",
  },

  "gravatai": {
    name: "Gravataí",
    state: "Rio Grande do Sul",
    uf: "RS",
    regiao: "no grande polo automotivo, industrial e de serviços da Região Metropolitana de Porto Alegre",
    descriptionSnippet: "em Gravataí e na Grande Porto Alegre (RS)",
  },
  "palhoca": {
    name: "Palhoça",
    state: "Santa Catarina",
    uf: "SC",
    regiao: "em um dos municípios de maior crescimento industrial, logístico e residencial da Grande Florianópolis",
    descriptionSnippet: "em Palhoça e na Grande Florianópolis (SC)",
  },
  "lauro-de-freitas": {
    name: "Lauro de Freitas",
    state: "Bahia",
    uf: "BA",
    regiao: "no principal vetor de clínicas privadas, condomínios e empresas B2B da Grande Salvador e Litoral Norte",
    descriptionSnippet: "em Lauro de Freitas e Grande Salvador (BA)",
  },
  "arapiraca": {
    name: "Arapiraca",
    state: "Alagoas",
    uf: "AL",
    regiao: "na segunda maior cidade de Alagoas e principal polo comercial, médico e logístico do Agreste alagoano",
    descriptionSnippet: "em Arapiraca e no Agreste de Alagoas",
  },
  "barbacena": {
    name: "Barbacena",
    state: "Minas Gerais",
    uf: "MG",
    regiao: "no tradicional polo médico, educacional e comercial do Campo das Vertentes em Minas Gerais",
    descriptionSnippet: "em Barbacena e no Campo das Vertentes (MG)",
  },
  "patos-de-minas": {
    name: "Patos de Minas",
    state: "Minas Gerais",
    uf: "MG",
    regiao: "no principal polo agroindustrial, médico e de serviços do Alto Paranaíba mineiro",
    descriptionSnippet: "em Patos de Minas e no Alto Paranaíba (MG)",
  },
  "braganca-paulista": {
    name: "Bragança Paulista",
    state: "São Paulo",
    uf: "SP",
    regiao: "no importante polo médico-universitário, industrial e comercial da Região Bragantina paulista",
    descriptionSnippet: "em Bragança Paulista e região (SP)",
  },
  "atibaia": {
    name: "Atibaia",
    state: "São Paulo",
    uf: "SP",
    regiao: "no polo residencial de alto padrão, logístico e de serviços do eixo da Rodovia Fernão Dias",
    descriptionSnippet: "em Atibaia e Região Bragantina (SP)",
  },
  "lajeado": {
    name: "Lajeado",
    state: "Rio Grande do Sul",
    uf: "RS",
    regiao: "no maior polo econômico, empresarial, alimentício e de saúde do Vale do Taquari",
    descriptionSnippet: "em Lajeado e no Vale do Taquari (RS)",
  },
  "tubarao": {
    name: "Tubarão",
    state: "Santa Catarina",
    uf: "SC",
    regiao: "no principal polo médico, universitário e de serviços especializados do Sul Catarinense (Amurel)",
    descriptionSnippet: "em Tubarão e no Sul de Santa Catarina",
  },
  "umuarama": {
    name: "Umuarama",
    state: "Paraná",
    uf: "PR",
    regiao: "no principal polo médico, universitário e comercial do Noroeste do Paraná",
    descriptionSnippet: "em Umuarama e no Noroeste do Paraná",
  },
  "cachoeiro-de-itapemirim": {
    name: "Cachoeiro de Itapemirim",
    state: "Espírito Santo",
    uf: "ES",
    regiao: "no maior polo econômico, médico, de rochas ornamentais e serviços do Sul do Espírito Santo",
    descriptionSnippet: "em Cachoeiro de Itapemirim e no Sul do ES",
  },
  "cabo-frio": {
    name: "Cabo Frio",
    state: "Rio de Janeiro",
    uf: "RJ",
    regiao: "na maior cidade e polo médico, jurídico e comercial da Região dos Lagos fluminense",
    descriptionSnippet: "em Cabo Frio e na Região dos Lagos (RJ)",
  },
  "cotia": {
    name: "Cotia",
    state: "São Paulo",
    uf: "SP",
    regiao: "no importante polo empresarial, residencial de alto padrão da Granja Viana e logístico do Oeste da Grande SP",
    descriptionSnippet: "em Cotia, Granja Viana e região (SP)",
  },
  "suzano": {
    name: "Suzano",
    state: "São Paulo",
    uf: "SP",
    regiao: "no principal polo industrial, logístico e de serviços médicos do Alto Tietê",
    descriptionSnippet: "em Suzano e no Alto Tietê (SP)",
  },
  "praia-grande": {
    name: "Praia Grande",
    state: "São Paulo",
    uf: "SP",
    regiao: "em uma das cidades que mais crescem na Baixada Santista em serviços, clínicas e mercado imobiliário",
    descriptionSnippet: "em Praia Grande e na Baixada Santista (SP)",
  },
  "camacari": {
    name: "Camaçari",
    state: "Bahia",
    uf: "BA",
    regiao: "no maior polo industrial, petroquímico e de serviços B2B da Região Metropolitana de Salvador",
    descriptionSnippet: "em Camaçari e na Região Metropolitana de Salvador (BA)",
  },
  "aparecida-de-goiania": {
    name: "Aparecida de Goiânia",
    state: "Goiás",
    uf: "GO",
    regiao: "no segundo maior polo industrial, logístico e populacional da Região Metropolitana de Goiânia",
    descriptionSnippet: "em Aparecida de Goiânia e Grande Goiânia (GO)",
  },
  "varginha": {
    name: "Varginha",
    state: "Minas Gerais",
    uf: "MG",
    regiao: "no principal polo logístico, aduaneiro, médico e comercial do Sul de Minas Gerais",
    descriptionSnippet: "em Varginha e no Sul de Minas Gerais",
  },
  "nova-friburgo": {
    name: "Nova Friburgo",
    state: "Rio de Janeiro",
    uf: "RJ",
    regiao: "no maior polo industrial, médico e comercial do Centro-Norte da Região Serrana fluminense",
    descriptionSnippet: "em Nova Friburgo e Região Serrana (RJ)",
  },
  "itu": {
    name: "Itu",
    state: "São Paulo",
    uf: "SP",
    regiao: "em um dos principais polos residenciais de alto padrão, industriais e de serviços do eixo Sorocaba-Campinas",
    descriptionSnippet: "em Itu, Salto e região (SP)",
  },
  "botucatu": {
    name: "Botucatu",
    state: "São Paulo",
    uf: "SP",
    regiao: "no importante polo médico-universitário, aeronáutico e tecnológico do centro-oeste paulista",
    descriptionSnippet: "em Botucatu e região centro-oeste de São Paulo",
  },
  "lages": {
    name: "Lages",
    state: "Santa Catarina",
    uf: "SC",
    regiao: "no maior polo médico, florestal, universitário e empresarial da Serra Catarinense",
    descriptionSnippet: "em Lages e na Serra Catarinense (SC)",
  },
  "rio-grande": {
    name: "Rio Grande",
    state: "Rio Grande do Sul",
    uf: "RS",
    regiao: "no principal polo portuário, naval, universitário e de serviços da Zona Sul do Rio Grande do Sul",
    descriptionSnippet: "em Rio Grande e na Zona Sul Gaúcha (RS)",
  },
  "imperatriz": {
    name: "Imperatriz",
    state: "Maranhão",
    uf: "MA",
    regiao: "na segunda maior cidade do Maranhão e principal polo médico, comercial e logístico da Região Tocantina",
    descriptionSnippet: "em Imperatriz e na Região Tocantina (MA)",
  },
  "sinop": {
    name: "Sinop",
    state: "Mato Grosso",
    uf: "MT",
    regiao: "na capital do Nortão mato-grossense e maior polo médico, jurídico e do agronegócio do Norte de MT",
    descriptionSnippet: "em Sinop e no Norte de Mato Grosso",
  },
  "santa-cruz-do-sul": {
    name: "Santa Cruz do Sul",
    state: "Rio Grande do Sul",
    uf: "RS",
    regiao: "no principal polo econômico, industrial e médico do Vale do Rio Pardo",
    descriptionSnippet: "em Santa Cruz do Sul e no Vale do Rio Pardo (RS)",
  },
  "toledo": {
    name: "Toledo",
    state: "Paraná",
    uf: "PR",
    regiao: "no grande polo agroindustrial, universitário e de serviços especializados do Oeste do Paraná",
    descriptionSnippet: "em Toledo e no Oeste do Paraná",
  },
  "sao-jose": {
    name: "São José",
    state: "Santa Catarina",
    uf: "SC",
    regiao: "no maior polo comercial, empresarial e de serviços da Grande Florianópolis",
    descriptionSnippet: "em São José e na Grande Florianópolis (SC)",
  },
  "pouso-alegre": {
    name: "Pouso Alegre",
    state: "Minas Gerais",
    uf: "MG",
    regiao: "no maior polo industrial, logístico e médico em expansão do Sul de Minas Gerais",
    descriptionSnippet: "em Pouso Alegre e no Sul de Minas Gerais",
  },
  "aracatuba": {
    name: "Araçatuba",
    state: "São Paulo",
    uf: "SP",
    regiao: "no principal polo médico, universitário e agropecuário do Noroeste Paulista",
    descriptionSnippet: "em Araçatuba e no Noroeste Paulista (SP)",
  },
  "sao-caetano-do-sul": {
    name: "São Caetano do Sul",
    state: "São Paulo",
    uf: "SP",
    regiao: "no município de maior IDH do Brasil e polo médico e empresarial do ABC Paulista",
    descriptionSnippet: "em São Caetano do Sul e no Grande ABC (SP)",
  },
  "santarem": {
    name: "Santarém",
    state: "Pará",
    uf: "PA",
    regiao: "no principal polo comercial, médico e logístico do Oeste do Pará",
    descriptionSnippet: "em Santarém e região do Baixo Amazonas (PA)",
  },
  "sobral": {
    name: "Sobral",
    state: "Ceará",
    uf: "CE",
    regiao: "no maior polo médico, universitário e empresarial da Região Norte do Ceará",
    descriptionSnippet: "em Sobral e Região Norte do Ceará",
  },
  "itabuna": {
    name: "Itabuna",
    state: "Bahia",
    uf: "BA",
    regiao: "no principal polo médico, educacional e comercial do Sul da Bahia",
    descriptionSnippet: "em Itabuna, Ilhéus e Sul da Bahia",
  },
  "sao-leopoldo": {
    name: "São Leopoldo",
    state: "Rio Grande do Sul",
    uf: "RS",
    regiao: "no polo tecnológico, universitário e empresarial do Vale do Rio dos Sinos",
    descriptionSnippet: "em São Leopoldo e no Vale do Rio dos Sinos (RS)",
  },
  "sete-lagoas": {
    name: "Sete Lagoas",
    state: "Minas Gerais",
    uf: "MG",
    regiao: "no polo industrial, médico e comercial estratégico do centro de Minas Gerais",
    descriptionSnippet: "em Sete Lagoas e região central de Minas Gerais",
  },
  "araraquara": {
    name: "Araraquara",
    state: "São Paulo",
    uf: "SP",
    regiao: "no polo econômico, médico, universitário e de serviços da região central paulista",
    descriptionSnippet: "em Araraquara e região central do interior de São Paulo",
  },
  "marilia": {
    name: "Marília",
    state: "São Paulo",
    uf: "SP",
    regiao: "no polo médico, universitário, alimentício e empresarial do centro-oeste paulista",
    descriptionSnippet: "em Marília e região centro-oeste de São Paulo",
  },
  "presidente-prudente": {
    name: "Presidente Prudente",
    state: "São Paulo",
    uf: "SP",
    regiao: "no principal polo médico, universitário, comercial e de serviços do Oeste Paulista",
    descriptionSnippet: "em Presidente Prudente e no Oeste Paulista (SP)",
  },
  "bento-goncalves": {
    name: "Bento Gonçalves",
    state: "Rio Grande do Sul",
    uf: "RS",
    regiao: "no principal polo moveleiro, vitivinícola, turístico e empresarial da Serra Gaúcha",
    descriptionSnippet: "em Bento Gonçalves e na Serra Gaúcha (RS)",
  },
  "rio-verde": {
    name: "Rio Verde",
    state: "Goiás",
    uf: "GO",
    regiao: "na capital do agronegócio e maior polo médico e empresarial do Sudoeste Goiano",
    descriptionSnippet: "em Rio Verde e no Sudoeste de Goiás",
  },
  "rondonopolis": {
    name: "Rondonópolis",
    state: "Mato Grosso",
    uf: "MT",
    regiao: "no principal polo logístico, ferroviário, comercial e de serviços do Sul de Mato Grosso",
    descriptionSnippet: "em Rondonópolis e região Sul de Mato Grosso",
  },
  "dourados": {
    name: "Dourados",
    state: "Mato Grosso do Sul",
    uf: "MS",
    regiao: "no segundo maior polo econômico, médico, universitário e do agronegócio de Mato Grosso do Sul",
    descriptionSnippet: "em Dourados e na Grande Dourados (MS)",
  },
  "pocos-de-caldas": {
    name: "Poços de Caldas",
    state: "Minas Gerais",
    uf: "MG",
    regiao: "no principal polo médico, turístico, comercial e de serviços do Sul de Minas Gerais",
    descriptionSnippet: "em Poços de Caldas e no Sul de Minas Gerais",
  },
  "ipatinga": {
    name: "Ipatinga",
    state: "Minas Gerais",
    uf: "MG",
    regiao: "no maior polo siderúrgico, médico, industrial e empresarial da Região Metropolitana do Vale do Aço",
    descriptionSnippet: "em Ipatinga e no Vale do Aço (MG)",
  },
  "americana": {
    name: "Americana",
    state: "São Paulo",
    uf: "SP",
    regiao: "em um dos principais polos têxteis, industriais, médicos e comerciais da Região Metropolitana de Campinas",
    descriptionSnippet: "em Americana, Santa Bárbara d'Oeste e região de Campinas (SP)",
  },
  "sao-carlos": {
    name: "São Carlos",
    state: "São Paulo",
    uf: "SP",
    regiao: "na capital da tecnologia e principal polo universitário, médico e de engenharia do centro paulista",
    descriptionSnippet: "em São Carlos e região central do interior de São Paulo",
  },
  "divinopolis": {
    name: "Divinópolis",
    state: "Minas Gerais",
    uf: "MG",
    regiao: "no principal polo médico, comercial e de serviços do Centro-Oeste de Minas Gerais",
    descriptionSnippet: "em Divinópolis e Centro-Oeste de Minas Gerais",
  },
  "jaragua-do-sul": {
    name: "Jaraguá do Sul",
    state: "Santa Catarina",
    uf: "SC",
    regiao: "em um dos maiores polos industriais, empresariais e de serviços especializados do Norte de Santa Catarina",
    descriptionSnippet: "em Jaraguá do Sul e Norte Catarinense (SC)",
  },
  "juazeiro-do-norte": {
    name: "Juazeiro do Norte",
    state: "Ceará",
    uf: "CE",
    regiao: "no maior polo médico, comercial e de serviços da Região do Cariri e sul cearense",
    descriptionSnippet: "em Juazeiro do Norte e Região do Cariri (CE)",
  },
  "mossoro": {
    name: "Mossoró",
    state: "Rio Grande do Norte",
    uf: "RN",
    regiao: "no segundo maior polo econômico, médico e universitário do Rio Grande do Norte",
    descriptionSnippet: "em Mossoró e Oeste Potiguar (RN)",
  },
  "petropolis": {
    name: "Petrópolis",
    state: "Rio de Janeiro",
    uf: "RJ",
    regiao: "no principal polo médico, educacional e empresarial da Região Serrana fluminense",
    descriptionSnippet: "em Petrópolis e Região Serrana (RJ)",
  },
  "macae": {
    name: "Macaé",
    state: "Rio de Janeiro",
    uf: "RJ",
    regiao: "na capital nacional do petróleo e principal polo corporativo e de serviços B2B do Norte Fluminense",
    descriptionSnippet: "em Macaé e no Norte Fluminense (RJ)",
  },
  "passo-fundo": {
    name: "Passo Fundo",
    state: "Rio Grande do Sul",
    uf: "RS",
    regiao: "no principal polo médico, universitário e de serviços do Norte do Rio Grande do Sul",
    descriptionSnippet: "em Passo Fundo e Norte Gaúcho (RS)",
  },
  "indaiatuba": {
    name: "Indaiatuba",
    state: "São Paulo",
    uf: "SP",
    regiao: "em um dos mercados residenciais e médicos de maior renda per capita da Região Metropolitana de Campinas",
    descriptionSnippet: "em Indaiatuba e região metropolitana de Campinas (SP)",
  },
  "barueri": {
    name: "Barueri",
    state: "São Paulo",
    uf: "SP",
    regiao: "em um dos maiores polos corporativos, médicos e de alto padrão da Grande São Paulo (Alphaville)",
    descriptionSnippet: "em Barueri, Alphaville e Zona Oeste da Grande SP",
  },
  "volta-redonda": {
    name: "Volta Redonda",
    state: "Rio de Janeiro",
    uf: "RJ",
    regiao: "no principal polo industrial, médico e comercial da região Sul Fluminense",
    descriptionSnippet: "em Volta Redonda e no Sul Fluminense (RJ)",
  },
  "governador-valadares": {
    name: "Governador Valadares",
    state: "Minas Gerais",
    uf: "MG",
    regiao: "no maior polo médico, universitário e de serviços do Leste de Minas Gerais",
    descriptionSnippet: "em Governador Valadares e Vale do Rio Doce (MG)",
  },
  "petrolina": {
    name: "Petrolina",
    state: "Pernambuco",
    uf: "PE",
    regiao: "no principal polo econômico, médico e do agronegócio irrigado do Vale do São Francisco",
    descriptionSnippet: "em Petrolina (PE) e no Vale do São Francisco",
  },
  "caruaru": {
    name: "Caruaru",
    state: "Pernambuco",
    uf: "PE",
    regiao: "na capital do Agreste pernambucano e grande polo médico, educacional e comercial do interior",
    descriptionSnippet: "em Caruaru e no Agreste de Pernambuco",
  },
  "rio-branco": {
    name: "Rio Branco",
    state: "Acre",
    uf: "AC",
    regiao: "na capital acreana e principal centro econômico e de serviços do Acre",
    descriptionSnippet: "em Rio Branco e região do Baixo Acre",
  },
  "boa-vista": {
    name: "Boa Vista",
    state: "Roraima",
    uf: "RR",
    regiao: "na capital roraimense e maior polo médico, jurídico e comercial de Roraima",
    descriptionSnippet: "em Boa Vista e em todo o estado de Roraima",
  },
  "macapa": {
    name: "Macapá",
    state: "Amapá",
    uf: "AP",
    regiao: "na capital amapaense e principal centro de serviços, comércio e saúde do Amapá",
    descriptionSnippet: "em Macapá e região metropolitana do Amapá",
  },
  "vitoria-da-conquista": {
    name: "Vitória da Conquista",
    state: "Bahia",
    uf: "BA",
    regiao: "no principal polo médico, educacional e comercial do Sudoeste Baiano",
    descriptionSnippet: "em Vitória da Conquista e Sudoeste da Bahia",
  },
  "campina-grande": {
    name: "Campina Grande",
    state: "Paraíba",
    uf: "PB",
    regiao: "no maior polo tecnológico, universitário e médico do interior do Nordeste",
    descriptionSnippet: "em Campina Grande e Agreste da Paraíba",
  },
  "sao-jose-dos-pinhais": {
    name: "São José dos Pinhais",
    state: "Paraná",
    uf: "PR",
    regiao: "no polo automotivo, aeroportuário e comercial da Região Metropolitana de Curitiba",
    descriptionSnippet: "em São José dos Pinhais e Grande Curitiba (PR)",
  },
  "limeira": {
    name: "Limeira",
    state: "São Paulo",
    uf: "SP",
    regiao: "no polo industrial, joalheiro e de serviços especializados do interior paulista",
    descriptionSnippet: "em Limeira e região de Piracicaba/Campinas (SP)",
  },
  "taubate": {
    name: "Taubaté",
    state: "São Paulo",
    uf: "SP",
    regiao: "em um dos maiores polos industriais, médicos e de serviços do Vale do Paraíba",
    descriptionSnippet: "em Taubaté e no Vale do Paraíba (SP)",
  },
  "mogi-das-cruzes": {
    name: "Mogi das Cruzes",
    state: "São Paulo",
    uf: "SP",
    regiao: "no principal polo médico, universitário e comercial do Alto Tietê",
    descriptionSnippet: "em Mogi das Cruzes e no Alto Tietê (SP)",
  },
  "porto-velho": {
    name: "Porto Velho",
    state: "Rondônia",
    uf: "RO",
    regiao: "na capital rondoniense e maior polo de serviços e agronegócio de Rondônia",
    descriptionSnippet: "em Porto Velho e região metropolitana de Rondônia",
  },
  "palmas": {
    name: "Palmas",
    state: "Tocantins",
    uf: "TO",
    regiao: "na capital tocantinense e principal centro médico, jurídico e empresarial do Tocantins",
    descriptionSnippet: "em Palmas e região central do Tocantins",
  },
  "canoas": {
    name: "Canoas",
    state: "Rio Grande do Sul",
    uf: "RS",
    regiao: "em um dos maiores polos industriais, médicos e de serviços da Grande Porto Alegre",
    descriptionSnippet: "em Canoas e Região Metropolitana de Porto Alegre (RS)",
  },
  "criciuma": {
    name: "Criciúma",
    state: "Santa Catarina",
    uf: "SC",
    regiao: "no maior polo econômico, médico e empresarial do Sul catarinense",
    descriptionSnippet: "em Criciúma e no Sul de Santa Catarina",
  },
  "foz-do-iguacu": {
    name: "Foz do Iguaçu",
    state: "Paraná",
    uf: "PR",
    regiao: "no polo turístico, comercial e de serviços da Tríplice Fronteira",
    descriptionSnippet: "em Foz do Iguaçu e Oeste do Paraná",
  },
  "ponta-grossa": {
    name: "Ponta Grossa",
    state: "Paraná",
    uf: "PR",
    regiao: "no principal polo econômico, logístico e médico dos Campos Gerais",
    descriptionSnippet: "em Ponta Grossa e nos Campos Gerais (PR)",
  },
  "anapolis": {
    name: "Anápolis",
    state: "Goiás",
    uf: "GO",
    regiao: "no polo farmacêutico, logístico e comercial do eixo Goiânia-Brasília",
    descriptionSnippet: "em Anápolis e no eixo econômico Goiânia-Brasília (GO)",
  },
  "montes-claros": {
    name: "Montes Claros",
    state: "Minas Gerais",
    uf: "MG",
    regiao: "no principal polo médico, universitário e comercial do Norte de Minas",
    descriptionSnippet: "em Montes Claros e no Norte de Minas Gerais",
  },
  "betim": {
    name: "Betim",
    state: "Minas Gerais",
    uf: "MG",
    regiao: "no grande polo automotivo, industrial e de serviços da Grande BH",
    descriptionSnippet: "em Betim e região metropolitana de Belo Horizonte (MG)",
  },
  "serra": {
    name: "Serra",
    state: "Espírito Santo",
    uf: "ES",
    regiao: "no maior polo industrial, logístico e comercial da Grande Vitória",
    descriptionSnippet: "na Serra e região metropolitana da Grande Vitória (ES)",
  },
  "campos-dos-goytacazes": {
    name: "Campos dos Goytacazes",
    state: "Rio de Janeiro",
    uf: "RJ",
    regiao: "no principal polo econômico, médico e universitário do Norte Fluminense",
    descriptionSnippet: "em Campos dos Goytacazes e Norte Fluminense (RJ)",
  },
  "vila-velha": {
    name: "Vila Velha",
    state: "Espírito Santo",
    uf: "ES",
    regiao: "no maior mercado residencial, médico e de serviços da Grande Vitória",
    descriptionSnippet: "em Vila Velha e região metropolitana de Vitória (ES)",
  },
  "feira-de-santana": {
    name: "Feira de Santana",
    state: "Bahia",
    uf: "BA",
    regiao: "no maior entroncamento comercial, médico e rodoviário do interior da Bahia",
    descriptionSnippet: "em Feira de Santana e centro-norte baiano",
  },
  "contagem": {
    name: "Contagem",
    state: "Minas Gerais",
    uf: "MG",
    regiao: "no principal eixo industrial, logístico e comercial da Região Metropolitana de Belo Horizonte",
    descriptionSnippet: "em Contagem e região metropolitana de Belo Horizonte (MG)",
  },
  "osasco": {
    name: "Osasco",
    state: "São Paulo",
    uf: "SP",
    regiao: "no grande polo corporativo, financeiro e de serviços da Zona Oeste da Grande São Paulo",
    descriptionSnippet: "em Osasco e Zona Oeste da Grande São Paulo",
  },
  "santo-andre": {
    name: "Santo André",
    state: "São Paulo",
    uf: "SP",
    regiao: "no polo comercial, médico e residencial de alto padrão do ABC Paulista",
    descriptionSnippet: "em Santo André e região do Grande ABC (SP)",
  },
  "sao-bernardo-do-campo": {
    name: "São Bernardo do Campo",
    state: "São Paulo",
    uf: "SP",
    regiao: "no coração econômico e industrial do Grande ABC Paulista",
    descriptionSnippet: "em São Bernardo do Campo e no Grande ABC (SP)",
  },
  "guarulhos": {
    name: "Guarulhos",
    state: "São Paulo",
    uf: "SP",
    regiao: "na segunda maior cidade paulista e maior polo logístico e industrial da Grande São Paulo",
    descriptionSnippet: "em Guarulhos e região metropolitana de São Paulo",
  },
  "uberaba": {
    name: "Uberaba",
    state: "Minas Gerais",
    uf: "MG",
    regiao: "no polo de serviços, medicina e agronegócio do Triângulo Mineiro",
    descriptionSnippet: "em Uberaba e no Triângulo Mineiro (MG)",
  },
  "franca": {
    name: "Franca",
    state: "São Paulo",
    uf: "SP",
    regiao: "no polo industrial, médico e de serviços do nordeste paulista",
    descriptionSnippet: "em Franca e nordeste do interior de São Paulo",
  },
  "itajai": {
    name: "Itajaí",
    state: "Santa Catarina",
    uf: "SC",
    regiao: "no maior polo portuário e logístico de Santa Catarina",
    descriptionSnippet: "em Itajaí e Foz do Rio Itajaí (SC)",
  },
  "chapeco": {
    name: "Chapecó",
    state: "Santa Catarina",
    uf: "SC",
    regiao: "no principal polo econômico e médico do Oeste catarinense",
    descriptionSnippet: "em Chapecó e no Oeste de Santa Catarina",
  },
  "cascavel": {
    name: "Cascavel",
    state: "Paraná",
    uf: "PR",
    regiao: "na capital do Oeste paranaense e polo de saúde e agronegócio",
    descriptionSnippet: "em Cascavel e região Oeste do Paraná",
  },
  "novo-hamburgo": {
    name: "Novo Hamburgo",
    state: "Rio Grande do Sul",
    uf: "RS",
    regiao: "no polo econômico e comercial do Vale dos Sinos",
    descriptionSnippet: "em Novo Hamburgo e no Vale dos Sinos (RS)",
  },
  "santa-maria": {
    name: "Santa Maria",
    state: "Rio Grande do Sul",
    uf: "RS",
    regiao: "no polo universitário, médico e militar da Região Central gaúcha",
    descriptionSnippet: "em Santa Maria e Região Central do Rio Grande do Sul",
  },
  "rio-de-janeiro": {
    name: "Rio de Janeiro",
    state: "Rio de Janeiro",
    uf: "RJ",
    regiao: "na capital fluminense e segundo maior polo de serviços do Brasil",
    descriptionSnippet: "no Rio de Janeiro (Zona Sul, Barra, Tijuca e Centro)",
  },
  "pelotas": {
    name: "Pelotas",
    state: "Rio Grande do Sul",
    uf: "RS",
    regiao: "no polo universitário e comercial da Zona Sul gaúcha",
    descriptionSnippet: "em Pelotas e Zona Sul do Rio Grande do Sul",
  },
  "bauru": {
    name: "Bauru",
    state: "São Paulo",
    uf: "SP",
    regiao: "no polo regional de saúde e serviços do centro-oeste paulista",
    descriptionSnippet: "em Bauru e região centro-oeste de São Paulo",
  },
  "jundiai": {
    name: "Jundiaí",
    state: "São Paulo",
    uf: "SP",
    regiao: "no eixo de alto padrão entre São Paulo e Campinas",
    descriptionSnippet: "em Jundiaí e região metropolitana paulista",
  },
  "piracicaba": {
    name: "Piracicaba",
    state: "São Paulo",
    uf: "SP",
    regiao: "no polo industrial e universitário do interior paulista",
    descriptionSnippet: "em Piracicaba e região do interior de São Paulo",
  },
  "teresina": {
    name: "Teresina",
    state: "Piauí",
    uf: "PI",
    regiao: "na capital piauiense e referência médica do Meio-Norte",
    descriptionSnippet: "em Teresina e região integrada do Piauí",
  },
  "sao-luis": {
    name: "São Luís",
    state: "Maranhão",
    uf: "MA",
    regiao: "na capital maranhense e principal polo comercial do Maranhão",
    descriptionSnippet: "em São Luís e ilha do Maranhão",
  },
  "belem": {
    name: "Belém",
    state: "Pará",
    uf: "PA",
    regiao: "na capital paraense e centro de serviços da Amazônia Oriental",
    descriptionSnippet: "em Belém e Região Metropolitana do Pará",
  },
  "manaus": {
    name: "Manaus",
    state: "Amazonas",
    uf: "AM",
    regiao: "na capital amazonense e principal polo econômico da Região Norte",
    descriptionSnippet: "em Manaus e região metropolitana do Amazonas",
  },
  "sao-jose-do-rio-preto": {
    name: "São José do Rio Preto",
    state: "São Paulo",
    uf: "SP",
    regiao: "no polo médico e comercial do noroeste paulista",
    descriptionSnippet: "em São José do Rio Preto e noroeste de São Paulo",
  },
  "aracaju": {
    name: "Aracaju",
    state: "Sergipe",
    uf: "SE",
    regiao: "na capital sergipana e polo econômico de Sergipe",
    descriptionSnippet: "em Aracaju e região metropolitana de Sergipe",
  },
  "maceio": {
    name: "Maceió",
    state: "Alagoas",
    uf: "AL",
    regiao: "na capital alagoana e principal mercado de serviços de Alagoas",
    descriptionSnippet: "em Maceió e região metropolitana de Alagoas",
  },
  "natal": {
    name: "Natal",
    state: "Rio Grande do Norte",
    uf: "RN",
    regiao: "na capital potiguar e polo comercial do Rio Grande do Norte",
    descriptionSnippet: "em Natal e região metropolitana do RN",
  },
  "joao-pessoa": {
    name: "João Pessoa",
    state: "Paraíba",
    uf: "PB",
    regiao: "na capital paraibana e polo em expansão no Nordeste",
    descriptionSnippet: "em João Pessoa e região metropolitana da Paraíba",
  },
  "cuiaba": {
    name: "Cuiabá",
    state: "Mato Grosso",
    uf: "MT",
    regiao: "na capital mato-grossense e centro econômico do agronegócio",
    descriptionSnippet: "em Cuiabá e Várzea Grande (MT)",
  },
  "campo-grande": {
    name: "Campo Grande",
    state: "Mato Grosso do Sul",
    uf: "MS",
    regiao: "na capital sul-mato-grossense e polo de serviços do Centro-Oeste",
    descriptionSnippet: "em Campo Grande e região do Mato Grosso do Sul",
  },
  "vitoria": {
    name: "Vitória",
    state: "Espírito Santo",
    uf: "ES",
    regiao: "na capital capixaba e Região Metropolitana da Grande Vitória",
    descriptionSnippet: "em Vitória e na Grande Vitória (ES)",
  },
  "balneario-camboriu": {
    name: "Balneário Camboriú",
    state: "Santa Catarina",
    uf: "SC",
    regiao: "no Litoral Norte catarinense e polo de alto padrão",
    descriptionSnippet: "em Balneário Camboriú e Litoral Norte de Santa Catarina",
  },
  "fortaleza": {
    name: "Fortaleza",
    state: "Ceará",
    uf: "CE",
    regiao: "na capital cearense e polo comercial do Ceará",
    descriptionSnippet: "em Fortaleza e região metropolitana do Ceará",
  },
  "salvador": {
    name: "Salvador",
    state: "Bahia",
    uf: "BA",
    regiao: "na capital baiana e maior mercado da Bahia",
    descriptionSnippet: "em Salvador e região metropolitana da Bahia",
  },
  "recife": {
    name: "Recife",
    state: "Pernambuco",
    uf: "PE",
    regiao: "na capital pernambucana e maior polo médico do Nordeste",
    descriptionSnippet: "em Recife e região metropolitana de Pernambuco",
  },
  "niteroi": {
    name: "Niterói",
    state: "Rio de Janeiro",
    uf: "RJ",
    regiao: "na Baía de Guanabara e polo fluminense de alto padrão",
    descriptionSnippet: "em Niterói e Região Oceânica do Rio de Janeiro",
  },
  "goiania": {
    name: "Goiânia",
    state: "Goiás",
    uf: "GO",
    regiao: "na capital goiana e coração do Centro-Oeste",
    descriptionSnippet: "em Goiânia e região metropolitana de Goiás",
  },
  "sao-jose-dos-campos": {
    name: "São José dos Campos",
    state: "São Paulo",
    uf: "SP",
    regiao: "no Vale do Paraíba e polo de alta tecnologia",
    descriptionSnippet: "em São José dos Campos e região do Vale do Paraíba",
  },
  "sorocaba": {
    name: "Sorocaba",
    state: "São Paulo",
    uf: "SP",
    regiao: "no polo industrial do interior paulista",
    descriptionSnippet: "em Sorocaba e região metropolitana do interior de SP",
  },
  "curitiba": {
    name: "Curitiba",
    state: "Paraná",
    uf: "PR",
    regiao: "na capital paranaense e região metropolitana",
    descriptionSnippet: "em Curitiba e região metropolitana do Paraná",
  },
  "joinville": {
    name: "Joinville",
    state: "Santa Catarina",
    uf: "SC",
    regiao: "no maior polo econômico e industrial de Santa Catarina",
    descriptionSnippet: "no maior polo econômico de Santa Catarina",
  },
  "belo-horizonte": {
    name: "Belo Horizonte",
    state: "Minas Gerais",
    uf: "MG",
    regiao: "na capital mineira e polo comercial de Minas Gerais",
    descriptionSnippet: "em Belo Horizonte (BH) e região metropolitana de Minas Gerais",
  },
  "brasilia": {
    name: "Brasília",
    state: "Distrito Federal",
    uf: "DF",
    regiao: "no Distrito Federal e cidades-satélites",
    descriptionSnippet: "em Brasília e em todo o Distrito Federal",
  },
  "uberlandia": {
    name: "Uberlândia",
    state: "Minas Gerais",
    uf: "MG",
    regiao: "no Triângulo Mineiro",
    descriptionSnippet: "em Uberlândia e no Triângulo Mineiro",
  },
  "juiz-de-fora": {
    name: "Juiz de Fora",
    state: "Minas Gerais",
    uf: "MG",
    regiao: "na Zona da Mata mineira",
    descriptionSnippet: "em Juiz de Fora e Zona da Mata de Minas Gerais",
  },
  "guarapuava": {
    name: "Guarapuava",
    state: "Paraná",
    uf: "PR",
    regiao: "no centro-sul paranaense",
    descriptionSnippet: "em Guarapuava e região centro-sul do Paraná",
  },
  "porto-alegre": {
    name: "Porto Alegre",
    state: "Rio Grande do Sul",
    uf: "RS",
    regiao: "na capital gaúcha e região metropolitana",
    descriptionSnippet: "em Porto Alegre e região metropolitana do Rio Grande do Sul",
  },
  "sao-paulo": {
    name: "São Paulo",
    state: "São Paulo",
    uf: "SP",
    regiao: "na capital paulista e maior mercado do Brasil",
    descriptionSnippet: "em São Paulo capital e Grande SP",
  },
};

export default function CityHubLanding() {
  const { cidade } = useParams();
  const slug = cidade?.toLowerCase() || "curitiba";
  const cityInfo = CITIES_METADATA[slug] || {
    name: slug.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
    state: "Brasil",
    uf: "BR",
    regiao: "na sua região",
    descriptionSnippet: `em ${slug}`,
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [cidade]);

  const waMsg = `Olá, Leonardo! Gostaria de um diagnóstico de Google Meu Negócio e Google Ads para minha empresa em ${cityInfo.name} - ${cityInfo.uf}.`;
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}`;

  const pageTitle = `Google Meu Negócio e Google Ads em ${cityInfo.name} - ${cityInfo.uf} | Leonardo Brasil`;
  const pageDesc = `Especialista em Google Meu Negócio e Google Ads ${cityInfo.descriptionSnippet}. Posicionamento no Top 3 do Google Maps e anúncios de alta conversão no WhatsApp.`;
  const canonicalUrl = `https://leobrasil.com.br/cidades/${slug}`;

  const niches = locationsData.NICHES.slice(0, 12);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `Como colocar minha empresa no Top 3 do Google Maps em ${cityInfo.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `A liderança no Google Maps em ${cityInfo.name} exige alinhamento de 6 pilares: consistência cadastral de Nome, Endereço e Telefone (NAP), categorias primárias e secundárias estratégicas, descrição geolocalizada, catálogo de produtos/serviços e fluxo constante de avaliações 5 estrelas de clientes reais atendidos.`,
        },
      },
      {
        "@type": "Question",
        name: `Vale a pena investir em Google Ads para negócios locais em ${cityInfo.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Sim. O mercado de ${cityInfo.name} possui alta demanda de buscas comerciais no Google. Com campanhas de pesquisa focadas em palavras-chave fundo de funil e termos negativos diários, o Google Ads atrai contatos qualificados no WhatsApp com custo por lead muito inferior a canais tradicionais.`,
        },
      },
      {
        "@type": "Question",
        name: `Como funciona a consultoria de Leonardo Brasil para empresas de ${cityInfo.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `Através de auditoria independente, reestruturação técnica do perfil da empresa no Google, implementação de campanhas de alta intenção e treinamento da equipe para converter visitantes do mapa em contratos no WhatsApp.`,
        },
      },
    ],
  };

  const localServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `Leonardo Brasil — Google Meu Negócio e Google Ads em ${cityInfo.name}`,
    description: pageDesc,
    url: canonicalUrl,
    telephone: `+${WHATSAPP_NUMBER}`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: cityInfo.name,
      addressRegion: cityInfo.uf,
      addressCountry: "BR",
    },
    areaServed: {
      "@type": "City",
      name: cityInfo.name,
    },
  };

  return (
    <div className="min-h-screen bg-ink text-text font-sans selection:bg-accent selection:text-white">
      <SeoHead
        title={pageTitle}
        description={pageDesc}
        keywords={`google meu negócio ${cityInfo.name.toLowerCase()}, consultor google ads ${cityInfo.name.toLowerCase()}, especialista google maps ${cityInfo.name.toLowerCase()}, seo local ${cityInfo.name.toLowerCase()}, gestão de google ads ${cityInfo.name.toLowerCase()}, agência google ads ${cityInfo.name.toLowerCase()}`}
        canonicalUrl={canonicalUrl}
        schema={[faqSchema, localServiceSchema]}
      />

      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-line bg-ink/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 font-extrabold tracking-tight hover:text-accent transition-colors">
            <span className="grid place-items-center w-8 h-8 rounded-lg bg-accent/15 border border-accent/30">
              <svg viewBox="0 0 48 48" className="w-[18px] h-[18px]" fill="none">
                <rect x="6" y="9" width="36" height="9" rx="4" fill="#3b82f6" opacity="0.4" />
                <rect x="13" y="21" width="22" height="9" rx="4" fill="#3b82f6" opacity="0.7" />
                <rect x="20" y="33" width="8" height="9" rx="4" fill="#60a5fa" />
              </svg>
            </span>
            Leonardo Brasil
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/cidades" className="text-xs font-semibold text-muted hover:text-text transition-colors">
              Todas as Cidades
            </Link>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold bg-accent text-white px-4 py-2 rounded-full hover:bg-accent-600 transition-all shadow-sm"
            >
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section className="relative py-16 sm:py-24 border-b border-line bg-gradient-to-b from-blue-50/50 via-white to-white">
          <div className="mx-auto max-w-4xl px-5 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-bold text-accent-400 mb-6 uppercase tracking-wider">
              <span>{cityInfo.name} - {cityInfo.uf}</span>
              <span>•</span>
              <span>SEO Local & Tráfego Pago</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-text leading-[1.1] mb-6">
              Especialista em Google Meu Negócio e Google Ads em{" "}
              <span className="text-accent">{cityInfo.name}</span>
            </h1>

            <p className="text-base sm:text-xl text-muted leading-relaxed max-w-2xl mx-auto mb-8">
              Coloque sua clínica, escritório ou empresa no <strong>Top 3 do Google Maps</strong> e anuncie na primeira página da busca com anúncios de alta conversão direcionados para o seu WhatsApp {cityInfo.regiao}.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-7 py-4 text-sm font-bold text-white shadow-lg shadow-accent/25 hover:bg-accent-600 transition-all"
              >
                Solicitar Avaliação em {cityInfo.name}
              </a>
              <Link
                to="/auditoria-perfil-google"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-line bg-panel px-7 py-4 text-sm font-bold text-text hover:border-accent transition-all"
              >
                Fazer Raio-X Gratuito do Perfil
              </Link>
            </div>
          </div>
        </section>

        {/* 3 PILARES COMERCIAIS */}
        <section className="py-16 md:py-20 border-b border-line">
          <div className="mx-auto max-w-6xl px-5">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2 block">
                Soluções Completas
              </span>
              <h2 className="text-3xl font-black text-text">
                Como Escalamos o Faturamento de Empresas em {cityInfo.name}
              </h2>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-2xl border border-line p-8 bg-panel hover:border-accent/40 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent font-black text-lg mb-6">
                    01
                  </div>
                  <h3 className="text-xl font-bold text-text mb-3">
                    Top 3 no Google Maps ({cityInfo.name})
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    Auditoria cirúrgica do Perfil da Empresa no Google, correção de inconsistências cadastrais, escolha precisa da categoria primária e estratégia de avaliações para dominar o mapa de {cityInfo.name}.
                  </p>
                </div>
                <div className="mt-6 pt-6 border-t border-line">
                  <Link to="/google-meu-negocio" className="text-xs font-bold text-accent hover:underline">
                    Ver Otimização de Perfil →
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-line p-8 bg-panel hover:border-accent/40 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent font-black text-lg mb-6">
                    02
                  </div>
                  <h3 className="text-xl font-bold text-text mb-3">
                    Gestão de Google Ads Local
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    Campanhas na Rede de Pesquisa e Extensão de Local no Maps. Foco em palavras-chave fundo de funil (com urgência e intenção de contratação em {cityInfo.name}) e blindagem diária contra cliques de curiosos.
                  </p>
                </div>
                <div className="mt-6 pt-6 border-t border-line">
                  <Link to="/google-ads" className="text-xs font-bold text-accent hover:underline">
                    Ver Gestão de Google Ads →
                  </Link>
                </div>
              </div>

              <div className="rounded-2xl border border-line p-8 bg-panel hover:border-accent/40 transition-all flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent font-black text-lg mb-6">
                    03
                  </div>
                  <h3 className="text-xl font-bold text-text mb-3">
                    Auditoria & Recuperação de Perfil
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    Teve seu perfil suspenso pelo Google em {cityInfo.name} ou percebeu queda repentina nas ligações? Diagnosticamos penalizações e conduzimos o recurso técnico formal perante o suporte do Google.
                  </p>
                </div>
                <div className="mt-6 pt-6 border-t border-line">
                  <Link to="/recuperar-perfil-suspenso-google" className="text-xs font-bold text-accent hover:underline">
                    Ver Recuperação de Perfil →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* NICHOS ATENDIDOS NA CIDADE */}
        <section className="py-16 md:py-20 border-b border-line bg-panel-2">
          <div className="mx-auto max-w-6xl px-5">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-accent mb-2 block">
                Especialidades Setoriais
              </span>
              <h2 className="text-3xl font-black text-text">
                Nichos Estruturados em {cityInfo.name}
              </h2>
              <p className="text-sm text-muted mt-2">
                Arquitetura de busca local e campanhas validadas para os maiores mercados locais:
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {niches.map((niche) => (
                <Link
                  key={niche.slug}
                  to={`/google-meu-negocio/${niche.slug}/${cityInfo.uf.toLowerCase()}/${slug}`}
                  className="rounded-xl border border-line bg-panel p-4 hover:border-accent hover:shadow-sm transition-all flex items-center gap-3"
                >
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-sm font-semibold text-text">
                    {niche.nome} em {cityInfo.name}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ DA CIDADE */}
        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-4xl px-5">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-black text-text">
                Perguntas Frequentes sobre Google em {cityInfo.name}
              </h2>
            </div>

            <div className="space-y-4">
              {faqSchema.mainEntity.map((item, idx) => (
                <div key={idx} className="rounded-xl border border-line p-6 bg-panel">
                  <h3 className="text-base font-bold text-text mb-2">{item.name}</h3>
                  <p className="text-sm text-muted leading-relaxed">{item.acceptedAnswer.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
