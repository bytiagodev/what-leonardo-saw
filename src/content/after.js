// The epilogue: what happened to the pages, 1519 to today. docs/nine/08-chapters/7-after.md.
// It has no question and no numeral; its title stands where a question would.
// Sources opened for it (24 November 2026): Richter 1566 (the will, read whole in originals/richter.txt: Richter's
// tool stops before its date and the two additions made the same day), Richter's preface (manuscripts "scattered
// through England, Italy and France"; the 1651 printing came from copies; he found part of the original book on
// painting at Ashburnham Place in 1880), Richter's note to 1350 (Melzi about seventeen in 1510), Richter 1458 (Giacomo
// came in 1490); Wikipedia in a browser: "Leonardo da Vinci" (wikiLeonardo: Melzi 1570, Orazio, Gavardi, Magenta,
// Leoni, the heirs' sale, 13,000 pages, the Leicester, the British Library), French Wikipedia "Leonard de Vinci"
// (frLeonardo: the will made 23 April 1519, death 2 May 1519), "Francesco Melzi" (wikiMelzi: returned to Italy,
// catalogued them, 944 chapters, pages left blank, copies lent, Orazio's attic), "Codex Atlanticus" (wikiAtlanticus:
// atlas paper, Napoleon 1796 and his words, returned, the others still in Paris, online in its entirety since 2019),
// "Codex Madrid (Leonardo)" (wikiMadrid: Leoni, 1712, lost, the shelf mark, found by Jules Piccus), "Codex Leicester"
// (wikiLeicester: 1719, Gates 1994, shown once a year); Museo Galileo's Leonardotheka page (museoGalileo: Leoni's two
// albums, "disastrous intervention", about 1,200 and about 600 sheets online); the Ambrosiana's own Codex Atlanticus
// site, folio 71 (ambrosianaF71, read in a browser: dated 1485, and for the recto, under human sciences, "Dimmi").
// Cut or changed, because no opened page gives it: "about two thirds lost" (unsourced, cut from the whole site);
// "He was trying a pen" (no page says f. 71r was a pen trial: the Ambrosiana gives only the word); that Melzi "kept
// them together" (Wikipedia says the papers were "largely entrusted" to him); the year the Madrid notebooks were found
// (the article gives 1964 in one place and 1965 in another); what Leonardo felt as he made the will (French
// Wikipedia's "sentant sa mort proche"); "Nearly all of them can now be seen by anyone" (only the Atlanticus, the
// Windsor sheets and a selection of the Arundel are sourced as online). "Something was.", the line that answered him
// after his phrase, was cut by Tiago (24 November 2026): the book ends on his words, not ours.

// Richter 1566, the will, as Richter prints it, with his footnote taken out of the gift to Melzi. The deep passage
// gives it whole; the moments quote from it.
const WILL = [
  'Be it known to all persons, present and to come that at the court of our Lord the King at Amboise before ourselves in person, Messer Leonardo da Vinci painter to the King, at present staying at the place known as Cloux near Amboise, duly considering the certainty of death and the uncertainty of its time, has acknowledged and declared in the said court and before us that he has made, according to the tenor of these presents, his testament and the declaration of his last will, as follows. And first he commends his soul to our Lord, Almighty God, and to the Glorious Virgin Mary, and to our lord Saint Michael, to all the blessed Angels and Saints male and female in Paradise.',
  'Item. The said Testator desires to be buried within the church of Saint Florentin at Amboise, and that his body shall be borne thither by the chaplains of the church.',
  'Item. That his body may be followed from the said place to the said church of Saint Florentin by the collegium of the said church, that is to say by the rector and the prior, or by their vicars and chaplains of the church of Saint Denis of Amboise, also the lesser friars of the place, and before his body shall be carried to the said church this Testator desires, that in the said church of Saint Florentin three grand masses shall be celebrated by the deacon and sub-deacon and that on the day when these three high masses are celebrated, thirty low masses shall also be performed at Saint Gregoire.',
  'Item. That in the said church of Saint Denis similar services shall be performed, as above.',
  'Item. That the same shall be done in the church of the said friars and lesser brethren.',
  'Item. The aforesaid Testator gives and bequeaths to Messer Francesco da Melzo, nobleman, of Milan, in remuneration for services and favours done to him in the past, each and all of the books the Testator is at present possessed of, and the instruments and portraits appertaining to his art and calling as a painter.',
  'Item. The same Testator gives and bequeaths henceforth for ever to Battista de Vilanis his servant one half, that is the moity, of his garden which is outside the walls of Milan, and the other half of the same garden to Salai his servant; in which garden aforesaid Salai has built and constructed a house which shall be and remain henceforth in all perpetuity the property of the said Salai, his heirs and successors; and this is in remuneration for the good and kind services which the said de Vilanis and Salai, his servants have done him in past times until now.',
  'Item. The said Testator gives to Maturina his waiting woman a cloak of good black cloth lined with fur, a..... of cloth and two ducats paid once only; and this likewise is in remuneration for good service rendered to him in past times by the said Maturina.',
  'Item. He desires that at his funeral sixty tapers shall be carried which shall be borne by sixty poor men, to whom shall be given money for carrying them; at the discretion of the said Melzo, and these tapers shall be distributed among the four above mentioned churches.',
  'Item. The said Testator gives to each of the said churches ten lbs. of wax in thick tapers, which shall be placed in the said churches to be used on the day when those said services are celebrated.',
  "Item. That alms shall be given to the poor of the Hotel-Dieu, to the poor of Saint Lazare d'Amboise and, to that end, there shall be given and paid to the treasurers of that same fraternity the sum and amount of seventy soldi of Tours.",
  'Item. The said Testator gives and bequeaths to the said Messer Francesco Melzo, being present and agreeing, the remainder of his pension and the sums of money which are owing to him from the past time till the day of his death by the receiver or treasurer-general M. Johan Sapin, and each and every sum of money that he has already received from the aforesaid Sapin of his said pension, and in case he should die before the said Melzo and not otherwise; which moneys are at present in the possession of the said Testator in the said place called Cloux, as he says. And he likewise gives and bequeaths to the said Melzo all and each of his clothes which he at present possesses at the said place of Cloux, and all in remuneration for the good and kind services done by him in past times till now, as well as in payment for the trouble and annoyance he may incur with regard to the execution of this present testament, which however, shall all be at the expense of the said Testator.',
  'And he orders and desires that the sum of four hundred scudi del Sole, which he has deposited in the hands of the treasurer of Santa Maria Nuova in the city of Florence, may be given to his brothers now living in Florence with all the interest and usufruct that may have accrued up to the present time, and be due from the aforesaid treasurer to the aforesaid Testator on account of the said four hundred crowns, since they were given and consigned by the Testator to the said treasurers.',
  'Item. He desires and orders that the said Messer Francesco de Melzo shall be and remain the sole and only executor of the said will of the said Testator; and that the said testament shall be executed in its full and complete meaning and according to that which is here narrated and said, to have, hold, keep and observe, the said Messer Leonardo da Vinci, constituted Testator, has obliged and obliges by these presents the said his heirs and successors with all his goods moveable and immoveable present and to come, and has renounced and expressly renounces by these presents all and each of the things which to that are contrary. Given at the said place of Cloux in the presence of Magister Spirito Fieri vicar, of the church of Saint Denis at Amboise, of M. Guglielmo Croysant priest and chaplain, of Magister Cipriane Fulchin, Brother Francesco de Corion, and of Francesco da Milano, a brother of the Convent of the Minorites at Amboise, witnesses summoned and required to that end by the indictment of the said court in the presence of the aforesaid M. Francesco de Melze who accepting and agreeing to the same has promised by his faith and his oath which he has administered to us personally and has sworn to us never to do nor say nor act in any way to the contrary. And it is sealed by his request with the royal seal apposed to legal contracts at Amboise, and in token of good faith.',
  'Given on the XXIIIrd day of April MDXVIII, before Easter.',
  'And on the XXIIIrd day of this month of April MDXVIII, in the presence of M. Guglielmo Borian, Royal notary in the court of the bailiwick of Amboise, the aforesaid M. Leonardo de Vinci gave and bequeathed, by his last will and testament, as aforesaid, to the said M. Baptista de Vilanis, being present and agreeing, the right of water which the King Louis XII, of pious memory lately deceased gave to this same de Vinci, the stream of the canal of Santo Cristoforo in the duchy of Milan, to belong to the said Vilanis for ever in such wise and manner that the said gentleman made him this gift in the presence of M. Francesco da Melzo, gentleman, of Milan and in mine.',
  'And on the aforesaid day in the said month of April in the said year MDXVIII the same M. Leonardo de Vinci by his last will and testament gave to the aforesaid M. Baptista de Vilanis, being present and agreeing, each and all of the articles of furniture and utensils of his house at present at the said place of Cloux, in the event of the said de Vilanis surviving the aforesaid M. Leonardo de Vinci, in the presence of the said M. Francesco Melzo and of me Notary &c. Borean.',
];

export default {
  slug: 'after',
  paper: 'water-sheet',
  title: 'What happened to the pages',
  where: '1519 to today',
  lede: [
    'He left them to one man, who kept them until he died in 1570. After that they were given away, sold, cut up and carried off, and some were lost and found again. This is where they went.',
  ],
  scenes: [
    {
      scene: 'will', year: '1519', name: 'The will',
      moments: [
        { id: 'will-made', title: 'The will', text: [
          { p: 'On 23 April 1519, at Cloux near Amboise, he made his will before the King’s court. It is written in a notary’s words, not his. It says he made it' },
          { q: 'duly considering the certainty of death and the uncertainty of its time.', ref: 'Richter 1566' },
          { p: 'The document dates itself “the XXIIIrd day of April MDXVIII, before Easter”: 1518 by its own count, 1519 by ours. Nine days later, on 2 May, he died.' },
        ] },
        { id: 'will-melzi', text: [
          { p: 'After the arrangements for his funeral, the first gift is the one this epilogue follows:' },
          { q: 'The aforesaid Testator gives and bequeaths to Messer Francesco da Melzo, nobleman, of Milan, in remuneration for services and favours done to him in the past, each and all of the books the Testator is at present possessed of, and the instruments and portraits appertaining to his art and calling as a painter.', ref: 'Richter 1566' },
          { p: 'Francesco Melzi was the son of a Lombard nobleman. Richter makes him about seventeen in 1510, when Leonardo was writing to him as “Messer”, and he went with Leonardo to Rome and to France. The will also made him its only executor and left him Leonardo’s clothes and what was owed of his pension.' },
        ] },
        { id: 'will-others', text: [
          { p: 'The other gifts are few. A garden outside Milan went to two servants:' },
          { q: 'The same Testator gives and bequeaths henceforth for ever to Battista de Vilanis his servant one half, that is the moity, of his garden which is outside the walls of Milan, and the other half of the same garden to Salai his servant; in which garden aforesaid Salai has built and constructed a house which shall be and remain henceforth in all perpetuity the property of the said Salai, his heirs and successors.', ref: 'Richter 1566, shortened' },
          { p: 'Salai is Giacomo, the boy of chapter II who stole from the household in his first year. He had come in 1490. Almost thirty years later he had a house of his own on Leonardo’s land.' },
          { p: 'Maturina, his waiting woman, was left a cloak of black cloth lined with fur, and two ducats. His brothers in Florence were left the four hundred scudi he had on deposit there. Sixty poor men were to carry tapers at his funeral, and be paid for it.' },
          { deep: {
            title: 'The whole will',
            intro: 'As Richter prints it, with the two gifts added to Battista de Vilanis the same day. The words are the notary’s, not his.',
            close: 'His will, as Richter gives it: Richter 1566',
            // One document in many paragraphs: the reference once, under the last.
            passages: WILL.map((q, i) => ({ q, ref: i === WILL.length - 1 ? 'Richter 1566' : undefined })),
          } },
        ] },
      ],
    },
    {
      scene: 'melzi', year: '1519', name: 'One pair of hands',
      moments: [
        { id: 'melzi-kept', title: 'One pair of hands', text: [
          { p: 'Melzi went home to Italy, and for the next fifty years most of what Leonardo had written was in his hands.' },
          { p: 'He catalogued it, and he seems to have meant to publish it. From the notes on painting he gathered 944 short chapters into one book, but he found the material hard to put in order, and left some pages blank. He did not manage to publish it. Copies were made of it by hand and lent to scholars, Vasari among them.' },
          { p: 'A book on painting was printed at last in 1651, in France and in Italy, from those copies. Richter says his text in them had been “more or less mutilated”.' },
        ] },
      ],
    },
    {
      scene: 'scattered', year: '1570', name: 'Scattered',
      moments: [
        { id: 'scatter-1570', title: 'Scattered', text: [
          { p: 'Melzi died in 1570. The papers passed to his son Orazio, a lawyer, who took little interest in them. For years they lay in his attic.' },
        ] },
        { id: 'scatter-1587', year: '1587', text: [
          { p: 'In 1587 a tutor in the household, Lelio Gavardi, took thirteen of the manuscripts to Pisa. An architect there, Giovanni Magenta, reproached him for taking them and returned them to Orazio, who had many more and gave the thirteen to Magenta.' },
          { p: 'Word got round. Orazio took back seven of the thirteen and gave them to Pompeo Leoni, a sculptor, to be published. The other six went to other people. When Orazio died, his heirs sold the rest.' },
        ] },
        { id: 'scatter-leoni', year: '1587', text: [
          { p: 'Leoni took many of the notebooks apart and shared out their pages, with the loose sheets, between two large albums. The Museo Galileo calls it a “disastrous intervention”.' },
          { p: 'One album is the Codex Atlanticus, in Milan. It is named for the large paper that holds his pages, the size used for atlases. The other is the collection at Windsor. You have been looking at pages from both.' },
        ] },
        // In the order of their years, so the year line never steps back: Madrid 1712, Paris 1796, Richter 1880.
        { id: 'scatter-madrid', year: '1712', text: [
          { p: 'Two notebooks went to Spain with Leoni, who worked for its king. They reached the royal library in 1712, and were lost there. A librarian later put it down to the library moving four times and a confusion over their shelf mark. In the 1960s a professor from the University of Massachusetts, Jules Piccus, found them again.' },
        ] },
        { id: 'scatter-paris', year: '1796', text: [
          { p: 'In 1796 Napoleon took Milan, seized about a dozen of the manuscripts, the Codex Atlanticus among them, and sent them to Paris, saying that “all men of genius ... are French”. The Codex went back to Milan after the wars. The others are still in Paris, at the Institut de France, which also holds the notebooks with the aerial screw and the bridge for the Golden Horn from chapter I.' },
        ] },
        { id: 'scatter-found', year: '1880', text: [
          { p: 'Richter, who translated the words of his in this book, had found a lost one himself. He had given up the original of the book on painting for lost, until in 1880 he found a considerable part of it in an English lord’s library.' },
          { p: 'How much is lost is not known, and the count can still change.' },
        ] },
      ],
    },
    {
      scene: 'now', name: 'Where they are now',
      moments: [
        { id: 'now-where', title: 'Where they are now', text: [
          { p: 'The sheets in this book are in Windsor, Milan, Paris, London, Venice and Budapest, in a royal collection, libraries and museums.' },
          { p: 'One notebook is in private hands: the Codex Leicester, the notebook of the shells in chapter IV. It is named after the Earl of Leicester, who bought it in 1719. In 1994 Bill Gates bought it at auction in New York for a little over thirty million dollars. It is put on show once a year, in a different city each time.' },
        ] },
        { id: 'now-online', text: [
          { p: 'And more of them can now be read by anyone. Every page of the Codex Atlanticus is online, at the library that keeps it. The Museo Galileo’s site puts it beside about 600 sheets from Windsor. The British Library has put a selection from the Codex Arundel online.' },
          { p: '<a class="chalk-link" href="/sources">The sources page lists every page this book was built from.</a>' },
        ] },
      ],
    },
    {
      scene: 'word', year: '1485', sheet: 'dimmi-pen-trial', name: 'The word',
      // The word (measured on the grid): in mirror writing, 1115 to 1240 across and 838 to 927 down with its flourish,
      // just above the right-hand ladder, whose top bar is at 925 and right rail at 1145.
      hands: [{ id: 'word', x: 1108, y: 832, w: 145, h: 95, ref: 'Codex Atlanticus, f. 71r', en: 'Dimmi.' }],
      moments: [
        { id: 'word-sheet', title: 'The word', view: 'whole', text: [
          { p: 'One of those sheets, in Milan, is a page of nothing much. Two ladders, a knot, parts of machines, a stain. The library that keeps it dates it 1485, and files it under artillery, bridges and ornament.' },
        ] },
        { id: 'word-ring', view: { x: 850, y: 760, w: 560, h: 340 }, phone: { x: 950, y: 760, w: 400, h: 400 }, marks: [{ id: 'word', ring: { cx: 1180, cy: 880, rx: 86, ry: 60, turn: -6 } }], text: [
          { p: 'And above one ladder, small, a word.' },
        ] },
        { id: 'word-read', view: 'hold', keep: ['word'], text: [
          { p: 'Its catalogue lists one more subject for this side of the sheet, under the human sciences:' },
          { p: '<i>Dimmi.</i> Tell me.' },
        ] },
      ],
    },
    {
      scene: 'end', sheet: 'water-sheet', name: 'The last leaf', fade: 0.08, still: true,
      window: { x: 106, y: 130, w: 1758, h: 1265 },
      moments: [
        // A wide stage cannot hold the sheet whole: this band starts at the top of the paper, as the opening did, so
        // the old man's head and the water are both in it. Phones see it whole.
        { id: 'end-sheet', view: { x: 106, y: 130, w: 1758, h: 640 }, phone: 'whole', text: [
          { p: 'This is where you came in.' },
        ] },
        { id: 'end-count', view: 'hold', text: [
          { p: 'Fewer than twenty paintings that are firmly his.' },
          { p: 'No book printed while he lived.' },
          { p: 'Thirteen thousand pages of notes and drawings, and nobody knows how many more that are lost.' },
        ] },
        { id: 'end-phrase', view: 'hold', text: [
          { q: 'Tell me if anything was ever done.', ref: 'Richter 1365', big: true },
        ] },
        { id: 'end-blank', view: 'hold', undraw: true, space: true, text: [] },
      ],
    },
  ],
};
