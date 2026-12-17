const S=[
{id:"sacred",name:"Sacred Texts",intro:"Words held holy across traditions, translated and handed down for centuries.",items:[
["In the beginning was the Word, and the Word was with God, and the Word was God.","Gospel of John 1:1","Christianity"],
["Be still, and know that I am God.","Psalm 46:10","Hebrew Bible"],
["Hatred does not cease by hatred, but only by love; this is the eternal rule.","Dhammapada 5","Buddhism"],
["Verily, with hardship comes ease.","Qur’an 94:6","Islam"],
["Whoever saves one life, saves the whole world.","Talmud, Sanhedrin 37a","Judaism"],
["A journey of a thousand miles begins with a single step.","Tao Te Ching 64","Taoism"],
["You have the right to your actions, but never to the fruit of your actions.","Bhagavad Gita 2.47 (paraphrased)","Hinduism"]]},
{id:"history",name:"History",intro:"Voices from the turning points: speeches, dispatches and verdicts on the past.",items:[
["I came, I saw, I conquered.","Julius Caesar, 47 BC","Rome"],
["Government of the people, by the people, for the people, shall not perish from the earth.","Abraham Lincoln, Gettysburg Address, 1863","United States"],
["We shall never surrender.","Winston Churchill, 1940","Britain"],
["The only thing we have to fear is fear itself.","Franklin D. Roosevelt, 1933","United States"],
["Those who cannot remember the past are condemned to repeat it.","George Santayana, 1905","Spain and United States"],
["Man is born free, and everywhere he is in chains.","Jean-Jacques Rousseau, 1762","France"]]},
{id:"lit",name:"Literature",intro:"Opening lines and famous sentences from the shelves of world literature.",items:[
["All the world’s a stage, and all the men and women merely players.","William Shakespeare, As You Like It","England"],
["To be, or not to be, that is the question.","William Shakespeare, Hamlet","England"],
["Call me Ishmael.","Herman Melville, Moby-Dick, 1851","United States"],
["It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.","Jane Austen, Pride and Prejudice, 1813","England"],
["Beauty will save the world.","Fyodor Dostoevsky, The Idiot, 1869","Russia"],
["The only way to get rid of a temptation is to yield to it.","Oscar Wilde, The Picture of Dorian Gray, 1890","Ireland"]]},
{id:"myth",name:"Myth & Legend",intro:"Older than writing: fragments from epics, sagas and the sayings of the gods.",items:[
["Cattle die, kinsmen die, you yourself will die; but fair fame never dies for the one who earns it.","Hávamál, stanza 76 (paraphrased)","Norse"],
["Know thyself.","Inscription at the Temple of Apollo, Delphi","Greek"],
["Only Hope stayed within the jar, under its rim, and did not fly out.","Hesiod, Works and Days (paraphrased)","Greek"],
["Gilgamesh, where are you roaming? The life you seek you will never find.","Epic of Gilgamesh (paraphrased)","Mesopotamia"],
["I have not caused pain. I have not made anyone weep.","Egyptian Book of the Dead, Spell 125 (paraphrased)","Egypt"]]},
{id:"phil",name:"Philosophy",intro:"Short arguments for how to think, live and die well.",items:[
["The unexamined life is not worth living.","Socrates, in Plato’s Apology","Greece"],
["It does not matter how slowly you go as long as you do not stop.","Confucius","China"],
["What stands in the way becomes the way.","Marcus Aurelius, Meditations 5.20 (paraphrased)","Rome"],
["It is not that we have a short time to live, but that we waste much of it.","Seneca, On the Shortness of Life","Rome"],
["People are disturbed not by things, but by the views they take of them.","Epictetus, Enchiridion 5","Greece and Rome"]]},
{id:"prov",name:"World Proverbs",intro:"Anonymous wisdom, shaped by many mouths over many generations.",items:[
["Until the lion learns to write, every story will glorify the hunter.","African proverb","Africa"],
["Fall seven times, stand up eight.","Japanese proverb","Japan"],
["When spider webs unite, they can tie up a lion.","Ethiopian proverb","Ethiopia"],
["He who asks a question is a fool for five minutes; he who does not ask remains a fool forever.","Chinese proverb","China"],
["Trust in God, but tie your camel.","Arabic proverb","Arab world"],
["It takes a village to raise a child.","African proverb","Africa"]]}
];
const X={
sacred:[["The Lord is my shepherd; I shall not want.","Psalm 23:1","Hebrew Bible and Christianity"],["Thou shalt love thy neighbour as thyself.","Leviticus 19:18","Hebrew Bible"]],
history:[["To no one will we sell, to no one deny or delay right or justice.","Magna Carta, clause 40, 1215","England"],["Freedom is the sure possession of those alone who have the courage to defend it.","Pericles, funeral oration (paraphrased)","Athens"]],
lit:[["We are such stuff as dreams are made on, and our little life is rounded with a sleep.","William Shakespeare, The Tempest","England"],["Abandon all hope, ye who enter here.","Dante, Inferno, Canto III (Longfellow translation)","Italy"]],
myth:[["Tell me, Muse, of the man of many ways.","Homer, Odyssey, opening (paraphrased)","Greek"],["Even a short life may be long enough to be remembered by the gods.","Norse saga tradition (paraphrased)","Norse"]],
phil:[["Knowing others is intelligence; knowing yourself is true wisdom.","Tao Te Ching 33","China"],["No man ever steps in the same river twice.","Heraclitus (paraphrased)","Greece"]],
prov:[["Hurry, hurry has no blessing.","Swahili proverb","East Africa"],["Drop by drop, a lake is formed.","Turkish proverb","Turkey"]]};
S.forEach(s=>X[s.id].forEach(q=>s.items.push(q)));

const X2={
sacred:[["Let there be light: and there was light.","Genesis 1:3","Hebrew Bible"],["The light shineth in darkness; and the darkness comprehended it not.","Gospel of John 1:5","Christianity"],["Ask, and it shall be given you; seek, and ye shall find.","Gospel of Matthew 7:7","Christianity"]],
history:[["We hold these truths to be self-evident, that all men are created equal.","Declaration of Independence, 1776","United States"],["Give me liberty, or give me death!","Patrick Henry, 1775","United States"]],
lit:[["It was the best of times, it was the worst of times.","Charles Dickens, A Tale of Two Cities, 1859","England"],["All happy families are alike; each unhappy family is unhappy in its own way.","Leo Tolstoy, Anna Karenina, 1877","Russia"],["Whatever our souls are made of, his and mine are the same.","Emily Brontë, Wuthering Heights, 1847","England"]],
myth:[["Fortune favors the bold.","Virgil, Aeneid 10.284 (paraphrased)","Rome"],["Even a god cannot change the past.","Agathon, quoted by Aristotle (paraphrased)","Greek"]],
phil:[["I think, therefore I am.","René Descartes, 1637","France"],["He who has a why to live can bear almost any how.","Friedrich Nietzsche, 1889 (paraphrased)","Germany"],["Man is the measure of all things.","Protagoras (paraphrased)","Greece"]],
prov:[["Better to light a candle than to curse the darkness.","Proverb, often attributed to China","East Asia"],["The darkest hour is just before the dawn.","English proverb","England"],["If you want to go fast, go alone; if you want to go far, go together.","African proverb (attributed)","Africa"]]};
S.forEach(s=>X2[s.id].forEach(q=>s.items.push(q)));
const P={sacred:"Which of these words could you carry with you into today?",history:"What would acting on this look like in your own small corner of history?",lit:"Whose voice does this sentence give you permission to use?",myth:"What would you want to be remembered for when the story is told?",phil:"What is one belief here that you could test this week?",prov:"Who in your life already lives by this saying?",saved:"Why did these words stay with you?"};
const RAW={
sacred:[["Sacred Texts Archive","https://www.sacred-texts.com","Free translations of scriptures from many religions."],["Bible Gateway","https://www.biblegateway.com","Read and compare Bible translations."],["Quran.com","https://quran.com","The Qur’an with translations and recitations."],["Sefaria","https://www.sefaria.org","Jewish texts and commentary, free and searchable."],["Access to Insight","https://www.accesstoinsight.org","Early Buddhist texts including the Dhammapada."]],
history:[["The Avalon Project (Yale)","https://avalon.law.yale.edu","Full texts of speeches, treaties and historic documents."],["World History Encyclopedia","https://www.worldhistory.org","Free, reviewed articles on every era and region."],["Library of Congress","https://www.loc.gov","Primary sources, maps, letters and photographs."],["National Archives","https://www.archives.gov","Founding documents and historic records."],["Internet Archive","https://archive.org","Millions of free books and historic texts."]],
lit:[["Project Gutenberg","https://www.gutenberg.org","Complete public-domain novels, plays and poems."],["Standard Ebooks","https://standardebooks.org","Beautifully formatted free classics."],["Poetry Foundation","https://www.poetryfoundation.org","Poems, poets and essays to keep reading."],["Folger Shakespeare Library","https://www.folger.edu","Free texts and guides to Shakespeare."],["Wikisource","https://en.wikisource.org","A free library of source texts."]],
myth:[["Theoi Greek Mythology","https://www.theoi.com","Gods, heroes and the ancient sources that mention them."],["Perseus Digital Library","https://www.perseus.tufts.edu","Greek and Roman texts in translation."],["Sacred Texts Archive","https://www.sacred-texts.com","The Eddas, Egyptian and Near Eastern texts."],["Electronic Text Corpus of Sumerian Literature","https://etcsl.orinst.ox.ac.uk","Translations of ancient Sumerian myths and epics."],["World History Encyclopedia","https://www.worldhistory.org","Background on the civilizations behind the myths."]],
phil:[["Stanford Encyclopedia of Philosophy","https://plato.stanford.edu","Expert articles on thinkers and ideas."],["Internet Encyclopedia of Philosophy","https://iep.utm.edu","Clear, accessible introductions to philosophy."],["Internet Classics Archive","https://classics.mit.edu","Plato, Aristotle, Epictetus and more in translation."],["Project Gutenberg","https://www.gutenberg.org","Full works of Seneca, Marcus Aurelius and others."],["Perseus Digital Library","https://www.perseus.tufts.edu","Classical philosophy texts and tools."]],
prov:[["Wikiquote","https://en.wikiquote.org","Proverbs and quotations grouped by culture, with sources."],["World History Encyclopedia","https://www.worldhistory.org","Context on the cultures these sayings come from."],["Internet Archive","https://archive.org","Free collections of proverbs and folklore."],["Wikisource","https://en.wikisource.org","Source texts of folklore collections."],["Project Gutenberg","https://www.gutenberg.org","Folk tales and proverb collections from around the world."]],
saved:[["Wikiquote","https://en.wikiquote.org","Check any quote against its original source."],["Project Gutenberg","https://www.gutenberg.org","Read the full books your quotes came from."],["Internet Archive","https://archive.org","Borrow and read millions of books."]]};
const R=Object.fromEntries(Object.entries(RAW).map(([k,v])=>[k,v.map(r=>({a:r[0],b:r[1],c:r[2]}))]));
