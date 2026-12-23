// Library Timeline content.
// Subjects match the Learning Library. Each event:
//   y: year used for ordering (negative = BCE), when: how the date is shown,
//   t: title, d: one or two sentences, s: subjects, th: threads it belongs to.
// "c." means circa (about): the date is an estimate.

window.SUBJECTS = [
  { id: "self", name: "The Self", color: "#6b5bd6" },
  { id: "egypt", name: "Thoth & Hermes", color: "#c98a12" },
  { id: "ethiopia", name: "Ethiopia & Rastafari", color: "#2f8f4e" },
  { id: "pacific", name: "Pacific History", color: "#1f7fb8" },
  { id: "liberation", name: "Race & Liberation", color: "#c2412e" },
  { id: "pricing", name: "Pricing & Decisions", color: "#4a5c70" },
  { id: "linguistics", name: "Linguistics", color: "#0f8b8d" },
  { id: "marx", name: "Marx & Power", color: "#a13670" },
  { id: "relation", name: "Relation & Opacity", color: "#8a5a35" }
];

window.THREADS = [
  { id: "ocean", name: "Ocean roads", d: "How people, and words like mana, crossed the Pacific." },
  { id: "thoth", name: "Thoth becomes Hermes", d: "An Egyptian god, a Greek one, and the books written in their name." },
  { id: "zion", name: "Zion", d: "From Solomon and Sheba to Rastafari." },
  { id: "seen", name: "Being seen", d: "Recognition, the look, the gaze and double consciousness." },
  { id: "hegel", name: "Hegel's heirs", d: "Dialectics, from Hegel through Marx to Glissant's answer." },
  { id: "martinique", name: "Martinique", d: "One small island: Césaire, Fanon and Glissant." },
  { id: "solidarity", name: "Black and Pacific solidarity", d: "Panthers in Oakland and Auckland." },
  { id: "samoa", name: "Samoa's road to independence", d: "Partition, occupation, the Mau and 1962." },
  { id: "minds", name: "How minds misjudge", d: "Kahneman, Tversky and what it means for price." }
];

window.EVENTS = [
  // ---------- ancient world ----------
  { y: -2350, when: "c. 2350 BCE", t: "Thoth in the Pyramid Texts", d: "Egypt's oldest religious writings, carved inside royal pyramids, already call on Thoth to help the dead king.", s: ["egypt"], th: ["thoth"] },
  { y: -2200, when: "c. 2500–2000 BCE", t: "Austronesian speakers set sail", d: "From Taiwan, speakers of Austronesian languages begin moving south into the Philippines and on through island Southeast Asia: the start of the ocean road to Samoa.", s: ["pacific", "linguistics"], th: ["ocean"] },
  { y: -1350, when: "c. 1350 BCE", t: "Lapita culture appears", d: "Potters with distinctive stamped designs appear in the Bismarck Archipelago. Their language, Proto-Oceanic, is the ancestor of Samoan, Māori and Hawaiian, and the source of *mana.", s: ["pacific", "linguistics"], th: ["ocean"] },
  { y: -950, when: "c. 950 BCE", t: "Solomon and the Queen of Sheba", d: "The traditional date of Solomon's reign. The Kebra Nagast later says their son Menelik I carried the Ark of the Covenant to Ethiopia.", s: ["ethiopia"], th: ["zion"] },
  { y: -800, when: "c. 800 BCE", t: "Lapita voyagers reach Samoa", d: "Pottery at Mulifanua on ʻUpolu shows people living in Samoa about 2,800 years ago.", s: ["pacific"], th: ["ocean", "samoa"] },
  { y: -600, when: "c. 600 BCE onward", t: "Millions of ibises for Thoth", d: "In Egypt's last centuries, pilgrims bought mummified ibises as offerings. Millions were buried in catacombs at Saqqara and Tuna el-Gebel.", s: ["egypt"], th: ["thoth"] },
  { y: -322, when: "322 BCE", t: "Aristotle dies", d: "A key date in the Stolen Legacy debate: Aristotle died decades before the Library of Alexandria existed.", s: ["egypt"], th: ["thoth"] },
  { y: -285, when: "c. 285 BCE", t: "The Library of Alexandria is founded", d: "Built under the first Ptolemies, Greek kings of Egypt. So the claim that Aristotle raided it cannot be right.", s: ["egypt"], th: ["thoth"] },
  { y: -250, when: "c. 300–200 BCE", t: "The Book of the Watchers", d: "The oldest part of 1 Enoch, telling of angels who fell by taking human wives. It survives complete only in Ge'ez, in the Ethiopian Bible.", s: ["ethiopia"], th: ["zion"] },
  { y: -160, when: "c. 160 BCE", t: "The Book of Jubilees", d: "Retells Genesis and part of Exodus in 49-year periods. Like Enoch, it is scripture in the Ethiopian Orthodox canon.", s: ["ethiopia"], th: ["zion"] },
  { y: 100, when: "c. 100 CE", t: "Plutarch's On Isis and Osiris", d: "A Greek writer records the Osiris story, and Thoth winning five extra days from the moon so Nut could give birth.", s: ["egypt"], th: ["thoth"] },
  { y: 200, when: "c. 100–300 CE", t: "The Hermetica are written", d: "Greek texts credited to Hermes Trismegistus, Thoth and Hermes fused into one figure, are written in Roman Egypt.", s: ["egypt"], th: ["thoth"] },
  { y: 330, when: "c. 330 CE", t: "Aksum turns Christian", d: "King Ezana of Aksum adopts Christianity, making Ethiopia one of the oldest Christian kingdoms in the world.", s: ["ethiopia"], th: ["zion"] },
  { y: 800, when: "c. 800 CE", t: "The Emerald Tablet in Arabic", d: "The earliest known version of the tablet behind \"as above, so below\" appears in an Arabic work, the Secret of Creation, as words of Hermes.", s: ["egypt"], th: ["thoth"] },
  { y: 1150, when: "c. 1000–1300 CE", t: "East Polynesia is settled", d: "Voyagers reach Hawaiʻi and Rapa Nui, and finally Aotearoa New Zealand around 1250–1300: the last large land on Earth settled by people.", s: ["pacific"], th: ["ocean"] },
  { y: 1270, when: "1270", t: "The Solomonic dynasty is restored", d: "Yekuno Amlak takes the throne, claiming descent from Solomon and Sheba. The line runs until Haile Selassie.", s: ["ethiopia"], th: ["zion"] },
  { y: 1320, when: "early 1300s", t: "The Kebra Nagast", d: "\"Glory of the Kings\" is compiled in Ge'ez, telling how the Ark came to Ethiopia and backing the dynasty's claim.", s: ["ethiopia"], th: ["zion"] },
  { y: 1463, when: "1463", t: "Ficino translates the Hermetica", d: "Cosimo de' Medici tells Marsilio Ficino to put Plato aside and translate Hermes first, since Hermes was then thought to be far more ancient.", s: ["egypt"], th: ["thoth"] },
  { y: 1614, when: "1614", t: "Casaubon dates the Hermetica", d: "The scholar Isaac Casaubon shows from their Greek that the Hermetic texts were written in the Christian era, not in ancient Egypt.", s: ["egypt"], th: ["thoth"] },
  { y: 1722, when: "1722", t: "Europeans sight Samoa", d: "The Dutch explorer Jacob Roggeveen is the first European known to see the islands.", s: ["pacific"], th: ["samoa"] },
  { y: 1739, when: "1739", t: "Hume's Treatise of Human Nature", d: "Looking inward, Hume finds no fixed self, only a bundle of perceptions.", s: ["self"], th: [] },

  // ---------- 1800s ----------
  { y: 1804, when: "1804", t: "Haiti wins independence", d: "The Haitian Revolution creates the first Black republic, after enslaved people defeat French rule.", s: ["liberation"], th: [] },
  { y: 1807, when: "1807", t: "Hegel's Phenomenology of Spirit", d: "Includes the struggle between master and slave: self-consciousness needs recognition from another, and only mutual recognition really counts.", s: ["self", "marx"], th: ["seen", "hegel"] },
  { y: 1822, when: "1822", t: "Champollion reads hieroglyphs", d: "Using the Rosetta Stone, Champollion cracks the script that Egyptians credited to Thoth, god of writing.", s: ["egypt", "linguistics"], th: ["thoth"] },
  { y: 1844, when: "1844", t: "Marx on alienation", d: "In notebooks later published as the Economic and Philosophic Manuscripts, Marx describes four ways work under capitalism estranges people.", s: ["marx"], th: ["hegel"] },
  { y: 1845, when: "1845", t: "Douglass's Narrative", d: "Frederick Douglass's account of slavery describes, in its first chapter, Aunt Hester's scream: the moment Fred Moten later starts In the Break from.", s: ["liberation", "relation"], th: ["seen"] },
  { y: 1848, when: "1848", t: "The Communist Manifesto", d: "Marx and Engels: \"The history of all hitherto existing society is the history of class struggles.\"", s: ["marx"], th: ["hegel"] },
  { y: 1867, when: "1867", t: "Capital, Volume One", d: "Marx sets out labour power, surplus value and commodity fetishism.", s: ["marx"], th: ["hegel"] },
  { y: 1872, when: "1872", t: "The Birth of Tragedy", d: "Nietzsche's first book: the Apollonian (form and order) and the Dionysian (ecstasy) both drive great art.", s: ["self"], th: [] },
  { y: 1882, when: "1882", t: "Eternal recurrence", d: "In The Gay Science Nietzsche asks: could you welcome living this exact life again, forever? Amor fati, love of fate, appears in the same book.", s: ["self"], th: [] },
  { y: 1890, when: "1890", t: "Engels writes to Joseph Bloch", d: "The economy decides history only \"in the last instance\": ideas, law and politics push back.", s: ["marx"], th: ["hegel"] },
  { y: 1891, when: "1891", t: "Codrington's The Melanesians", d: "A missionary's book makes mana famous in Europe, where it becomes a general word for sacred power.", s: ["pacific", "linguistics"], th: ["ocean"] },
  { y: 1896, when: "1896", t: "Ethiopia wins at Adwa", d: "Emperor Menelik II's army defeats Italy. Ethiopia stays independent, a symbol of Black freedom worldwide.", s: ["ethiopia", "liberation"], th: ["zion"] },
  { y: 1899, when: "1899", t: "Samoa is split in two", d: "Germany takes the western islands and the United States the eastern ones, which become American Samoa.", s: ["pacific"], th: ["samoa"] },

  // ---------- 1900–1949 ----------
  { y: 1903, when: "1903", t: "The Souls of Black Folk", d: "W. E. B. Du Bois names double consciousness: always seeing yourself through the eyes of a world that looks down on you.", s: ["liberation", "self"], th: ["seen"] },
  { y: 1911, when: "1911", t: "Adler breaks with Freud", d: "Alfred Adler leaves Freud's circle and builds individual psychology, centred on goals rather than the past.", s: ["self"], th: [] },
  { y: 1914, when: "1914", t: "New Zealand takes Western Samoa", d: "At the start of the First World War, New Zealand troops occupy German Samoa.", s: ["pacific"], th: ["samoa"] },
  { y: 1918, when: "1918", t: "Influenza devastates Samoa", d: "A ship allowed to dock under New Zealand rule brings the flu. About a fifth of Western Samoa's people die, while quarantined American Samoa has no deaths. The anger feeds the Mau.", s: ["pacific"], th: ["samoa"] },
  { y: 1926, when: "1926", t: "The Mau movement organises", d: "Samoans build a non-violent movement against New Zealand rule.", s: ["pacific", "liberation"], th: ["samoa"] },
  { y: 1929.1, when: "1929", t: "Krishnamurti: \"Truth is a pathless land\"", d: "Krishnamurti dissolves the order built around him as a world teacher, telling followers no organisation can lead them to truth.", s: ["self"], th: [] },
  { y: 1929.2, when: "1929–1935", t: "Gramsci's Prison Notebooks", d: "Jailed by Mussolini, Antonio Gramsci writes about hegemony: rule by consent as well as force.", s: ["marx"], th: ["hegel"] },
  { y: 1929.9, when: "28 Dec 1929", t: "Black Saturday", d: "New Zealand police fire on a Mau procession in Apia. Tupua Tamasese Lealofi III is shot and urges peace as he dies.", s: ["pacific", "liberation"], th: ["samoa"] },
  { y: 1930, when: "1930", t: "Haile Selassie is crowned", d: "Ras Tafari Makonnen becomes Emperor Haile Selassie I, the last of the Solomonic line.", s: ["ethiopia"], th: ["zion"] },
  { y: 1933, when: "early 1930s", t: "Rastafari begins in Jamaica", d: "Preachers such as Leonard Howell read the coronation as prophecy fulfilled. The movement takes its name from Ras Tafari.", s: ["ethiopia"], th: ["zion"] },
  { y: 1935, when: "1935–1941", t: "Italy occupies Ethiopia", d: "Mussolini invades. Haile Selassie appeals to the League of Nations from exile and returns in 1941.", s: ["ethiopia"], th: ["zion"] },
  { y: 1939, when: "1939", t: "Césaire's Notebook of a Return to the Native Land", d: "Aimé Césaire's poem helps launch Négritude. In Martinique he teaches a teenage Frantz Fanon.", s: ["liberation", "relation"], th: ["martinique"] },
  { y: 1943, when: "1943", t: "Sartre's Being and Nothingness", d: "The look: realising someone sees you turns you into an object in their world.", s: ["self"], th: ["seen"] },
  { y: 1946, when: "1946", t: "Man's Search for Meaning", d: "Viktor Frankl, a psychiatrist who survived the Nazi camps, argues we can always choose our attitude and find meaning.", s: ["self"], th: [] },
  { y: 1949, when: "1949", t: "Lacan's mirror stage", d: "Lacan's best-known paper (first given in 1936): a baby's sense of self begins with an image outside it.", s: ["self"], th: ["seen"] },

  // ---------- 1950–1979 ----------
  { y: 1952, when: "1952", t: "Black Skin, White Masks", d: "Fanon's first book, on what racism and the white gaze do to the mind.", s: ["liberation", "self"], th: ["seen", "martinique"] },
  { y: 1954, when: "1954", t: "Stolen Legacy", d: "George G. M. James argues Greek philosophy was taken from Egypt. Most classicists reject his evidence, though Greek debts to Egypt are real.", s: ["egypt", "liberation"], th: ["thoth"] },
  { y: 1955, when: "1955", t: "Notes of a Native Son", d: "James Baldwin's essays on race, America and his father.", s: ["liberation"], th: [] },
  { y: 1956, when: "1956", t: "Fanon resigns his post", d: "Fanon quits his post as a psychiatrist at Blida-Joinville hospital in Algeria and joins the independence struggle.", s: ["liberation"], th: ["martinique"] },
  { y: 1961, when: "1961", t: "The Wretched of the Earth", d: "Published the year Fanon dies, with a preface by Sartre. It warns of a new elite simply replacing the colonizer.", s: ["liberation"], th: ["martinique"] },
  { y: 1962, when: "1 Jan 1962", t: "Samoa is independent", d: "Western Samoa becomes the first Pacific Island nation to win independence.", s: ["pacific"], th: ["samoa"] },
  { y: 1963, when: "1963", t: "Foucault's The Birth of the Clinic", d: "The medical gaze: how modern medicine came to see a patient as a body to examine.", s: ["self"], th: ["seen"] },
  { y: 1964, when: "1964", t: "Jung's Man and His Symbols", d: "Jung's last project, finished just before his death in 1961: archetypes and the collective unconscious, for general readers.", s: ["self"], th: [] },
  { y: 1966.3, when: "April 1966", t: "Haile Selassie visits Jamaica", d: "Huge crowds meet his plane in Kingston. Rastafari still mark 21 April as Grounation Day.", s: ["ethiopia"], th: ["zion"] },
  { y: 1966.5, when: "June 1966", t: "\"Black Power\"", d: "Stokely Carmichael, later Kwame Ture, makes the phrase a rallying cry in Greenwood, Mississippi.", s: ["liberation"], th: ["solidarity"] },
  { y: 1966.8, when: "October 1966", t: "The Black Panther Party", d: "Founded in Oakland to defend Black neighbourhoods from police violence and run community programmes.", s: ["liberation"], th: ["solidarity"] },
  { y: 1969, when: "December 1969", t: "Fred Hampton is killed", d: "Chicago police kill the 21-year-old Black Panther leader in a pre-dawn raid on his apartment.", s: ["liberation"], th: ["solidarity"] },
  { y: 1971, when: "1971", t: "The Polynesian Panthers", d: "Young Pacific Islanders in Auckland model themselves on the Black Panthers to fight racism and police harassment, and later the dawn raids on their families.", s: ["pacific", "liberation"], th: ["solidarity"] },
  { y: 1974, when: "1974", t: "Haile Selassie is deposed", d: "A military committee, the Derg, removes the emperor. He dies in 1975, ending the Solomonic dynasty.", s: ["ethiopia"], th: ["zion"] },
  { y: 1974.5, when: "1974", t: "Judgment under Uncertainty", d: "Tversky and Kahneman describe the shortcuts that trip up judgment, including anchoring.", s: ["pricing"], th: ["minds"] },
  { y: 1975, when: "1975", t: "Grice's \"Logic and Conversation\"", d: "The cooperative principle and the four maxims behind implicature.", s: ["linguistics"], th: [] },
  { y: 1975.5, when: "1975", t: "Mulvey's male gaze", d: "Laura Mulvey argues that film frames women as objects for a male viewer.", s: ["self"], th: ["seen"] },
  { y: 1976, when: "1976", t: "Hōkūleʻa sails to Tahiti", d: "Guided by the Micronesian navigator Mau Piailug, without instruments, the canoe proves the old voyages could be planned.", s: ["pacific"], th: ["ocean"] },
  { y: 1978, when: "1978", t: "The LDS priesthood ban ends", d: "The church lifts its bar on Black men in the priesthood, after long framing Polynesians as descendants of Israel.", s: ["pacific", "liberation"], th: ["solidarity"] },
  { y: 1979, when: "1979", t: "Prospect theory", d: "Kahneman and Tversky: we judge gains and losses from a reference point, and losses loom larger than equal gains.", s: ["pricing"], th: ["minds"] },

  // ---------- 1980–today ----------
  { y: 1981, when: "1981", t: "Women, Race & Class", d: "Angela Davis brings gender and class into the history of race.", s: ["liberation"], th: [] },
  { y: 1981.4, when: "May 1981", t: "Bob Marley dies", d: "The singer who carried Rastafari's Zion and Babylon around the world dies at 36.", s: ["ethiopia"], th: ["zion"] },
  { y: 1990, when: "1990", t: "Poetics of Relation", d: "Édouard Glissant: identity as a spreading rhizome rather than a single root, and the right to opacity.", s: ["relation"], th: ["martinique", "hegel"] },
  { y: 1993, when: "1993", t: "\"Our Sea of Islands\"", d: "Epeli Hau'ofa recasts the Pacific as an ocean that connects its peoples, not one that isolates them.", s: ["pacific", "relation"], th: ["ocean"] },
  { y: 1993.5, when: "1993", t: "From a Native Daughter", d: "Haunani-Kay Trask's essays on colonialism and sovereignty in Hawaiʻi.", s: ["pacific", "liberation"], th: [] },
  { y: 2002, when: "2002", t: "Kahneman's Nobel Prize", d: "A psychologist wins the economics prize for the work with Tversky, who had died in 1996.", s: ["pricing"], th: ["minds"] },
  { y: 2003, when: "2003", t: "Moten's In the Break", d: "Fred Moten follows Aunt Hester's scream into jazz: the object that resists.", s: ["relation"], th: ["seen"] },
  { y: 2011, when: "2011", t: "Thinking, Fast and Slow", d: "Kahneman's book on System 1 and System 2. Glissant dies the same year.", s: ["pricing"], th: ["minds"] },
  { y: 2013, when: "2013", t: "The Undercommons", d: "Harney and Moten on study, and the spaces inside institutions that don't belong to them.", s: ["relation"], th: [] },
  { y: 2013.5, when: "2013", t: "The Courage to Be Disliked", d: "A Japanese bestseller that teaches Adler's ideas as a dialogue between a philosopher and a young man.", s: ["self"], th: [] },
  { y: 2015, when: "2015", t: "Confessions of the Pricing Man", d: "Hermann Simon on price as the strongest profit lever, and why price wars destroy value.", s: ["pricing"], th: ["minds"] }
];
