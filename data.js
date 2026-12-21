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
  ['Matteo Ricci',1552,1610,'pensiero',2,'O'], ['Mulla Sadra',1571,1640,'pensiero',3,'M'],
  // XVI secolo (fonti/500.odt)
  ['Leonardo da Vinci',1452,1519,'arte',1,'E'], ['Dürer',1471,1528,'arte',1,'E'],
  ['Michelangelo',1475,1564,'arte',1,'E'], ['Giorgione',1478,1510,'arte',2,'E'],
  ['Raffaello',1483,1520,'arte',1,'E'], ['Tiziano',1489,1576,'arte',1,'E'],
  ['Correggio',1489,1534,'arte',3,'E'], ['Andrea Palladio',1508,1580,'arte',2,'E'],
  ['Bruegel il Vecchio',1528,1569,'arte',2,'E'], ['Paolo Veronese',1528,1588,'arte',2,'E'],
  ['Ludovico Ariosto',1474,1533,'lett',2,'E'], ['Rabelais',1494,1553,'lett',2,'E'],
  ['Montaigne',1533,1592,'lett',2,'E'], ['Edmund Spenser',1552,1599,'lett',3,'E'],
  ['Josquin Desprez',1453,1521,'musica',2,'E'], ['Adrian Willaert',1490,1562,'musica',3,'E'],
  ['Orlando di Lasso',1532,1594,'musica',2,'E'], ['William Byrd',1540,1623,'musica',3,'E'],
  ['Erasmo da Rotterdam',1468,1536,'pensiero',2,'E'], ['Machiavelli',1469,1527,'pensiero',1,'E'],
  ['Copernico',1473,1543,'pensiero',1,'E'], ['Tommaso Moro',1478,1535,'pensiero',2,'E'],
  ['Martin Lutero',1483,1546,'pensiero',1,'E'], ['Giovanni Calvino',1509,1564,'pensiero',2,'E'],
  ['Andrea Vesalio',1514,1564,'pensiero',3,'E'], ['Tycho Brahe',1546,1601,'pensiero',2,'E'],
  ['Behzad',1450,1535,'arte',3,'M'], ['Wen Zhengming',1470,1559,'arte',3,'O'],
  ['Abd al-Samad',1540,1595,'arte',3,'S',true],
  ["Wu Cheng'en",1500,1582,'lett',3,'O'], ['Fuzûlî',1494,1556,'lett',3,'M'],
  ['Wang Yangming',1472,1529,'pensiero',2,'O'], ['Solimano il Magnifico',1494,1566,'pensiero',1,'M'],
  ['Akbar il Grande',1542,1605,'pensiero',1,'S']
].map(([nome, n, m, area, imp, zona, att]) => ({ nome, n, m, area, imp, zona, att }));

// [anno, titolo, importanza, categoria: p politici, s sociali/religiosi, c culturali, i invenzioni]
const EVENTI = [
  [1571,'Lepanto',1,'p'],[1572,'Notte di San Bartolomeo',2,'s'],[1582,'Calendario gregoriano',2,'s'],
  [1588,'Invincibile Armata',1,'p'],[1598,'Editto di Nantes',2,'s'],[1599,'Globe Theatre',3,'c'],
  [1600,'Rogo di Giordano Bruno',2,'s'],[1600,'Sekigahara',2,'p'],[1603,'Muore Elisabetta I',2,'p'],
  [1605,'Don Chisciotte',2,'c'],[1607,'Orfeo di Monteverdi',3,'c'],[1607,'Jamestown',2,'p'],
  [1609,'Cannocchiale di Galileo',1,'i'],[1610,'Sidereus Nuncius',3,'i'],
  // XVI secolo
  [1517,'Riforma protestante',1,'p'],[1519,'Conquista dell\'impero azteco',2,'p'],[1527,'Sacco di Roma',2,'p'],
  [1532,'Conquista dell\'impero inca',2,'p'],[1534,'Atto di Supremazia',2,'p'],[1555,'Pace di Augusta',2,'p'],
  [1501,'Impero safavide',2,'p'],[1517,'Gli Ottomani in Egitto',3,'p'],[1526,'Panipat: impero moghul',1,'p'],
  [1529,'Assedio di Vienna',2,'p'],[1571,'Fondazione di Manila',3,'p'],[1592,'Guerra di Imjin',3,'p'],
  [1524,'Guerra dei contadini',3,'s'],[1540,'Nascono i Gesuiti',3,'s'],[1542,'Inquisizione romana',3,'s'],
  [1545,'Concilio di Trento',1,'s'],[1500,'Nasce il Sikhismo',3,'s'],[1549,'Saverio in Giappone',3,'s'],
  [1582,'Din-i Ilahi',3,'s'],[1588,'Caccia alle spade',3,'s'],
  [1501,'Libri tascabili di Manuzio',3,'c'],[1508,'Volta della Sistina',2,'c'],[1513,'Il Principe',2,'c'],
  [1550,'Le Vite di Vasari',3,'c'],[1597,'Nasce il melodramma',2,'c'],[1550,'Moschea di Solimano',3,'c'],
  [1571,'Fatehpur Sikri',3,'c'],[1592,'Viaggio in Occidente',3,'c'],[1598,'Isfahan capitale',3,'c'],
  [1507,'Mappa con «America»',3,'i'],[1519,'Giro del mondo di Magellano',1,'i'],[1543,'Copernico: eliocentrismo',1,'i'],
  [1543,'Anatomia di Vesalio',3,'i'],[1569,'Proiezione di Mercatore',3,'i'],[1589,'Telaio per maglieria',3,'i'],
  [1590,'Microscopio composto',2,'i'],[1593,'Termoscopio',3,'i'],[1543,'Archibugi in Giappone',3,'i'],
  [1578,'Bencao Gangmu',3,'i'],[1582,'Cannone multiplo di Shirazi',3,'i'],[1592,'Nave tartaruga',3,'i']
];
