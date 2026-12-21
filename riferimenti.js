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
  "Wu Cheng'en":['n'],'Fuzûlî':['n'],'Tawaraya Sōtatsu':['n','m'],'Cao Xueqin':['n'],'Jan van Eyck':['n'],'Beato Angelico':['n'],'Piero della Francesca':['n'],'Giovanni Bellini':['n'],'Bosch':['n'],'François Villon':['m'],'Thomas Malory':['n'],'John Dunstable':['n'],'Ockeghem':['n'],'Heinrich Isaac':['n'],'Zeami':['n','m'],'Kabir':['m']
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

// Gruppi dell'elenco Periodi (i periodi creati da te finiscono in «Altri»)
const GRUPPI_PERIODI = {
  'Arte e cultura':['Umanesimo','Rinascimento','Manierismo','Caravaggismo','Barocco','Illuminismo','Neoclassicismo','Romanticismo','Impressionismo','Decadentismo','Cubismo','Surrealismo','Primo Rinascimento','Alto Rinascimento','Rococò','Realismo','Art Nouveau','Espressionismo','Futurismo','Dadaismo','Belle Époque'],
  'Storia e politica':['Riforma e Controriforma','Spedizioni di Zheng He','Grandi esplorazioni','Età moderna','Assolutismo','Rivoluzione americana','Rivoluzione francese','Età contemporanea','Età napoleonica','Restaurazione','Risorgimento','Imperialismo','Dominio britannico in India','Rivoluzione cinese','Prima guerra mondiale','Periodo tra le due guerre','Seconda guerra mondiale','Decolonizzazione','Guerra fredda'],
  'Stati e dinastie':['Dinastia Ming','Azuchi-Momoyama','Periodo Edo','Impero timuride','Impero azteco','Impero inca','Apogeo ottomano','Periodo Sengoku','Impero safavide','Impero moghul','Sakoku','Dinastia Qing','Periodo Meiji'],
  'Scienza, economia e società':['Rivoluzione scientifica','Rivoluzione industriale','Grande divergenza','Seconda rivoluzione industriale','Rivoluzione digitale']
};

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
  'Solimano il Magnifico':['sovrano'],'Akbar il Grande':['sovrano'],
  'Frans Hals':['pittore'],'Poussin':['pittore'],'Velázquez':['pittore'],'Van Dyck':['pittore'],'Claude Lorrain':['pittore'],
  'Rembrandt':['pittore','incisore'],'Vermeer':['pittore'],'Luca Giordano':['pittore'],'Borromini':['architetto'],
  'Pietro da Cortona':['pittore','architetto'],'Christopher Wren':['architetto','scienziato'],'Hardouin-Mansart':['architetto'],
  'Calderón de la Barca':['drammaturgo'],'Corneille':['drammaturgo'],'John Milton':['poeta'],
  'Molière':['drammaturgo','attore'],'Racine':['drammaturgo'],'Frescobaldi':['compositore'],'Heinrich Schütz':['compositore'],
  'Lully':['compositore'],'Corelli':['compositore','violinista'],'Purcell':['compositore'],'Alessandro Scarlatti':['compositore'],
  'Thomas Hobbes':['filosofo'],'Cartesio':['filosofo','matematico'],'Blaise Pascal':['filosofo','matematico','scienziato'],
  'Robert Boyle':['scienziato'],'Christiaan Huygens':['scienziato','inventore'],'Spinoza':['filosofo'],'John Locke':['filosofo'],
  'Isaac Newton':['scienziato','matematico'],'Leibniz':['filosofo','matematico'],'Ustad Ahmad Lahori':['architetto'],
  'Tawaraya Sōtatsu':['pittore'],'Bada Shanren':['pittore','calligrafo'],'Shitao':['pittore'],'Matsuo Bashō':['poeta'],
  'Ihara Saikaku':['scrittore','poeta'],'Chikamatsu Monzaemon':['drammaturgo'],'Pu Songling':['scrittore'],
  'Seki Takakazu':['matematico'],'Huang Zongxi':['filosofo'],'Dara Shikoh':['mistico','scrittore'],'Guru Gobind Singh':['guru','poeta'],
  'Watteau':['pittore'],'Tiepolo':['pittore'],'Canaletto':['pittore'],'William Hogarth':['pittore','incisore'],
  'François Boucher':['pittore'],'Gainsborough':['pittore'],'Goya':['pittore','incisore'],'Jacques-Louis David':['pittore'],
  'Filippo Juvarra':['architetto'],'Luigi Vanvitelli':['architetto'],'Boullée':['architetto'],'Robert Adam':['architetto'],
  'Antonio Canova':['scultore'],'Daniel Defoe':['scrittore'],'Jonathan Swift':['scrittore'],'Carlo Goldoni':['drammaturgo'],
  'Diderot':['scrittore','filosofo'],'Vittorio Alfieri':['drammaturgo','poeta'],'Goethe':['poeta','scrittore','drammaturgo'],
  'Schiller':['poeta','drammaturgo','filosofo'],'Vivaldi':['compositore','violinista'],'Bach':['compositore'],
  'Händel':['compositore'],'Gluck':['compositore'],'Haydn':['compositore'],'Mozart':['compositore'],'Beethoven':['compositore'],
  'Giambattista Vico':['filosofo'],'Montesquieu':['filosofo','giurista'],'Voltaire':['filosofo','scrittore'],
  'Linneo':['scienziato'],'David Hume':['filosofo'],'Rousseau':['filosofo','scrittore'],'Adam Smith':['economista','filosofo'],
  'Kant':['filosofo'],'Lavoisier':['scienziato'],'Alessandro Volta':['scienziato','inventore'],
  'Giuseppe Castiglione':['pittore','gesuita'],'Yosa Buson':['pittore','poeta'],'Itō Jakuchū':['pittore'],
  'Utamaro':['pittore','incisore'],'Hokusai':['pittore','incisore'],'Cao Xueqin':['scrittore'],'Wu Jingzi':['scrittore'],
  'Ueda Akinari':['scrittore'],'Mir Taqi Mir':['poeta'],'Jai Singh II':['sovrano','scienziato'],
  'Motoori Norinaga':['filosofo'],'Sugita Genpaku':['medico'],'Dai Zhen':['filosofo','matematico'],
  'Caspar David Friedrich':['pittore'],'Turner':['pittore'],'Delacroix':['pittore'],'Courbet':['pittore'],'Manet':['pittore'],
  'Monet':['pittore'],'Rodin':['scultore'],'Cézanne':['pittore'],'Van Gogh':['pittore'],'Gaudí':['architetto'],
  'Jane Austen':['scrittore'],'Manzoni':['scrittore','poeta'],'Leopardi':['poeta','filosofo'],
  'Victor Hugo':['scrittore','poeta','drammaturgo'],'Dickens':['scrittore'],'Dostoevskij':['scrittore'],'Flaubert':['scrittore'],
  'Tolstoj':['scrittore'],'Ibsen':['drammaturgo'],'Émile Zola':['scrittore'],'Paganini':['compositore','violinista'],
  'Rossini':['compositore'],'Schubert':['compositore'],'Chopin':['compositore','pianista'],'Verdi':['compositore'],
  'Wagner':['compositore'],'Čajkovskij':['compositore'],'Puccini':['compositore'],
  'Hegel':['filosofo'],'Schopenhauer':['filosofo'],'Faraday':['scienziato'],'Darwin':['scienziato'],
  'Karl Marx':['filosofo','economista'],'Pasteur':['scienziato'],'Mendel':['scienziato'],'Maxwell':['scienziato'],
  'Mendeleev':['scienziato'],'Nietzsche':['filosofo'],'Marie Curie':['scienziato'],
  'Hiroshige':['pittore','incisore'],'Mirza Ghalib':['poeta'],'José Rizal':['scrittore','medico'],
  'Machado de Assis':['scrittore'],'Ram Mohan Roy':['filosofo'],'Muhammad Ali':['statista'],
  'Fukuzawa Yukichi':['filosofo'],'Al-Afghani':['filosofo'],'Vivekananda':['filosofo','mistico'],
  'Brunelleschi':['architetto','scultore'],'Donatello':['scultore'],'Jan van Eyck':['pittore'],'Beato Angelico':['pittore'],'Paolo Uccello':['pittore'],'Masaccio':['pittore'],'Leon Battista Alberti':['architetto','scrittore'],'Piero della Francesca':['pittore','matematico'],'Giovanni Bellini':['pittore'],'Mantegna':['pittore','incisore'],'Botticelli':['pittore'],'Bosch':['pittore'],
  'Poggio Bracciolini':['scrittore'],'François Villon':['poeta'],'Thomas Malory':['scrittore'],'Boiardo':['poeta'],"Lorenzo de' Medici":['statista','poeta'],'Poliziano':['poeta'],'Sannazaro':['poeta'],
  'Guillaume Dufay':['compositore'],'John Dunstable':['compositore'],'Ockeghem':['compositore'],'Heinrich Isaac':['compositore'],
  'Nicola Cusano':['filosofo','matematico'],'Lorenzo Valla':['filosofo'],'Regiomontano':['matematico','scienziato'],'Marsilio Ficino':['filosofo'],'Pico della Mirandola':['filosofo'],
  'Sesshū Tōyō':['pittore'],'Shen Zhou':['pittore','poeta','calligrafo'],'Qavam al-Din Shirazi':['architetto'],'Zeami':['drammaturgo','attore'],
  'Zheng He':['esploratore'],'Ulugh Beg':['sovrano','scienziato'],'Sejong il Grande':['sovrano'],'Pachacútec':['sovrano'],'Kabir':['poeta','mistico'],'Nezahualcóyotl':['sovrano','poeta'],
  'Matisse':['pittore'],'Frank Lloyd Wright':['architetto'],'Picasso':['pittore','scultore'],'Le Corbusier':['architetto'],'Duchamp':['artista'],'Salvador Dalí':['pittore'],'Jackson Pollock':['pittore'],'Andy Warhol':['artista'],
  'Pirandello':['drammaturgo','scrittore'],'Proust':['scrittore'],'James Joyce':['scrittore'],'Kafka':['scrittore'],'George Orwell':['scrittore'],'Samuel Beckett':['drammaturgo'],'García Márquez':['scrittore'],
  'Stravinskij':['compositore'],'Louis Armstrong':['musicista'],'The Beatles':['gruppo musicale'],'Charlie Chaplin':['regista','attore'],'Hitchcock':['regista'],'Fellini':['regista'],'Kubrick':['regista'],
  'Freud':['medico'],'Max Planck':['scienziato'],'Einstein':['scienziato'],'Keynes':['economista'],'Wittgenstein':['filosofo'],'Hannah Arendt':['filosofo'],'Simone de Beauvoir':['filosofo','scrittore'],'Alan Turing':['matematico','scienziato'],
  'Frida Kahlo':['pittore'],'Oscar Niemeyer':['architetto'],'Akira Kurosawa':['regista'],'Satyajit Ray':['regista'],'Hayao Miyazaki':['regista'],
  'Tagore':['poeta','filosofo'],'Lu Xun':['scrittore'],'Borges':['scrittore','poeta'],'Nagib Mahfuz':['scrittore'],'Chinua Achebe':['scrittore'],
  'Gandhi':['statista','mistico'],'Mao Zedong':['statista'],'Ambedkar':['giurista','statista'],'Nelson Mandela':['statista'],'Chen-Ning Yang':['scienziato'],'Tsung-Dao Lee':['scienziato']
};
