// Zone geografico-culturali: [codice, nome]
const ZONE = [['E','Europa'],['M','Medio Oriente'],['S','Asia meridionale'],['O','Asia orientale'],['F','Africa'],['N','Americhe'],['P','Oceania']];

// Date incerte (n = nascita, m = morte): nella timeline il tratto va da 3 anni prima a 3 anni dopo l'anno indicato.
// L'anno nei dati è già la media delle stime. In app si cambia con Modifica; la verifica Wikidata segnala le incertezze.
const INCERTE = {
  'Mimar Sinan':['n'],'Tulsidas':['n'],'Izumo no Okuni':['n','m'],'Vincenzo Galilei':['n'],
  'Reza Abbasi':['n'],'Mulla Sadra':['n'],'Palestrina':['n'],'Tintoretto':['n'],
  'Federico Barocci':['n'],'El Greco':['n'],'Artemisia Gentileschi':['m'],
  'Giorgione':['n'],'Tiziano':['n'],'Bruegel il Vecchio':['n'],'Rabelais':['n'],'Josquin Desprez':['n'],
  'Adrian Willaert':['n'],'William Byrd':['n'],'Erasmo da Rotterdam':['n'],'Behzad':['n'],
  "Wu Cheng'en":['n'],'Fuzûlî':['n']
};

// Periodi di riferimento (anni approssimativi: in app si modificano o si recuperano da Wikidata)
// [nome, inizio, fine]
const PERIODI = [
  ['Umanesimo',1350,1450],['Rinascimento',1400,1600],['Manierismo',1520,1600],
  ['Riforma e Controriforma',1517,1648],['Caravaggismo',1600,1650],['Barocco',1600,1750],
  ['Illuminismo',1715,1789],['Neoclassicismo',1750,1830],['Romanticismo',1800,1850],
  ['Impressionismo',1860,1886],['Decadentismo',1880,1914],['Cubismo',1907,1914],
  ['Surrealismo',1924,1945],['Dinastia Ming',1368,1644],['Azuchi-Momoyama',1568,1603],
  ['Periodo Edo',1603,1868],
  // versione 2 (quarto valore = 2): arco 1400–2000 del file età_moderna.odt; chi ha già un elenco salvato riceve solo i periodi nuovi
  ['Primo Rinascimento',1400,1490,2],['Alto Rinascimento',1490,1527,2],['Spedizioni di Zheng He',1405,1433,2],
  ['Grandi esplorazioni',1415,1522,2],['Impero timuride',1370,1507,2],['Impero azteco',1428,1521,2],
  ['Impero inca',1438,1533,2],['Apogeo ottomano',1453,1566,2],['Periodo Sengoku',1467,1615,2],
  ['Età moderna',1492,1789,2],['Impero safavide',1501,1736,2],['Impero moghul',1526,1857,2],
  ['Rivoluzione scientifica',1543,1687,2],['Sakoku',1639,1853,2],['Dinastia Qing',1644,1912,2],
  ['Assolutismo',1643,1715,2],['Rococò',1715,1775,2],['Dominio britannico in India',1757,1947,2],
  ['Rivoluzione industriale',1760,1840,2],['Rivoluzione americana',1765,1783,2],
  ['Rivoluzione francese',1789,1799,2],['Età contemporanea',1789,2000,2],['Età napoleonica',1799,1815,2],
  ['Grande divergenza',1800,1900,2],['Restaurazione',1815,1848,2],['Risorgimento',1815,1871,2],
  ['Realismo',1840,1880,2],['Periodo Meiji',1868,1912,2],['Seconda rivoluzione industriale',1870,1914,2],
  ['Belle Époque',1871,1914,2],['Imperialismo',1870,1914,2],['Art Nouveau',1890,1910,2],
  ['Espressionismo',1905,1925,2],['Futurismo',1909,1944,2],['Rivoluzione cinese',1911,1949,2],
  ['Prima guerra mondiale',1914,1918,2],['Dadaismo',1916,1924,2],['Periodo tra le due guerre',1918,1939,2],
  ['Seconda guerra mondiale',1939,1945,2],['Decolonizzazione',1945,1975,2],['Guerra fredda',1947,1991,2],
  ['Rivoluzione digitale',1970,2000,2]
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
  'Li Shizhen':['medico'],'Matteo Ricci':['gesuita','matematico'],'Mulla Sadra':['filosofo','teologo'],
  'Leonardo da Vinci':['pittore','scienziato','inventore'],'Dürer':['pittore','incisore'],
  'Michelangelo':['pittore','scultore','architetto','poeta'],'Giorgione':['pittore'],'Raffaello':['pittore','architetto'],
  'Tiziano':['pittore'],'Correggio':['pittore'],'Andrea Palladio':['architetto'],'Bruegel il Vecchio':['pittore'],
  'Paolo Veronese':['pittore'],'Ludovico Ariosto':['poeta'],'Rabelais':['scrittore'],'Montaigne':['scrittore','filosofo'],
  'Edmund Spenser':['poeta'],'Josquin Desprez':['compositore'],'Adrian Willaert':['compositore'],
  'Orlando di Lasso':['compositore'],'William Byrd':['compositore'],'Erasmo da Rotterdam':['filosofo','teologo'],
  'Machiavelli':['filosofo','scrittore'],'Copernico':['scienziato'],'Tommaso Moro':['filosofo','statista'],
  'Martin Lutero':['teologo'],'Giovanni Calvino':['teologo'],'Andrea Vesalio':['medico'],'Tycho Brahe':['scienziato'],
  'Behzad':['pittore'],'Wen Zhengming':['pittore','calligrafo','poeta'],'Abd al-Samad':['pittore'],
  "Wu Cheng'en":['scrittore'],'Fuzûlî':['poeta'],'Wang Yangming':['filosofo'],
  'Solimano il Magnifico':['sovrano'],'Akbar il Grande':['sovrano']
};
