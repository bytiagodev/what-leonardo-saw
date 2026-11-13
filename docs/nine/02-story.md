# 02. The story

The third version was six essays that did not know about each other. This version is one story told in eight parts. The six questions are the same six. Their order changes so that the reader follows him through his life, and each part hands over to the next.

## The order

| # | Slug (unchanged) | Question | Where he is | Years |
| --- | --- | --- | --- | --- |
| 0 | (opening) | | Vinci and Florence | 1452 to 1482 |
| I | `inventions` | Did his inventions help build the things we use today? | Milan, at the Duke's court | 1482 to 1499 |
| II | `unnoticed` | What goes unnoticed about him? | His own household in Milan, then on the road with Cesare Borgia | 1490 to 1502 |
| III | `unfinished` | Why did he leave so much unfinished? | Florence and Milan, with paintings owed to both | 1480 to 1506 |
| IV | `advanced` | How was he so advanced for his time? | Florence, Milan, Rome: the years of the dissections | 1506 to 1513 |
| V | `best-and-worst` | What was he best at, and least good at? | Looking back over all of it | |
| VI | `his-words` | What did he actually write? | Rome, then France | 1508 to 1519 |
| 7 | `after` (new) | Epilogue: what happened to the pages | | 1519 to today |

Notes on the order:

- It is life order by where each chapter is anchored, not a strict timeline. Chapter III starts in 1480, before Milan, because the first unfinished painting does. Say so in the chapter's first moment ("To answer it we have to go back two years").
- The old order put "How was he so advanced?" first. Its evidence (shells, the heart) is from his fifties. Placed fourth it lands where it happened, and it answers the question chapter III ends on: what was pulling him away from painting.
- The slugs and addresses do not change. Only the order in `src/content/index.js`, the Roman numerals, and the rail.
- Update the numbered list in `CLAUDE.md` when this is built.

Dates in the table were read from the English Wikipedia article "Leonardo da Vinci" on 13 November 2026 (born 15 April 1452 at or near Vinci; sent to Milan in 1482; left Milan when the French took it, 1499 to 1500; with Cesare Borgia as military architect; back in Florence by October 1503; in Milan again by 1508; in Rome 1513 to 1516; died 1519) and from the Royal Collection pages already in `src/data/sources.js`. Before any date goes on the site, open the source again and record it in `sources-by-page.js`.

## The shape of every chapter

1. **The chapter mark.** The numeral in a compass circle, the question, and under it the place and years. Bare paper.
2. **The answer.** Two or three sentences. A claim, with the unflattering part in it. This is the twenty-second read.
3. **Scenes.** Each scene is one sheet on the stage and three to seven moments of text. Scenes are joined by sentences, never by a bare heading. Where a scene has no sheet (a letter, a list) it is a text leaf.
4. **Deep passages.** Offered at the point where the reader would want them. His words, at length.
5. **The verdict.** One short paragraph that says what the evidence added up to. It restates the answer in a stronger form now that the reader has seen why.
6. **The hinge.** One sentence that makes the next question necessary.

## The answers

These replace the ledes in `src/content/*.js`. They are written from material already sourced in the third script. Where a number appears, the chapter file says how it is counted.

**I. Did his inventions help build the things we use today?**
Almost none of them did. Some of his machines would have worked and some never could, but that is not why. He published nothing, his notebooks were scattered, and the helicopter, the parachute and the diving suit were invented again by people who had never seen his pages.

**II. What goes unnoticed about him?**
That the notebooks are a household as much as a laboratory. He kept accounts, lost his temper with a ten-year-old thief, collected jokes, wrote riddles to entertain a court, and made a town map exact enough to walk by. The inventor on the posters has no room for any of it.

**III. Why did he leave so much unfinished?**
Mostly because of him. Seven works are followed here. Two were ruined because he would not paint the tested way. Two he would not let go of. One was lost to a war, one he walked away from when he changed cities, and one nobody can explain. Four of seven were his own doing, and he knew it.

**IV. How was he so advanced for his time?**
He was not ahead in everything, and he had no secret knowledge. He had a habit: he trusted what he could see and test over what the books said. Where he could look for a long time he reached conclusions that took others centuries. Where he could not look, he repeated the mistakes of his age.

**V. What was he best at, and least good at?**
He was best at seeing, and at drawing what he saw. He was worst at getting anything he knew into another person's hands. The two together are why the best anatomist of his century changed nothing in anatomy.

**VI. What did he actually write?**
Thousands of pages, with no order, for no reader. Notes to himself, drafts of letters, shopping, sums, fables, and some of the best descriptive prose of his century. About two thirds of it is lost.

Audit note on VI: "some of the best descriptive prose of his century" is a judgement, not a sourced fact. Either find a source that says it, or change it to something the reader can check for themselves: "and descriptions of storms that read like eyewitness reports", shown by Richter 606 and 608.

## The hinges

One sentence on a bare leaf, then the next chapter mark. These are drafts. Keep the logic, improve the wording.

| From | To | Hinge |
| --- | --- | --- |
| Opening | I | At thirty he left Florence for Milan, and wrote the Duke a letter to say what he could do. Almost none of it was painting. |
| I | II | The machines were what he offered the Duke. They are not what fills the notebooks. Turn the same pages and you find a household, and in it a boy. |
| II | III | A man who wanted to know how people skate in Flanders was being paid to finish paintings. His patrons noticed. |
| III | IV | In 1501 a friar reported that mathematics had put him off the brush. So what was he doing instead? |
| IV | V | The best observer of his time. That is a large claim, so it should be weighed against what he did badly. |
| V | VI | The best of him went onto paper that nobody read. It is time to read it. |
| VI | Epilogue | He died in France in 1519. He left the pages to a pupil. |

The hinge from III to IV depends on the letter of Fra Pietro da Novellara, which is already sourced in chapter III. Move that scene to the end of the chapter so the hinge follows it directly.

## Connections inside chapters

The complaint was: "what does the heart have to do with the flood?" In this version every scene is tied to the one before it by something the reader can see. The chapter files give each link. The main ones:

- **The letter runs through chapter I.** The letter to the Duke is read first. Then each machine is introduced by the numbered promise it draws. The chapter ends by returning to the letter's last line, the offer to demonstrate. Nobody took it up.
- **Wax runs through chapter IV.** He was trained in a sculptor's workshop. He pours wax into a brain to get the shape of its chambers (about 1509), then into an ox's heart to get the shape of the valve (about 1512). Same trick, three years apart, and the second time he builds a glass model from it. The brain scene moves here from chapter II.
- **Water runs through the whole site.** The opening sheet is water curling into eddies. In chapter IV the same eddies close the valve of the heart. In chapter VI he describes a deluge. In the epilogue the water sheet returns. Each time, point back: "the eddies from the first sheet you saw".
- **Looking is the argument of chapter IV.** Shells: he looked and the books were wrong. Heart: he looked and tested and was right. Blood and lungs: he could not look, and repeated the books.
- **The count runs through chapter III.** Each work ends with a one-line finding: "His doing" or "Not his doing". The verdict adds them up.

## Legends

Three legends touch this story. Each appears once, labelled.

- **The deathbed.** Vasari's scene of his regret, and the king holding him. Chapter III already handles it, with Richter's "demonstrably fictitious". Keep.
- **The test flight from Monte Ceceri.** Not in Richter under that name. If it is mentioned at all, it is a legend with no record of a flight. The line "The great bird will take its first flight" is Richter 1428 and can be quoted as his words, without saying a flight happened.
- **The deliberate mistake in the armoured vehicle.** Already labelled as a guess in chapter I. Keep.

## The ending

The epilogue is short and quiet. Detail in `08-chapters/7-after.md`.

1. The will: he leaves the notebooks to Francesco Melzi (Richter 1566).
2. What happened to them: kept together while Melzi lived, scattered after 1570, about two thirds lost.
3. Where they are now, with one sheet from each place if a usable scan exists.
4. What reached the world late: the book on painting in 1651, the anatomy in 1680.
5. The pen trial sheet, whole, with a chalk ring round the small word in his hand: the real "Dimmi", the size he wrote it.
6. The phrase one last time on blank paper, and three plain choices: begin again, the sources, about this site.

The last image of the site is his paper with nothing on it. The first image was his paper with nothing on it. That is the sendoff.

## Voice

- Second person is allowed when pointing: "Look at the vehicle with its cover off." It is what makes the stage work.
- Short sentences. Plain words. A reader who knows nothing about the Renaissance must be able to follow.
- Every name is introduced: "Ludovico Sforza, the ruler of Milan".
- No "genius", no "visionary", no "ahead of his time" stated as fact. Chapter IV exists to examine that phrase.
- No rhetorical flourish to end a paragraph. The hinge is the only place a line is allowed to be a little theatrical.
- British spelling, as in the existing text.
