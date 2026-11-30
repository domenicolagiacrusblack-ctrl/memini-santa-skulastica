// Dati del gioco: 4 memini, ognuno con 4 soggetti presi da 4 opere di 4 sale diverse.
// Nessuna opera compare in due memini.
// "alias" = risposte accettate. Il confronto ignora maiuscole, accenti e punteggiatura
// e tollera piccoli errori di battitura. L'ordine delle risposte non conta.
const SALE = {
  polese:     "La collezione Polese",
  peucezi:    "Antiche genti di Puglia: i Peucezi",
  preistoria: "Preistoria e protostoria in Terra di Bari",
  iapigi:     "Iapigi e Greci nella Puglia antica",
  bari:       "Archeologia di Bari"
};

const MEMINI = [
  {
    id: 1,
    img: "assets/memini/memino1.jpg",
    formato: "La chat di famiglia",
    titolo: "Il gruppo di famiglia alle 7 del mattino",
    soggetti: [
      { ruolo: "Zia Nunzia", opera: "Coperchio del sepolcro di Adriana Gerumda", sala: "bari", foto: "assets/opere/adriana.jpg",
        nota: "XVI secolo. Il volto scolpito è quello della badessa Adriana Gerumda, sepolta nel monastero di Santa Scolastica.",
        alias: ["adriana gerumda", "gerumda", "sepolcro", "coperchio del sepolcro", "lastra tombale", "badessa", "coperchio", "sepolcro di adriana", "lapide"] },
      { ruolo: "Zio Mimmo", opera: "Bronzetto di Apollo", sala: "peucezi", foto: "assets/opere/apollo.jpg",
        nota: "Prima metà del V secolo a.C. Il dio, giovane e muscoloso, avanza reggendo l'arco con la sinistra.",
        alias: ["bronzetto", "apollo", "bronzetto di apollo", "statuetta di apollo", "statuetta in bronzo", "apollo in bronzo"] },
      { ruolo: "Vale", opera: "Testina femminile in argilla dalla Grotta di Cala Scizzo", sala: "preistoria", foto: "assets/opere/testina.jpg",
        nota: "Torre a Mare, 5000-4000 a.C. Il volto ha uno schema a T naso-fronte ed è incorniciato da una lunga chioma.",
        alias: ["testina", "testina femminile", "testina in argilla", "testina di argilla", "cala scizzo", "testina di cala scizzo", "testa in argilla", "testina neolitica"] },
      { ruolo: "Nonna", opera: "Oinochoe configurata a testa femminile", sala: "iapigi", foto: "assets/opere/oinochoe.jpg",
        nota: "Una brocca per il vino a forma di testa di donna, sormontata da una statuetta.",
        alias: ["oinochoe", "oinochoe a testa femminile", "oinochoe configurata", "enochoe", "oinokoe", "brocca a testa femminile", "testa femminile"] }
    ]
  },
  {
    id: 2,
    img: "assets/memini/memino2.jpg",
    formato: "Starter pack",
    titolo: "Starter pack: l'influencer barese",
    soggetti: [
      { ruolo: "La posa con le ali", opera: "Afrodite nella conchiglia", sala: "polese", foto: "assets/opere/afrodite.jpg",
        nota: "Terracotta figurata, III-II secolo a.C.",
        alias: ["afrodite", "afrodite nella conchiglia", "venere", "venere nella conchiglia", "conchiglia"] },
      { ruolo: "Il video unboxing", opera: "Cratere a campana con la nascita di Elena", sala: "bari", foto: "assets/opere/elena.jpg",
        nota: "380-370 a.C., da corso Vittorio Emanuele. Parodia teatrale (fliacica): Elena esce da un enorme uovo appena rotto con un'ascia.",
        alias: ["nascita di elena", "elena", "cratere con elena", "cratere fliacico", "uovo", "elena nell uovo", "cratere di corso vittorio emanuele", "leda", "cratere a campana"] },
      { ruolo: "La torta a 4 piani per il cane", opera: "Askos canosino a decorazione plastica e policroma", sala: "iapigi", foto: "assets/opere/askos.jpg",
        nota: "Canosa di Puglia, ipogeo Varrese, 300-250 a.C. Sul vaso sono applicate statuette, protomi di cavallo e un volto.",
        alias: ["askos", "askos canosino", "askos di canosa", "vaso canosino", "askos policromo", "ascos"] },
      { ruolo: "Il matcha da 7 euro", opera: "Tazze in ceramica dipinta di Serra d'Alto", sala: "preistoria", foto: "assets/opere/tazze.jpg",
        nota: "4500 a.C. circa. Ceramica fine con decorazione dipinta a meandri e spirali.",
        alias: ["tazze", "tazza", "tazze serra d alto", "serra d alto", "tazze di serra d alto", "tazze dipinte", "tazze in ceramica", "ceramica di serra d alto"] }
    ]
  },
  {
    id: 3,
    img: "assets/memini/memino3.jpg",
    formato: "Il fidanzato distratto",
    titolo: "Il Black Friday",
    soggetti: [
      { ruolo: "Il Black Friday", opera: "Pendaglio in oro con leprotto in corsa", sala: "peucezi", foto: "assets/opere/leprotto.jpg",
        nota: "VI secolo a.C., probabilmente importato dalla Grecia orientale.",
        alias: ["pendaglio", "pendaglio in oro", "pendaglio d oro", "leprotto", "pendaglio con leprotto", "lepre", "leprotto in corsa", "pendente", "ciondolo"] },
      { ruolo: "Io", opera: "Cratere a campana con satiro e menade", sala: "polese", foto: "assets/opere/satiro.jpg",
        nota: "Ceramica lucana a figure rosse, 390-365 a.C. Una menade e un satiro danzano al suono dei tamburelli mentre Dioniso guarda.",
        alias: ["cratere a campana", "satiro", "cratere con satiro", "satiro e menade", "menade", "danza", "cratere lucano", "dioniso"] },
      { ruolo: "Il mio conto in banca", opera: "Testa in marmo bifronte (erma)", sala: "bari", foto: "assets/opere/erma.jpg",
        nota: "I-II secolo d.C., dall'area archeologica di San Pietro. Due volti, uno giovane e uno anziano: era la parte finale di una fontana.",
        alias: ["testa bifronte", "erma", "erma bifronte", "testa in marmo", "testa di marmo", "testa in marmo bifronte", "bifronte", "giano"] },
      { ruolo: "Il corriere", opera: "Cratere a colonnette con Eracle e le Amazzoni", sala: "iapigi", foto: "assets/opere/cavaliere.jpg",
        nota: "Ceramica lucana a figure rosse da Ceglie del Campo, 410-380 a.C. Eracle a colloquio con Ippolita, regina delle Amazzoni.",
        alias: ["cratere a colonnette", "colonnette", "amazzoni", "amazzone", "ippolita", "eracle", "cavaliere", "cratere con cavallo"] }
    ]
  },
  {
    id: 4,
    img: "assets/memini/memino4.jpg",
    formato: "Il mercatino dell'usato",
    titolo: "Regali di Natale riciclati",
    soggetti: [
      { ruolo: "Cappello di Babbo Natale, 15 €", opera: "Elmo in bronzo apulo del tipo «a pileo»", sala: "polese", foto: "assets/opere/elmo.jpg",
        nota: "IV secolo a.C. Sulla calotta conica sono applicate in lamina una testa di Medusa, un cane e un cinghiale; ai lati, due alette crestate.",
        alias: ["elmo", "elmo a pileo", "elmo apulo", "elmo in bronzo", "elmo di bronzo", "pileo", "elmo conico"] },
      { ruolo: "Padella antiaderente XXL, 20 €", opera: "Scudo dalla tomba IV di Noicattaro", sala: "peucezi", foto: "assets/opere/scudo.jpg",
        nota: "Fa parte del ricco corredo di un guerriero della tomba IV di Noicattaro, con elementi di armatura importati dal Peloponneso.",
        alias: ["scudo", "scudo in bronzo", "scudo di bronzo", "scudo di noicattaro", "scudo da noicattaro", "noicattaro", "clipeo"] },
      { ruolo: "Ferri da stiro vintage, 8 €", opera: "Asce in bronzo a cannone", sala: "preistoria", foto: "assets/opere/asce.jpg",
        nota: "Età del Bronzo Finale, X secolo a.C. Asce del tipo «Manduria», con occhiello laterale e costolature sulla lama.",
        alias: ["asce", "ascia", "asce in bronzo", "ascia in bronzo", "asce a cannone", "asce di bronzo", "asce tipo manduria", "accette"] },
      { ruolo: "Annaffiatoio di design, 45 €", opera: "Vaso filtro daunio", sala: "iapigi", foto: "assets/opere/vasofiltro.jpg",
        nota: "Ceramica daunia a decorazione geometrica da Canosa di Puglia, 550-400 a.C.",
        alias: ["vaso filtro", "vaso a filtro", "vaso daunio", "vaso filtro daunio", "filtro", "ceramica daunia"] }
    ]
  }
];
