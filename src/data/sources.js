// Every page cited on the site. All were opened during research: see docs/answers.md and docs/script.md.

const SOURCES = {
  wikiScrew: ["Leonardo's aerial screw, Wikipedia", 'https://en.wikipedia.org/wiki/Leonardo%27s_aerial_screw'],
  wikiVehicle: ["Leonardo's fighting vehicle, Wikipedia", 'https://en.wikipedia.org/wiki/Leonardo%27s_fighting_vehicle'],
  wikiCrossbow: ["Leonardo's crossbow, Wikipedia", 'https://en.wikipedia.org/wiki/Leonardo%27s_crossbow'],
  wikiBridge: ['Vebjørn Sand Da Vinci Project, Wikipedia', 'https://en.wikipedia.org/wiki/Vebj%C3%B8rn_Sand_Da_Vinci_Project'],
  museoGalileo: ['Leonardotheka 2.0, Museo Galileo', 'https://museogalileo.it/en/activities/news/leonardotheka-2-0-online-from-monday-june-8.html'],
  wikiArundel: ['Codex Arundel, Wikipedia', 'https://en.wikipedia.org/wiki/Codex_Arundel'],
  natgeo: ['Leonardo da Vinci transformed mapping from art to science, National Geographic', 'https://www.nationalgeographic.com/history/history-magazine/article/leonardo-da-vinci-transformed-mapping-art-science'],
  discovering: ['Tales, Jests and Fables, Discovering da Vinci', 'https://discoveringdavinci.com/notebooks/subjects/tales-fables.html'],
  wikiLeonardo: ['Leonardo da Vinci, Wikipedia', 'https://en.wikipedia.org/wiki/Leonardo_da_Vinci'],
  wikiSci: ['Science and inventions of Leonardo da Vinci, Wikipedia', 'https://en.wikipedia.org/wiki/Science_and_inventions_of_Leonardo_da_Vinci'],
  wikiTreatise: ['A Treatise on Painting, Wikipedia', 'https://en.wikipedia.org/wiki/A_Treatise_on_Painting'],
  wikiDivina: ['Divina proportione, Wikipedia', 'https://en.wikipedia.org/wiki/Divina_proportione'],
  wikiHorse: ["Leonardo's horse, Wikipedia", 'https://en.wikipedia.org/wiki/Leonardo%27s_horse'],
  wikiAnghiari: ['The Battle of Anghiari, Wikipedia', 'https://en.wikipedia.org/wiki/The_Battle_of_Anghiari_(Leonardo)'],
  wikiAdoration: ['Adoration of the Magi, Wikipedia', 'https://en.wikipedia.org/wiki/Adoration_of_the_Magi_(Leonardo)'],
  wikiJerome: ['Saint Jerome in the Wilderness, Wikipedia', 'https://en.wikipedia.org/wiki/Saint_Jerome_in_the_Wilderness_(Leonardo)'],
  wikiMona: ['Mona Lisa, Wikipedia', 'https://en.wikipedia.org/wiki/Mona_Lisa'],
  wikiNicholas: ['Adrian Nicholas, Wikipedia', 'https://en.wikipedia.org/wiki/Adrian_Nicholas'],
  wikiquote: ['Léonard de Vinci, Wikiquote (quoting Kenneth Clark and Martin Kemp)', 'https://fr.wikiquote.org/wiki/L%C3%A9onard_de_Vinci'],
  lessico: ['Leonardotheka, Lessico, Museo Galileo', 'https://teche.museogalileo.it/leonardo/lessico/index.html'],
  rctAnatomy: ["Leonardo's study of anatomy, Royal Collection Trust", 'https://www.rct.uk/articles/leonardos-study-of-anatomy'],
  rct919008: ['The muscles of the shoulder, arm and neck, RCIN 919008, Royal Collection Trust', 'https://www.rct.uk/collection/919008'],
  wikiSupper: ['The Last Supper, Wikipedia', 'https://en.wikipedia.org/wiki/The_Last_Supper_(Leonardo)'],
  wikiVitruvian: ['Vitruvian Man, Wikipedia', 'https://en.wikipedia.org/wiki/Vitruvian_Man'],
  wikiAtlanticus: ['Codex Atlanticus, Wikipedia', 'https://en.wikipedia.org/wiki/Codex_Atlanticus'],
  rct919003: ['The superficial anatomy of the shoulder and neck, RCIN 919003, Royal Collection Trust', 'https://www.rct.uk/collection/919003'],
  rct919102: ['The fetus in the womb, RCIN 919102, Royal Collection Trust', 'https://www.rct.uk/collection/919102'],
  rct919127: ['The brain, RCIN 919127, Royal Collection Trust', 'https://www.rct.uk/collection/919127'],
  wikiLeicester: ['Codex Leicester, Wikipedia', 'https://en.wikipedia.org/wiki/Codex_Leicester'],
  rct919082: ['The aortic valve, RCIN 919082, Royal Collection Trust', 'https://www.rct.uk/collection/919082/the-aortic-valve'],
  rct912284: ['A map of Imola, RCIN 912284, Royal Collection Trust', 'https://rct.uk/collection/912284'],
  wikiSalai: ['Salaì, Wikipedia', 'https://en.wikipedia.org/wiki/Sala%C3%AC'],
  bm186006169: ['Studies of military machines, 1860,0616.99, British Museum', 'https://www.britishmuseum.org/collection/object/P_1860-0616-99'],
  rct912579: ['Studies of water, and a seated old man, RCIN 912579, Royal Collection Trust', 'https://www.rct.uk/collection/912579'],
  bissell: ['Flow vortices in the aortic root, Bissell, Dall\'Armellina and Choudhury, European Heart Journal, 2014 (title only)', 'https://ora.ox.ac.uk/objects/uuid:1a9e3be1-9102-4975-8613-3c26a71b6884'],
  smithsonian: ['Leonardo da Vinci, paleontology pioneer, Smithsonian Magazine', 'https://www.smithsonianmag.com/science-nature/leonardo-da-vinci-paleontology-pioneer-1-73326275/'],
  henryFord: ['From Sketch to Sky, The Henry Ford', 'https://www.thehenryford.org/collections/explore/articles/2026/from-sketch-to-sky--how-leonardo-da-vinci-thought-like-an-inventor'],
  atlasObscura: ['Leonardo da Vinci designed a nightmare scuba suit, Atlas Obscura', 'https://www.atlasobscura.com/articles/leonardo-da-vinci-designed-a-nightmare-scuba-suit'],
  britannica: ['How many Leonardo da Vinci paintings are there?, Britannica', 'https://www.britannica.com/question/How-many-Leonardo-da-Vinci-paintings-are-there'],
  googleLetter: ["Leonardo's Cover Letter, Google Arts & Culture", 'https://artsandculture.google.com/story/sQVRpZ4EhlnSKg'],
  records: ['The Records 1494-1519, Fra Pietro da Novellara\'s letters', 'https://bookdome.com/biography/Leonardo-DaVinci/The-Records-1494-1519-Part-4.html'],
  cenacolo: ['A fragile heritage, Cenacolo Vinciano', 'https://cenacolovinciano.org/en/museum/backstage/'],
  snopes: ["Da Vinci's last words, Snopes", 'https://www.snopes.com/da-vinci-last-words/'],
  frLeonardo: ['Léonard de Vinci, Wikipédia (in French)', 'https://fr.wikipedia.org/wiki/L%C3%A9onard_de_Vinci'],
  bbcParachute: ['Da Vinci’s parachute flies, BBC News, 2000', 'http://news.bbc.co.uk/2/hi/science/nature/808246.stm'],
  wikiParachute: ['Parachute, Wikipedia', 'https://en.wikipedia.org/wiki/Parachute'],
  wikiTank: ['Tank, Wikipedia', 'https://en.wikipedia.org/wiki/Tank'],
  stanfordTank: ['Leonardo’s Design, Stanford University: the toothed wheels and pinions of the armoured car', 'https://leonardodavinci.stanford.edu/submissions/ghoe/leonardo.htm'],
  wikiMelzi: ['Francesco Melzi, Wikipedia', 'https://en.wikipedia.org/wiki/Francesco_Melzi'],
  wikiMadrid: ['Codex Madrid (Leonardo), Wikipedia', 'https://en.wikipedia.org/wiki/Codex_Madrid_(Leonardo)'],
  rct912495: ['A man tricked by Gypsies, RCIN 912495, Royal Collection Trust', 'https://www.rct.uk/collection/912495/a-man-tricked-by-gypsies'],
  rct912326: ['A rearing horse, and heads of horses, a lion and a man, RCIN 912326, Royal Collection Trust', 'https://www.rct.uk/collection/912326'],
  rct912574: ['A masquerader on horseback, RCIN 912574, Royal Collection Trust', 'https://www.rct.uk/collection/912574'],
  rct912575: ['A masquerader as a lansquenet, RCIN 912575, Royal Collection Trust', 'https://www.rct.uk/collection/912575'],
  rct912363: ['Cats, lions, and a dragon, RCIN 912363, Royal Collection Trust', 'https://www.rct.uk/collection/912363/cats-lions-and-a-dragon'],
  richter1883: ['Richter, The Literary Works of Leonardo da Vinci, volume 2, 1883, with his Italian and Richter’s notes on the page itself', 'https://archive.org/details/literaryworksofl02leonuoft'],
  horne: ['Herbert Horne, The Life of Leonardo da Vinci, 1903, with the Anonimo Gaddiano: the tunic, the beard, Michelangelo', 'https://archive.org/details/gri_33125007715473'],
  muntz: ['Eugène Müntz, Leonardo da Vinci, volume 2, 1898: Melzi’s letter', 'https://archive.org/details/leonardodavincia02mn'],
  vasari: ['Vasari, Lives of the Most Eminent Painters, Sculptors and Architects, volume 4, translated by Gaston de Vere', 'https://www.gutenberg.org/ebooks/28420'],
  freud: ['Sigmund Freud, Leonardo da Vinci, 1910', 'https://www.gutenberg.org/ebooks/34300'],
  finestre: ['Salai, pupil, thief and liar, Finestre sull’Arte (in Italian): the nickname, and which page this is', 'https://www.finestresullarte.info/opere-e-artisti/salai-gian-giacomo-caprotti-allievo-ladro-e-bugiardo-di-leonardo-da-vinci'],
  caterina: ['Leonardo da Vinci’s mother might have been a slave, The Conversation: Caterina', 'https://theconversation.com/leonardo-da-vincis-mother-might-have-been-a-slave-heres-what-the-discovery-reveals-about-renaissance-europe-202576'],
  nicholl: ['Charles Nicholl, Leonardo da Vinci: The Flights of the Mind (a book)', ''],
  ambrosianaF71: ['Codex Atlanticus, page 71, Veneranda Biblioteca Ambrosiana', 'https://www.codex-atlanticus.ambrosiana.it/#/Detail?detail=71'],
};

const RICHTER_URL = 'https://www.gutenberg.org/ebooks/5000';

/** Resolve a citation key, or "R1365" for a Richter paragraph, to { label, url }. */
export function source(key) {
  const richter = key.match(/^R(\d+)$/);
  if (richter) return { label: `Richter ${richter[1]}`, url: RICHTER_URL };
  if (key === 'RichterPreface') return { label: "Richter's preface", url: RICHTER_URL };
  const entry = SOURCES[key];
  if (!entry) throw new Error(`Unknown source: ${key}`);
  return { label: entry[0], url: entry[1] };
}
