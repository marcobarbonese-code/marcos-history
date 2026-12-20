// Zone geografico-culturali: [codice, nome]
const ZONE = [['E','Europa'],['M','Medio Oriente'],['S','Asia meridionale'],['O','Asia orientale'],['F','Africa'],['N','Americhe'],['P','Oceania']];

// Date incerte (n = nascita, m = morte): nella timeline il tratto va da 3 anni prima a 3 anni dopo l'anno indicato.
// L'anno nei dati è già la media delle stime. In app si cambia con Modifica; la verifica Wikidata segnala le incertezze.
const INCERTE = {
  'Mimar Sinan':['n'],'Tulsidas':['n'],'Izumo no Okuni':['n','m'],'Vincenzo Galilei':['n'],
  'Reza Abbasi':['n'],'Mulla Sadra':['n'],'Palestrina':['n'],'Tintoretto':['n'],
  'Federico Barocci':['n'],'El Greco':['n'],'Artemisia Gentileschi':['m']
};

// Periodi di riferimento (anni approssimativi: in app si modificano o si recuperano da Wikidata)
// [nome, inizio, fine]
const PERIODI = [
  ['Umanesimo',1350,1450],['Rinascimento',1400,1600],['Manierismo',1520,1600],
  ['Riforma e Controriforma',1517,1648],['Caravaggismo',1600,1650],['Barocco',1600,1750],
  ['Illuminismo',1715,1789],['Neoclassicismo',1750,1830],['Romanticismo',1800,1850],
  ['Impressionismo',1860,1886],['Decadentismo',1880,1914],['Cubismo',1907,1914],
  ['Surrealismo',1924,1945],['Dinastia Ming',1368,1644],['Azuchi-Momoyama',1568,1603],
  ['Periodo Edo',1603,1868]
];

// Tag iniziali dei personaggi (un personaggio può averne più d'uno; in app si modificano)
const TAGS = {
  'Caravaggio':['pittore'],'Tintoretto':['pittore'],'Federico Barocci':['pittore'],'El Greco':['pittore'],
  'Ludovico Carracci':['pittore'],'Agostino Carracci':['pittore','incisore'],'Annibale Carracci':['pittore'],
  'Orazio Gentileschi':['pittore'],'Rubens':['pittore'],'Guido Reni':['pittore'],'Artemisia Gentileschi':['pittore'],
  'Carlo Maderno':['architetto'],'Bernini':['scultore','architetto'],'Mimar Sinan':['architetto'],
  'Kanō Eitoku':['pittore'],'Reza Abbasi':['pittore'],'Dong Qichang':['pittore','calligrafo'],'Bichitr':['pittore'],
  'Torquato Tasso':['poeta'],'Giambattista Marino':['poeta'],'Cervantes':['scrittore','poeta'],
  'Lope de Vega':['drammaturgo','poeta'],'Shakespeare':['drammaturgo','poeta'],'Tulsidas':['poeta'],
  'Tang Xianzu':['drammaturgo'],'Izumo no Okuni':['attore'],
  'Palestrina':['compositore'],'Vincenzo Galilei':['compositore','liutista'],'Gesualdo da Venosa':['compositore'],
  'Monteverdi':['compositore'],
  'Giordano Bruno':['filosofo'],'Francis Bacon':['filosofo'],'Galileo Galilei':['scienziato'],
  'Li Shizhen':['medico'],'Matteo Ricci':['gesuita','matematico'],'Mulla Sadra':['filosofo','teologo']
};
