const AREE = [
  { id: 'arte', nome: 'Arte e architettura', colore: '#e0803a' },
  { id: 'lett', nome: 'Letteratura e teatro', colore: '#3f9d6b' },
  { id: 'musica', nome: 'Musica', colore: '#a45ec4' },
  { id: 'pensiero', nome: 'Filosofia, scienza, spiritualità', colore: '#3d7fd0' }
];

// [nome, nascita, morte, area, importanza 1-3, zona (vedi ZONE in riferimenti.js: E Europa, M Medio Oriente, S Asia meridionale, O Asia orientale, F Africa, N Americhe, P Oceania), soloAttivita]
const PERSONE = [
  ['Caravaggio',1571,1610,'arte',1,'E'], ['Tintoretto',1518,1594,'arte',2,'E'],
  ['Federico Barocci',1535,1612,'arte',3,'E'], ['El Greco',1541,1614,'arte',2,'E'],
  ['Ludovico Carracci',1555,1619,'arte',3,'E'], ['Agostino Carracci',1557,1602,'arte',3,'E'],
  ['Annibale Carracci',1560,1609,'arte',2,'E'], ['Orazio Gentileschi',1563,1639,'arte',3,'E'],
  ['Rubens',1577,1640,'arte',1,'E'], ['Guido Reni',1575,1642,'arte',2,'E'],
  ['Artemisia Gentileschi',1593,1653,'arte',2,'E'], ['Carlo Maderno',1556,1629,'arte',3,'E'],
  ['Bernini',1598,1680,'arte',1,'E'], ['Mimar Sinan',1489,1588,'arte',2,'M'],
  ['Kanō Eitoku',1543,1590,'arte',3,'O'], ['Reza Abbasi',1565,1635,'arte',3,'M'],
  ['Dong Qichang',1555,1636,'arte',3,'O'], ['Bichitr',1610,1660,'arte',3,'S',true],
  ['Torquato Tasso',1544,1595,'lett',2,'E'], ['Giambattista Marino',1569,1625,'lett',3,'E'],
  ['Cervantes',1547,1616,'lett',1,'E'], ['Lope de Vega',1562,1635,'lett',2,'E'],
  ['Shakespeare',1564,1616,'lett',1,'E'], ['Tulsidas',1532,1623,'lett',3,'S'],
  ['Tang Xianzu',1550,1616,'lett',3,'O'], ['Izumo no Okuni',1572,1613,'lett',3,'O'],
  ['Palestrina',1525,1594,'musica',2,'E'], ['Vincenzo Galilei',1520,1591,'musica',3,'E'],
  ['Gesualdo da Venosa',1566,1613,'musica',3,'E'], ['Monteverdi',1567,1643,'musica',1,'E'],
  ['Giordano Bruno',1548,1600,'pensiero',2,'E'], ['Francis Bacon',1561,1626,'pensiero',2,'E'],
  ['Galileo Galilei',1564,1642,'pensiero',1,'E'], ['Li Shizhen',1518,1593,'pensiero',3,'O'],
  ['Matteo Ricci',1552,1610,'pensiero',2,'O'], ['Mulla Sadra',1571,1640,'pensiero',3,'M']
].map(([nome, n, m, area, imp, zona, att]) => ({ nome, n, m, area, imp, zona, att }));

// [anno, titolo, importanza, categoria: p politici, s sociali/religiosi, c culturali, i invenzioni]
const EVENTI = [
  [1571,'Lepanto',1,'p'],[1572,'Notte di San Bartolomeo',2,'s'],[1582,'Calendario gregoriano',2,'s'],
  [1588,'Invincibile Armata',1,'p'],[1598,'Editto di Nantes',2,'s'],[1599,'Globe Theatre',3,'c'],
  [1600,'Rogo di Giordano Bruno',2,'s'],[1600,'Sekigahara',2,'p'],[1603,'Muore Elisabetta I',2,'p'],
  [1605,'Don Chisciotte',2,'c'],[1607,'Orfeo di Monteverdi',3,'c'],[1607,'Jamestown',2,'p'],
  [1609,'Cannocchiale di Galileo',1,'i'],[1610,'Sidereus Nuncius',3,'i']
];
