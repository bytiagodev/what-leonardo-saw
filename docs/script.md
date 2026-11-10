# Dimmi: the script

**Approved by Tiago, 10 November 2026.**

Drafted 9 November 2026, revised the same day to follow the image rights policy in `CLAUDE.md`, and again to add the three missing sheets.

This document defines what the site is, screen by screen. It settles content, order, layout in plain terms, and behaviour. It does not settle typefaces, colours or motion style, which come after approval.

On-screen copy is written in full so it can be judged. Source links for claims already sourced are in `docs/answers.md`. Anything new found while writing this script is linked here, and section 7 lists every change to the research.

## 1. The idea

*Dimmi* is not only the Italian for "tell me". It is, as it turns out, Leonardo's own phrase.

Richter paragraph 1365 reads, in full: **"Tell me if anything was ever done."** Paragraph 1366: **"Tell me if ever I did a thing which me …."** Martin Kemp says the formula, shortened to *Dimmi semmai*, seems to surface whenever he scribbled to try out a new pen. Kenneth Clark calls it a refrain ([both quoted on French Wikiquote](https://fr.wikiquote.org/wiki/L%C3%A9onard_de_Vinci)).

So the site's title is the sentence he kept writing when his mind was idle, and it happens to be the question of chapter 5. The visitor borrows his words to question him. The whole site hangs on that:

> He kept asking "tell me". So we ask him.

**A caution for the copy:** Richter translates it as "done". Clark's French translation pushes it towards "finished". The site uses Richter's "done" and does not sharpen it into a confession.

## 2. How the site works

**It is an app with six rooms, not a film.** Each chapter is its own page with its own address. There is no forced order, no scroll-jacking, and no sequence the visitor has to sit through.

| Page | Address | What it is for |
| --- | --- | --- |
| Opening | `/` | The phrase, the name, the six questions |
| Chapters 1 to 6 | `/advanced`, `/inventions`, `/best-and-worst`, `/unnoticed`, `/unfinished`, `/his-words` | One question each |
| Sources | `/sources` | Every claim, quote and image with its source and licence |

**The visitor's path:** arrive, read one sentence in his words, pick whichever question they actually care about, get a straight answer in seconds, look at the evidence, do one thing, then either take the next question or leave. Someone who gives the site twenty seconds still leaves with an honest answer.

### The shape of every chapter

Every chapter is one page in three parts, always in this order.

1. **The question and the honest answer.** Visible immediately, with no interaction needed. Two or three sentences.
2. **The evidence.** His drawings and his words, each with a source line. Tapping any source line opens the reference.
3. **The one thing to do.** A single interaction that answers the question better than reading would.

At the foot: the next question, and the list of all six.

### Layout, in plain terms

- **Wide screens:** the answer stays in a narrow column on the left. Evidence and interaction use the rest of the screen, because the drawings need the room.
- **Phones:** a single column in the same order. Every interaction works by tap, and none depends on hover or a precise drag.
- **Drawings:** tap to open full screen, then pan and zoom, capped at 1.5x the scan's native resolution.
- **Text on screen:** short. Longer material goes behind a "read more" only when it is evidence, never when it is the answer.

### What is deliberately left out

- No chatbot or AI "Leonardo". He only ever says what he wrote.
- No 3D, no redrawn diagrams, no illustrated stand-ins. If an interaction needs a picture, it uses his sheet or it uses words.
- No Vitruvian Man as a navigation map, no ink film between chapters (see "What was tried and dropped" in `CLAUDE.md`).
- The Turin red chalk portrait is not used. If that changes, it is captioned "often called his self-portrait".

## 3. The opening

**On arrival:** a nearly empty page. One line, large:

> Tell me if anything was ever done.
>
> *Leonardo, in his notebooks (Richter 1365)*

Below it, after a beat or on the first scroll or tap:

> He wrote that again and again, often just to try out a pen. *Dimmi*: tell me.
>
> So we asked him six things.

Then the six questions, as a plain list, each one a link:

1. How was he so advanced for his time?
2. Did his inventions help build the things we use today?
3. What was he best at, and least good at?
4. What goes unnoticed about him?
5. Why did he leave so much unfinished?
6. What did he actually write?

The list is the navigation. Questions already visited are quietly marked (remembered on the visitor's own device only). No hero animation stands between the visitor and the list. The list must be reachable within one scroll on any screen.

**His handwriting.** Above the English, the opening shows the word *Dimmi* in his own hand, in mirror script: a pen trial on Codex Atlanticus f. 71r, written beside a sketch of a ladder. Museo Galileo's word index of the Codex Atlanticus lists "Dimmi" on this folio ([Leonardotheka, Lessico](https://teche.museogalileo.it/leonardo/lessico/index.html)). The full sheet is on Commons at 2000 x 2741 (section 6). The detail is shown within the 1.5x limit, with the whole sheet a tap away, and the caption says plainly that it is a pen trial on a sheet of machine sketches, not the sentence quoted above.

## 4. The six chapters

### Chapter 1: How was he so advanced for his time?

**The answer**

> He had no secret knowledge, and he wasn't ahead in everything. He trusted what he could see and test over what the books said, then recorded it with great precision. Where he couldn't watch something closely, he kept the old errors.

**The evidence**

- **His own statement of the method.** "I shall rely on that which is much greater and more worthy: on experience, the mistress of their Masters." (Richter 11. Richter prints a dash after the colon. Where his punctuation has a dash, the site drops it, to follow the writing rule.)
- **The heart, RCIN 919082, c. 1512-13.** The real sheet is the chapter's main image, shown beside the experiment told in four short steps, per the [Royal Collection's note](https://www.rct.uk/collection/919082/the-aortic-valve). Steps 2 and 4 point at the part of the sheet that shows them:
  1. He poured wax into an ox's heart to learn the true shape of the valve.
  2. He made a mould (top right of the sheet) to blow a glass model of it.
  3. He pumped water carrying grass seeds through the glass and watched eddies form above the valve.
  4. He concluded those eddies open out the cusps to close the valve, and sketched how they would crumple without them (upper centre).
- **Then, one line:** "In 2014 a study in the *European Heart Journal* was titled: in vivo 4D-MRI confirms predictions of Leonardo da Vinci." We use the title only, because the paper's text could not be opened (section 7).
- **Where the method ran out.** On this same sheet he draws the wall of the ventricle thickening just below the valve, which the Royal Collection's note marks as incorrect. And he still believed blood was consumed by the muscles. A supreme observer, not a prophet.

**The one thing to do: Argue with the Flood**

The chapter's claim is that he checked instead of believing. So the visitor does the checking, on a real argument he had.

- **The setup:** "You find sea shells high in the mountains of Italy. The usual explanation: the Flood carried them there. What would you check?"
- **The visitor picks from five checks,** in any order. Each opens his actual answer:

| The check | His finding (Richter) |
| --- | --- |
| Where on the mountain are they? | A flood would have left them "on the mountains; and not such a little way from the foot of the mountains" (987) |
| Are they all at one level? | A flood would not have left them "all at one level, nor in layers upon layers" (987) |
| Could the shells have climbed with the rising water? | "the cockle is an animal of not more rapid movement than the snail is" (987) |
| Are they all the same age and state? | A single cause could not place "the old with the young" or "some broken and others whole" (988) |
| Is there anything else in the rock? | "the traces of the worms which crawled upon them when they were not yet dry" (990) |

- **End state:** after three checks, the verdict appears: "You just did it. No book, no authority, only looking. Steno reached the same conclusion in the mid-1600s."

**Note:** fossils now live here only, so chapter 4 does not repeat them. Friction stays out of the main flow because the only source is Wikipedia.

### Chapter 2: Did his inventions help build the things we use today?

**The answer**

> Mostly no. His notebooks were scattered after 1570, his anatomy wasn't published until 1680, and helicopters and parachutes were invented again by people who had never seen his pages. His lasting mark was on painting.

**The evidence**

- **Why nobody saw them.** A short line of dates: 1519, he dies. 1570, Melzi dies and the notebooks scatter. 1651, the *Treatise on Painting* is printed. 1680, the anatomy. Then: "about two thirds of the books Melzi gathered are lost."
- **The museum's verdict.** His notes "probably did not directly influence or inspire later innovators" (The Henry Ford).
- **Sometimes he hid things on purpose.** On a method for staying under water: "I do not publish nor divulge these, by reason of the evil nature of men" (Richter 1).

**The one thing to do: The ledger**

Six machines, one at a time, each on his actual drawing.

1. The visitor bets: **works as drawn, partly, or not at all.**
2. The card turns to what happened when someone built it.
3. A second question: **did anyone who came later learn it from him?** The answer is the same every time, and that repetition is the point.

| Machine | As drawn | What happened | Later influence |
| --- | --- | --- | --- |
| Parachute | Yes | Adrian Nicholas jumped with a replica in 2000 and landed safely | None known |
| Bridge for the Golden Horn | Yes | Smaller version built in Norway, 2001; MIT model proved it stable, 2019 | None known |
| Diving gear: a breathing tube held up by a float | Partly | A 2003 BBC build of his diving suit worked to a limited depth. His designs run the breathing tubes to a floating disc ([Atlas Obscura](https://www.atlasobscura.com/articles/leonardo-da-vinci-designed-a-nightmare-scuba-suit)), which is what this sheet shows | None known |
| Aerial screw | No, as man-powered | The craft would spin against its rotor; a 2022 test found it lifts as a drone rotor | Same principle as Sikorsky's, reached independently |
| Armoured vehicle | No | The gears drive the wheels in opposite directions | None |
| Giant crossbow | No | A British Army build could not be made to fire | None |

**End state:** "You called [n] of 6. As far as anyone can show, none of the people who later built these things learned them from him."

**Why this beats reading:** most visitors arrive believing the poster. Betting on the machines, then watching the second answer come back empty six times, is what changes their mind.

### Chapter 3: What was he best at, and least good at?

**The answer**

> He was best at seeing, and at drawing what he saw. He was weakest at mathematics, at finishing, and at getting his work to other people. That is our judgement, not a settled fact, so here is the case.

**The evidence** (six fields, each one line and one image or quote)

| Field | Verdict | The evidence on screen |
| --- | --- | --- |
| Drawing and observation | His greatest gift | The shoulder and neck sheet, large. Some of these sheets are "remarkably similar in approach to modern medical imagery" (Royal Collection) |
| Anatomy | Brilliant, wasted in his time | "I have dissected more than ten human bodies" (Richter 796); the Royal Collection counts perhaps thirty across his life; never published |
| Painting | Revolutionary, tiny output | Fewer than 20 surviving paintings firmly attributed |
| Engineering | Imaginative, often unbuildable | Link to the ledger in chapter 2 |
| Mathematics | His weakest field | Beside the verdict, his own warning: "Let no man who is not a Mathematician read the elements of my work." (Richter 3) |
| Sharing his work | Close to a failure | The anatomy never published; the painting book printed in 1651. The nearest he came to print was some sixty woodcuts after his drawings in [Pacioli's book of 1509](https://en.wikipedia.org/wiki/Divina_proportione) |

**His mistakes, kept visible:** the foetus drawn with features of a cow's placenta, shown on the sheet itself (RCIN 919102); the belief that the lungs simply cooled the heart.

**The one thing to do: Rank him**

1. The visitor orders the six fields, best to worst. (Tap to move up or down on phones.)
2. Reveal **his own ranking**: the c. 1482 letter to the Duke of Milan. Nine points of military engineering. Then point 10, in peacetime: architecture, moving water, and last of all, sculpture and painting, "as well as any other, be he whom he may" (Richter 1340).
3. Reveal **the evidence's ranking**, the table above.
4. **End state:** three columns side by side: yours, his, the evidence's. "He sold himself as a military engineer. Painting came last on his own list."

**Why this beats reading:** the verdict is an argued judgement. The honest way to present a judgement is to let someone disagree with it first.

### Chapter 4: What goes unnoticed about him?

**The answer**

> The parts that don't fit the poster: a map, a wax cast, his lists, his jokes. They show the man better than the flying machines do.

**The evidence** (a small collection, in no order, each a single item)

- **The map of Imola, 1502.** The real sheet in full colour, RCIN 912284. He paced the streets and took bearings. The Royal Collection says it "may still be used to find one's way around Imola today". His own note from the margin: "Imola, as regards Bologna, is five points from the West, towards the North West, at a distance of 20 miles." (Richter 1050)
- **The wax cast, c. 1509.** He injected molten wax into the brain's cavities to find their real shape, a sculptor's trick turned into an experiment (the real sheet, RCIN 919127).
- **His shopping list of curiosity.** "Describe the tongue of the woodpecker and the jaw of the crocodile." (Richter 819) "Ask Benedetto Portinari how the people go on the ice in Flanders." (Richter 1448)
- **His temper.** On Giacomo, a ten-year-old who came to live with him in 1490 and stole from him within two days: "Thief, liar, obstinate, glutton." (Richter 1458)
- **His jokes.** "If Petrarch was so fond of bay, it was because it is of a good taste in sausages and with tunny." (Richter 1332)

**The one thing to do: Solve his prophecies**

He wrote riddles disguised as terrifying predictions. The visitor reads one and guesses what it means, then taps to see his answer. The first is Richter 1296, and the other four are Richter 1295.

| The prophecy | The answer he wrote |
| --- | --- |
| "Men will speak with each other from the most remote countries, and reply." | Of writing letters from one country to another |
| "Men will walk and not stir, they will talk to those who are not present, and hear those who do not speak." | Of dreaming |
| "The masters of estates will eat their own labourers." | Of oxen, which are eaten |
| "Huge bodies will be seen, devoid of life, carrying, in fierce haste, a multitude of men to the destruction of their lives." | Of ships which sink |
| "Shapes and figures of men and animals will be seen following these animals and men wherever they flee." | Of a man's shadow which moves with him |

**End state:** the first riddle is the trap, and it should come first. Today, most of us would read it as the telephone. The reveal says: "He meant letters. People have been reading their own century into Leonardo ever since." That sentence quietly answers chapter 2 as well.

### Chapter 5: Why did he leave so much unfinished?

**The answer**

> There's no single reason. He moved when patrons and cities changed, his experimental techniques failed, he kept works to perfect them, and his curiosity pulled him from the brush. Some of it was bad luck, and some of it was him.

**The evidence**

- **A witness, 1501.** Fra Pietro da Novellara: his "mathematical studies have so estranged him from painting that he cannot endure to use a brush".
- **Money.** "I had to feed 6 men for 56 months, and have had 50 ducats." "It vexes me greatly that having to earn my living has forced me to interrupt the work." (Richter 1344)
- **The horse.** "Of the horse I will say nothing because I know the times." (Richter 723)
- **He could see it in others.** On another master: "with so very much business he will never finish it." (Richter 1347)
- **A legend, labelled as one.** Vasari's deathbed scene, in which he regrets having offended God and mankind. Marked **Legend**, with Richter's verdict that it is "demonstrably fictitious".

**The one thing to do: Walk through his life**

A single timeline from 1452 to 1519, set in type, with the visitor moving a marker along it by drag or by tapping the years. Each work opens as a bar when it begins and stops where it stalled.

| Work | Span shown | Where the bar ends | Pattern |
| --- | --- | --- | --- |
| Saint Jerome | c. 1480-90 | Left as a monochrome sketch; reason unknown | Unknown |
| Adoration of the Magi | 1481-82 | He left for Milan the next year, leaving the underdrawing. Commission passed to Filippino Lippi | Moved on |
| The Sforza horse | 1482-99 | The bronze went to cannons in 1494; soldiers shot at the clay model in 1499 | Events |
| The Last Supper | 1490s-1568 | Finished, but in tempera on dry plaster. "Beginning to decay" by 1517, "a glowing stain" by 1568 | Technique |
| Anatomy treatise | 1489 onwards | Never published | Kept to perfect it |
| Mona Lisa | 1503-c. 1517 | Never delivered; taken to France | Kept to perfect it |
| Battle of Anghiari | 1504-05 | Oil on the wall ran; abandoned, later painted over | Technique |

- **What the visitor sees that a table can't show:** the overlap. Around 1481-90 and again around 1503-05, he is carrying several of these at once.
- **Each bar opens** to the work itself and one line of what happened. The horse and the Anghiari wall no longer exist, so those two open to his own studies, labelled as studies, and the anatomy treatise opens to one of its sheets. No copies by other hands.
- **End state, at 1519:** the bars stay as they stopped, and the phrase comes back from the opening, now loaded with everything the visitor has just seen: "Tell me if anything was ever done."

The Adoration row states the sequence and no more. Wikipedia places the unfinished work and his departure side by side without giving a cause, and reports a separate conjecture that the monks rejected the design.

### Chapter 6: What did he actually write?

The chapter's title on the opening list is reworded from "His own words" so it reads as a question like the others.

**The answer**

> His words mattered to him as much as his drawings, and on most pages the two work together. What survives is only part of it: about two thirds of the books Melzi gathered are lost.

**The evidence**

His own warning to the reader: "this is to be a collection without order ... for which, O reader! do not blame me, for the subjects are many and memory cannot retain them [all]" (Richter 4)

**The one thing to do: Read over his shoulder**

One page at a time, the visitor watches a real page being written, then reads it. The writing appears through an ink reveal that follows his strokes, driven by the visitor rather than played to them.

- **The page starts as blank paper.** The visitor drags along the page, or holds a button on phones, and the ink appears as they move, stopping when they stop.
- **The order of the strokes is our reconstruction,** and the page says so. We know the direction of the writing, not the moment-by-moment movement of his hand.
- **The writing runs right to left,** because his did (Richter's preface notes this, along with Vasari's remark that he wrote backwards with the left hand).
- **A mirror control** flips the page so his hand reads left to right.
- **The translation** appears beside each block of text as it is finished, with its Richter number.
- **At any moment** the visitor can jump to the whole page and read it freely. The animation must never hold the text hostage.

**Pages**, in order of readiness:

| Page | Richter | Status |
| --- | --- | --- |
| The Vitruvian Man, the text above and below the figure | 343 | Text confirmed. Scan on Commons at 2258 x 3070. **Build this one first** |
| The water sheet, RCIN 912579, water compared to hair | 389 | Text confirmed. Scan on Commons at 2000 x 1514 |
| A to-do list: RCIN 919070, with "Describe the tongue of the woodpecker and the jaw of the crocodile", "Get hold of a skull", a shopping list, and his passage ending "impeded neither by avarice nor negligence, but only by time" | 819, others to match | Sheet confirmed against the Royal Collection's transcription. Scan on Commons at 1234 x 1772. Match the remaining blocks to Richter at build |
| A Codex Arundel page | To match | Commons has ff. 174v-175r at 2758 x 2062. Its text still has to be matched to a Richter paragraph |

**The honest limit:** the Project Gutenberg Richter is English only, with occasional Italian in footnotes, so the first version matches translation to page by block. The 1883 edition on the Internet Archive prints the Italian beside the English, and its scanned text is searchable but noisy. Line-level matching is possible later, with hand correction.

## 5. Sources page

Everything the site says, in chapter order, with a link to the page it came from. Every image, with source, licence and credit, generated from the same data as `CREDITS.md`. A short note on what was left out and why. Legends are listed as legends.

Behaviour that applies to every page:

- Works with a keyboard, and every image has a real description.
- Respects the visitor's reduced-motion setting: the ink reveal becomes a simple fade.
- All answers and evidence are real text in the page, readable without JavaScript. Only the "one thing to do" needs it.
- No tracking.

## 6. Images

Every image comes from Wikimedia Commons, following the policy in `CLAUDE.md`, in the largest public-domain file found. All files below are tagged PD-Art unless noted. Each one is recorded in `CREDITS.md` at build, and the site credits the holding institution.

| Image | Used in | Commons file | Pixels | Holder |
| --- | --- | --- | --- | --- |
| The aortic valve, RCIN 919082 | Ch 1 | `Leonardo da Vinci - RCIN 919082, The aortic valve c.1512-13.jpg` | 1253 x 1698 | Royal Collection |
| Parachute, Codex Atlanticus f. 1058v | Ch 2 | `Leonardo da Vinci - Ambrosiana-Codice-Atlantico-Codex-Atlanticus-f-1058-verso.jpg` | 2000 x 2687 | Biblioteca Ambrosiana |
| Golden Horn bridge, Manuscript L ff. 65v-66r | Ch 2 | `Leonardo Bridge.jpg` | 786 x 534 | Institut de France |
| Diving gear, breathing tube on a float, Codex Atlanticus f. 1069r | Ch 2 | `Codex Atlanticus f1069 recto.png` | 4960 x 3560 | Biblioteca Ambrosiana |
| Aerial screw, Manuscript B f. 83v, whole folio | Ch 2 | `Vis aerienne Luc Viatour.jpg` (photo tagged CC BY-SA by Luc Viatour, approved by Tiago 10 November 2026) | 1683 x 2303 | Institut de France |
| Armoured vehicle | Ch 2 | `Leonardo da Vinci - 1860,0616.99, Studies of military tank-like machines.jpg` | 2500 x 1794 | British Museum |
| Giant crossbow, 1894 printed facsimile | Ch 2 | `Reproduction of page from notebook of Leonardo da Vinci showing giant crossbow LCCN2006681087.jpg` (tagged PD-old-70-1923) | 3287 x 4096 | Biblioteca Ambrosiana |
| Shoulder and neck | Ch 3 | `Leonardo da Vinci - Superficial anatomy of the shoulder and neck (recto) - Google Art Project.jpg` | 3951 x 5671 | Royal Collection |
| Foetus, RCIN 919102 | Ch 3 | `Leonardo da Vinci - Studies of the foetus in the womb.jpg` | 2289 x 3136 | Royal Collection |
| Map of Imola, RCIN 912284 | Ch 4 | `Leonardo da Vinci - Plan of Imola - Google Art Project.jpg` | 6164 x 4545 | Royal Collection |
| The brain, RCIN 919127 | Ch 4 | `Leonardo da Vinci - RCIN 919127, The brain c.1508-9.jpg` | 1637 x 1256 | Royal Collection |
| Saint Jerome | Ch 5 | `Leonardo da Vinci 008.jpg` (tagged PD-Art-YorckProject) | 2024 x 2822 | Pinacoteca Vaticana |
| Adoration of the Magi | Ch 5 | `Leonardo da Vinci - Adorazione dei Magi - Google Art Project.jpg` | 3856 x 3656 | Uffizi |
| Sforza horse, study, RCIN 912358 | Ch 5 | `Leonardo da Vinci - Study for an equestrian monument (recto) - Google Art Project.jpg` | 2760 x 2268 | Royal Collection |
| The Last Supper | Ch 5 | `Leonardo da Vinci - The Last Supper high res.jpg` | 5381 x 2926 | Santa Maria delle Grazie, Milan |
| Anatomy treatise, RCIN 919008 verso | Ch 5 | `Leonardo da Vinci - RCIN 919008, Verso The muscles of the shoulder, arm and neck c.1510-11.jpg` | 1567 x 2250 | Royal Collection |
| Mona Lisa | Ch 5 | `Mona Lisa, by Leonardo da Vinci, from C2RMF.jpg` | 7854 x 11498 | Louvre |
| Battle of Anghiari, study | Ch 5 | `Leonardo da Vinci - Study of Two Warriors' Heads for the Battle of Anghiari - Google Art Project.jpg` | 3811 x 3920 | Museum of Fine Arts, Budapest |
| Vitruvian Man | Ch 6 | `Da Vinci Vitruve Luc Viatour.jpg` | 2258 x 3070 | Gallerie dell'Accademia, Venice |
| Water sheet, RCIN 912579 | Ch 6 | `Leonardo da Vinci - RCIN 912579, Recto Studies of water, and a seated old man.jpg` | 2000 x 1514 | Royal Collection |
| Codex Arundel page | Ch 6 | `Codex Arundel 263 ff.174v-175r.jpg` | 2758 x 2062 | British Library |
| *Dimmi* in his hand, pen trial, Codex Atlanticus f. 71r | Opening | `Leonardo da Vinci - Ambrosiana-Codice-Atlantico-Codex-Atlanticus-f-71-recto.jpg` | 2000 x 2741 | Biblioteca Ambrosiana |
| To-do list, RCIN 919070 verso | Ch 6 | `Leonardo da Vinci - RCIN 919070, Verso Miscellaneous notes and anatomical sketches c.1508-10.jpg` | 1234 x 1772 | Royal Collection |
| Codex Leicester page | Ch 1 (optional) | `Codex de leicester.jpg` | 558 x 749 | Small use only. The interaction works on his words alone |

**The diving card.** Codex Atlanticus f. 1069r shows, on the left, a man breathing through a tube held up by a float. His own words describe the same device in Richter 1: "the mouth of the tube through which you breathe is above the water, supported on air sacks or cork". The card crops to that figure and quotes him. It is titled as breathing gear, not as the full diving suit, which is drawn in the Codex Arundel.

**Sizes.** The bridge and the aerial screw are the smallest files, so they appear only at the size of a ledger card, within the 1.5x limit. The Ambrosiana scans are whole sheets, so the parachute card is cropped to the drawing, with the full sheet available on tap.

**Reading aids, not image sources:** Museo Galileo's [Leonardotheka](https://teche.museogalileo.it/leonardo/home/index_en.html) and the British Library's own site.

## 7. Changes to the research

The open questions in `docs/answers.md`, as they stand after this round. `answers.md` itself has not been edited yet.

| Open question | Result | What the script does |
| --- | --- | --- |
| Bissell 2014: what exactly was predicted and shown | **Still open.** The paper is behind a login and a bot check. Europe PMC (PMID 24497340) confirms the title, journal and year, but has no abstract and no open text | Uses its title only. His experiment is sourced from the Royal Collection's note |
| Bobbin winder and rolling mill | Wikipedia lists them with no citation, right after saying it is "impossible to say with any certainty" which passed into use | **Dropped** |
| Published nothing in his lifetime | **Not confirmed, and too broad.** Some sixty woodcuts after his drawings were printed in Pacioli's book in 1509 | Says only that the anatomy was never published and the painting book came in 1651, and mentions Pacioli |
| Adoration abandoned because he left for Milan | The source gives the sequence, not a cause, and records a rival conjecture | States the sequence only |
| The "ice in Flanders" list | **Found in Richter 1448**, in his wording | Uses Richter |
| Italian transcriptions in the Gutenberg Richter | **No.** English, with scattered Italian in footnotes. The 1883 edition on the Internet Archive has them | Block-level matching in chapter 6 first |
| Reuse terms | **Settled** by the image rights policy in `CLAUDE.md` | All images come from Commons (section 6) |
| Vitruvian Man's Richter paragraph | **343** | Used in chapter 6 |

Other corrections:

- **The Petrarch jest.** `answers.md` quotes a different translation ("good with sausages and thrushes"). The site uses Richter 1332, which reads "sausages and with tunny".
- **New passages found for this script,** all read in the Gutenberg Richter: 1, 3, 4, 11, 343, 389, 723, 796, 987, 988, 990, 1295, 1296, 1332, 1340, 1344, 1347, 1365, 1366, 1448, 1458. Every quotation and paragraph number in this script was checked against that text.
- **The Italian of the phrase.** Richter's 1883 edition prints *Dimmi se mai fu fatto alcuna cosa*, and gives the manuscript's own spelling as *di mi semmai .. facto alchuna chosa*. Clark and Kemp give slightly different forms. The site uses Richter's. These readings come from the scanned text, so check them against the page image before use.
- **"Again and again" on the opening.** This rests on Clark and Kemp as quoted on Wikiquote. Check at least one of the books directly before public release.
- **Paraphrase of the heart notes.** The words quoted on the Royal Collection's page are its own translation, not Richter's, so the site paraphrases them.

## 8. Order of building, once approved

Each step produces a usable page.

1. **The skeleton:** opening, six chapter pages with answers and evidence as plain text, sources page. Already a complete, honest site.
2. **Chapter 2's ledger.** Simplest interaction, strongest surprise.
3. **Chapter 4's prophecies.**
4. **Chapter 5's timeline.**
5. **Chapter 3's ranking.**
6. **Chapter 1's Flood argument.**
7. **Chapter 6's reader on the Vitruvian page.** The riskiest piece, built last, so nothing depends on it. It should be proved on one page before any others are prepared.
8. **`CREDITS.md` complete, then public release.**

## 9. Decisions for Tiago

1. **The opening. Decided 9 November 2026:** the site opens on "Tell me if anything was ever done".
2. **Images. Decided 9 November 2026:** the rights policy in `CLAUDE.md` replaces the earlier plan to use old printed reproductions. The real Windsor sheets are back, from Commons (section 6).
3. **Chapter 6's title. Decided 10 November 2026:** "What did he actually write?" replaces "His own words" so all six read as questions.
4. **Interactions. Decided 10 November 2026:** chapters 2 and 4 stay as they are. Both are "guess, then reveal", but they feel different: a bet on machines and a riddle.
