/* ALL WORDS ON THE SITE, in English (en) and Malayalam (ml) */
(function () {
  const LC = (window.LC = window.LC || {});

  LC.subjects = {
    ml: { en: 'Malayalam', ml: 'മലയാളം', color: '#D6336C', soft: '#FDE4EC', steps: { en: ['Letters', 'Vowel signs', 'Words', 'Sentences', 'Story'], ml: ['അക്ഷരം', 'ചിഹ്നം', 'വാക്ക്', 'വാക്യം', 'കഥ'] } },
    en: { en: 'English', ml: 'ഇംഗ്ലീഷ്', color: '#1B74D4', soft: '#E1EEFC', steps: { en: ['Letters', 'Sounds', 'Words', 'Sentences', 'Story'], ml: ['അക്ഷരം', 'ശബ്ദം', 'വാക്ക്', 'വാക്യം', 'കഥ'] } },
    hi: { en: 'Hindi', ml: 'ഹിന്ദി', color: '#EE9B00', soft: '#FFF1D2', steps: { en: ['Letters', 'Matras', 'Words', 'Sentences', 'Story'], ml: ['അക്ഷരം', 'മാത്ര', 'വാക്ക്', 'വാക്യം', 'കഥ'] } },
    ma: { en: 'Maths', ml: 'കണക്ക്', color: '#1B7A3A', soft: '#E0F3E5', steps: { en: ['Numbers', 'Adding', 'Taking away', 'Multiplying', 'Problems'], ml: ['സംഖ്യ', 'കൂട്ടൽ', 'കുറയ്ക്കൽ', 'ഗുണനം', 'പ്രശ്നം'] } },
    th: { en: 'Thinking', ml: 'ചിന്ത', color: '#8A5BE0', soft: '#EEE7FC' }
  };
  LC.order = ['ml', 'en', 'hi', 'ma'];

  /* Instructions. Each one is also recorded as audio in both languages. */
  LC.prompts = {
    hearLetter: { en: 'Listen. Tap the letter you hear.', ml: 'കേൾക്കൂ. കേട്ട അക്ഷരം തൊടൂ.' },
    hearSound: { en: 'Listen. Tap what you hear.', ml: 'കേൾക്കൂ. കേട്ടത് തൊടൂ.' },
    hearWord: { en: 'Listen. Tap the word you hear.', ml: 'കേൾക്കൂ. കേട്ട വാക്ക് തൊടൂ.' },
    smallLetter: { en: 'Which small letter matches this one?', ml: 'ഇതിന്റെ ചെറിയ അക്ഷരം ഏതാണ്?' },
    nextLetter: { en: 'Which letter comes next?', ml: 'അടുത്ത അക്ഷരം ഏതാണ്?' },
    firstLetter: { en: 'What is the first letter?', ml: 'ആദ്യത്തെ അക്ഷരം ഏതാണ്?' },
    missingLetter: { en: 'Which letter is missing?', ml: 'വിട്ടുപോയ അക്ഷരം ഏതാണ്?' },
    missingPart: { en: 'Which part is missing?', ml: 'വിട്ടുപോയ ഭാഗം ഏതാണ്?' },
    rhyme: { en: 'Which word has the same ending sound?', ml: 'ഇതുപോലെ അവസാനിക്കുന്ന വാക്ക് ഏതാണ്?' },
    joinSign: { en: 'Join them. What do you get?', ml: 'രണ്ടും ചേർന്നാൽ എന്ത് കിട്ടും?' },
    picWord: { en: 'What is this?', ml: 'ഇത് എന്താണ്?' },
    wordPic: { en: 'Read. Tap the picture.', ml: 'വായിക്കൂ. ചിത്രം തൊടൂ.' },
    buildWord: { en: 'Make this word.', ml: 'ഈ വാക്ക് ഉണ്ടാക്കൂ.' },
    picSentence: { en: 'What is happening in the picture?', ml: 'ചിത്രത്തിൽ എന്താണ് നടക്കുന്നത്?' },
    fillGap: { en: 'Which word goes here?', ml: 'ഇവിടെ ഏത് വാക്ക് വരും?' },
    orderWords: { en: 'Put the words in order.', ml: 'വാക്കുകൾ ക്രമത്തിൽ വെക്കൂ.' },
    readAnswer: { en: 'Read. Tap the answer.', ml: 'വായിക്കൂ. ഉത്തരം തൊടൂ.' },
    storyAnswer: { en: 'Read the story. Tap the answer.', ml: 'കഥ വായിക്കൂ. ഉത്തരം തൊടൂ.' },
    hearNumber: { en: 'Listen. Write the number you hear.', ml: 'കേൾക്കൂ. കേട്ട സംഖ്യ എഴുതൂ.' },
    placeValue: { en: 'Look at the underlined digit.', ml: 'അടിവരയിട്ട അക്കം നോക്കൂ.' },
    biggest: { en: 'Which is the biggest?', ml: 'ഏറ്റവും വലുത് ഏതാണ്?' },
    justAfter: { en: 'Which number comes just after this?', ml: 'ഇതിന് തൊട്ടടുത്ത സംഖ്യ ഏതാണ്?' },
    solve: { en: 'How much is it?', ml: 'ഉത്തരം എത്രയാണ്?' },
    wordProblem: { en: 'Read. Write the answer.', ml: 'വായിക്കൂ. ഉത്തരം എഴുതൂ.' },
    pattern: { en: 'What comes next?', ml: 'അടുത്തത് ഏതാണ്?' },
    patternNum: { en: 'Which number comes next?', ml: 'അടുത്ത സംഖ്യ ഏതാണ്?' },
    oddOne: { en: 'Which one is different?', ml: 'കൂട്ടത്തിൽ ചേരാത്തത് ഏതാണ്?' },
    memory: { en: 'Look. Remember the order.', ml: 'നോക്കൂ. ക്രമം ഓർത്തുവെക്കൂ.' },
    memoryTap: { en: 'Now tap them in the same order.', ml: 'ഇനി അതേ ക്രമത്തിൽ തൊടൂ.' },
    tapFlowers: { en: 'Tap all the flowers.', ml: 'എല്ലാ പൂക്കളും തൊടൂ.' },
    tapFish: { en: 'Tap all the fish.', ml: 'എല്ലാ മീനുകളും തൊടൂ.' },
    tapMango: { en: 'Tap all the mangoes.', ml: 'എല്ലാ മാമ്പഴവും തൊടൂ.' },
    tapRedTri: { en: 'Tap all the red triangles.', ml: 'എല്ലാ ചുവന്ന ത്രികോണവും തൊടൂ.' },
    tapBlueCircle: { en: 'Tap all the blue circles.', ml: 'എല്ലാ നീല വട്ടവും തൊടൂ.' },
    tapYellowSquare: { en: 'Tap all the yellow squares.', ml: 'എല്ലാ മഞ്ഞ ചതുരവും തൊടൂ.' }
  };

  /* About-me questions: picture cards. They shape how to teach, they are never scored.
     Each answer: [id, English, Malayalam, picture in assets/img] */
  LC.about = [
    { id: 'reading', q: { en: 'Do you like reading?', ml: 'വായിക്കാൻ ഇഷ്ടമാണോ?' },
      o: [['happy', 'I like it', 'ഇഷ്ടം', 'a-read-happy'], ['ok', 'It is okay', 'കുഴപ്പമില്ല', 'a-read-ok'], ['hard', 'It is hard', 'ബുദ്ധിമുട്ട്', 'a-read-hard']] },
    { id: 'maths', q: { en: 'Do you like maths?', ml: 'കണക്ക് ഇഷ്ടമാണോ?' },
      o: [['happy', 'I like it', 'ഇഷ്ടം', 'a-math-happy'], ['ok', 'It is okay', 'കുഴപ്പമില്ല', 'a-math-ok'], ['hard', 'It is hard', 'ബുദ്ധിമുട്ട്', 'a-math-hard']] },
    { id: 'helps', q: { en: 'How do you learn best?', ml: 'എങ്ങനെ പഠിക്കാനാണ് എളുപ്പം?' },
      o: [['explain', 'Teacher explains', 'ടീച്ചർ പറഞ്ഞുതന്നാൽ', 'a-explain'], ['pictures', 'Pictures and videos', 'ചിത്രം കണ്ടാൽ', 'a-pictures'], ['practice', 'Doing it again', 'പലതവണ ചെയ്താൽ', 'a-practice'], ['friends', 'With friends', 'കൂട്ടുകാരുടെ കൂടെ', 'a-friends']] },
    { id: 'home', q: { en: 'Who helps you at home?', ml: 'വീട്ടിൽ ആരാണ് പഠിപ്പിക്കുന്നത്?' },
      o: [['parent', 'Mother or father', 'അമ്മ, അച്ഛൻ', 'a-parent'], ['sibling', 'Brother or sister', 'ചേട്ടൻ, ചേച്ചി', 'a-sibling'], ['tuition', 'Tuition teacher', 'ട്യൂഷൻ ടീച്ചർ', 'a-tuition'], ['alone', 'I study alone', 'ഞാൻ തനിച്ച്', 'a-alone']] },
    { id: 'love', q: { en: 'What do you like most?', ml: 'ഏറ്റവും ഇഷ്ടം എന്താണ്?' },
      o: [['sports', 'Games', 'കളി', 'a-sports'], ['animals', 'Animals', 'മൃഗങ്ങൾ', 'a-animals'], ['stories', 'Stories', 'കഥ', 'a-stories'], ['making', 'Drawing', 'ചിത്രം വര', 'a-making'], ['music', 'Songs and dance', 'പാട്ടും ഡാൻസും', 'a-music']] }
  ];
  LC.aboutText = {
    helps: { explain: 'learns best when someone explains slowly, one step at a time', pictures: 'learns best with pictures and short videos', practice: 'learns best by repeating a task many times', friends: 'learns best in games and pair work' },
    home: { parent: 'a parent helps at home', sibling: 'a brother, sister or relative helps at home', tuition: 'a tuition teacher helps', alone: 'studies alone at home, so finish practice in class and keep homework short' },
    love: { sports: 'games and sports', animals: 'animals and plants', stories: 'stories and cartoons', making: 'drawing and making things', music: 'songs and dance' }
  };

  /* Skills tested, as they appear in the report */
  LC.skills = {
    'ml.vowel': ['Knows vowel letters', 'സ്വരാക്ഷരങ്ങൾ അറിയാം'], 'ml.cons': ['Knows consonant letters', 'വ്യഞ്ജനാക്ഷരങ്ങൾ അറിയാം'],
    'ml.look': ['Tells similar-looking letters apart', 'സാമ്യമുള്ള അക്ഷരങ്ങൾ തിരിച്ചറിയുന്നു'], 'ml.first': ['Hears the first sound of a word', 'വാക്കിന്റെ ആദ്യ ശബ്ദം തിരിച്ചറിയുന്നു'],
    'ml.sign': ['Reads vowel signs', 'സ്വരചിഹ്നങ്ങൾ വായിക്കുന്നു'], 'ml.length': ['Hears short and long vowels', 'ഹ്രസ്വവും ദീർഘവും തിരിച്ചറിയുന്നു'], 'ml.join': ['Joins a letter and a sign', 'അക്ഷരവും ചിഹ്നവും ചേർക്കുന്നു'],
    'ml.word': ['Reads simple words', 'ലളിതമായ വാക്കുകൾ വായിക്കുന്നു'], 'ml.double': ['Reads double letters (മ്മ, ക്ക)', 'കൂട്ടക്ഷരങ്ങൾ വായിക്കുന്നു'], 'ml.spell': ['Builds words', 'വാക്കുകൾ ഉണ്ടാക്കുന്നു'],
    'ml.sentence': ['Reads a sentence', 'വാക്യം വായിക്കുന്നു'], 'ml.use': ['Chooses the right word', 'ശരിയായ വാക്ക് തിരഞ്ഞെടുക്കുന്നു'], 'ml.wordOrder': ['Puts words in order', 'വാക്കുകൾ ക്രമത്തിലാക്കുന്നു'], 'ml.understand': ['Understands short text', 'ചെറിയ ഭാഗം മനസ്സിലാക്കുന്നു'],
    'ml.find': ['Finds facts in a story', 'കഥയിലെ കാര്യങ്ങൾ കണ്ടെത്തുന്നു'], 'ml.why': ['Explains why in a story', 'കഥയിലെ കാരണങ്ങൾ മനസ്സിലാക്കുന്നു'],
    'en.name': ['Knows capital letters', 'വലിയ അക്ഷരങ്ങൾ അറിയാം'], 'en.case': ['Matches capital and small letters', 'വലുതും ചെറുതും ചേർക്കുന്നു'], 'en.mirror': ['Tells b, d, p, q apart', 'b, d, p, q തിരിച്ചറിയുന്നു'], 'en.order': ['Knows alphabet order', 'അക്ഷരക്രമം അറിയാം'],
    'en.first': ['Hears the first sound of a word', 'വാക്കിന്റെ ആദ്യ ശബ്ദം തിരിച്ചറിയുന്നു'], 'en.vowel': ['Hears short vowel sounds', 'a, e, i, o, u ശബ്ദങ്ങൾ തിരിച്ചറിയുന്നു'], 'en.rhyme': ['Hears ending sounds', 'അവസാന ശബ്ദം തിരിച്ചറിയുന്നു'],
    'en.word': ['Reads simple words', 'ലളിതമായ വാക്കുകൾ വായിക്കുന്നു'], 'en.longWord': ['Reads longer words', 'നീണ്ട വാക്കുകൾ വായിക്കുന്നു'], 'en.spell': ['Spells words', 'സ്പെല്ലിങ് അറിയാം'],
    'en.sentence': ['Reads a sentence', 'വാക്യം വായിക്കുന്നു'], 'en.grammar': ['Uses am, is, are, go, goes', 'am, is, are, go, goes ശരിയായി ഉപയോഗിക്കുന്നു'], 'en.wordOrder': ['Puts words in order', 'വാക്കുകൾ ക്രമത്തിലാക്കുന്നു'], 'en.understand': ['Understands short text', 'ചെറിയ ഭാഗം മനസ്സിലാക്കുന്നു'],
    'en.find': ['Finds facts in a story', 'കഥയിലെ കാര്യങ്ങൾ കണ്ടെത്തുന്നു'], 'en.why': ['Explains why in a story', 'കഥയിലെ കാരണങ്ങൾ മനസ്സിലാക്കുന്നു'],
    'hi.vowel': ['Knows vowel letters', 'സ്വരാക്ഷരങ്ങൾ അറിയാം'], 'hi.cons': ['Knows consonant letters', 'വ്യഞ്ജനാക്ഷരങ്ങൾ അറിയാം'], 'hi.look': ['Tells similar-looking letters apart', 'സാമ്യമുള്ള അക്ഷരങ്ങൾ തിരിച്ചറിയുന്നു'], 'hi.first': ['Hears the first sound of a word', 'വാക്കിന്റെ ആദ്യ ശബ്ദം തിരിച്ചറിയുന്നു'],
    'hi.sign': ['Reads matras', 'മാത്രകൾ വായിക്കുന്നു'], 'hi.length': ['Hears short and long vowels', 'ഹ്രസ്വവും ദീർഘവും തിരിച്ചറിയുന്നു'], 'hi.join': ['Joins a letter and a matra', 'അക്ഷരവും മാത്രയും ചേർക്കുന്നു'],
    'hi.word': ['Reads simple words', 'ലളിതമായ വാക്കുകൾ വായിക്കുന്നു'], 'hi.hear': ['Matches spoken words to print', 'കേട്ട വാക്ക് കണ്ടെത്തുന്നു'], 'hi.spell': ['Builds words', 'വാക്കുകൾ ഉണ്ടാക്കുന്നു'],
    'hi.sentence': ['Reads a sentence', 'വാക്യം വായിക്കുന്നു'], 'hi.grammar': ['Uses है, हैं, हूँ correctly', 'है, हैं, हूँ ശരിയായി ഉപയോഗിക്കുന്നു'], 'hi.wordOrder': ['Puts words in order', 'വാക്കുകൾ ക്രമത്തിലാക്കുന്നു'], 'hi.understand': ['Understands short text', 'ചെറിയ ഭാഗം മനസ്സിലാക്കുന്നു'],
    'hi.find': ['Finds facts in a story', 'കഥയിലെ കാര്യങ്ങൾ കണ്ടെത്തുന്നു'], 'hi.why': ['Explains why in a story', 'കഥയിലെ കാരണങ്ങൾ മനസ്സിലാക്കുന്നു'],
    'ma.hear': ['Writes numbers it hears', 'കേട്ട സംഖ്യ എഴുതുന്നു'], 'ma.place': ['Knows tens and ones', 'പത്തും ഒന്നും (സ്ഥാനവില) അറിയാം'], 'ma.compare': ['Compares numbers', 'സംഖ്യകൾ താരതമ്യം ചെയ്യുന്നു'], 'ma.next': ['Counts past a ten', 'പത്ത് കടന്ന് എണ്ണുന്നു'],
    'ma.add': ['Adds without carrying', 'ശിഷ്ടമില്ലാതെ കൂട്ടുന്നു'], 'ma.addCarry': ['Adds with carrying', 'ശിഷ്ടം വെച്ച് കൂട്ടുന്നു'], 'ma.add3': ['Adds 3-digit numbers', 'മൂന്നക്ക സംഖ്യ കൂട്ടുന്നു'],
    'ma.sub': ['Subtracts without borrowing', 'കടമെടുക്കാതെ കുറയ്ക്കുന്നു'], 'ma.subBorrow': ['Subtracts with borrowing', 'കടമെടുത്ത് കുറയ്ക്കുന്നു'], 'ma.sub3': ['Subtracts 3-digit numbers', 'മൂന്നക്ക സംഖ്യ കുറയ്ക്കുന്നു'],
    'ma.tables': ['Knows tables up to 5', '5 വരെയുള്ള ഗുണനപ്പട്ടിക'], 'ma.hardTables': ['Knows tables 6 to 9', '6 മുതൽ 9 വരെ ഗുണനപ്പട്ടിക'], 'ma.mul2': ['Multiplies 2-digit numbers', 'രണ്ടക്ക സംഖ്യ ഗുണിക്കുന്നു'],
    'ma.div': ['Divides', 'ഹരിക്കുന്നു'], 'ma.story1': ['Solves one-step problems', 'ഒറ്റഘട്ട പ്രശ്നം പരിഹരിക്കുന്നു'], 'ma.storyGroups': ['Solves grouping and sharing problems', 'കൂട്ടങ്ങളുടെയും വീതിക്കലിന്റെയും പ്രശ്നം'], 'ma.story2': ['Solves two-step problems', 'രണ്ടുഘട്ട പ്രശ്നം പരിഹരിക്കുന്നു'],
    'th.pattern': ['Sees patterns', 'ക്രമങ്ങൾ കണ്ടെത്തുന്നു'], 'th.odd': ['Sorts and reasons', 'തരംതിരിച്ച് ചിന്തിക്കുന്നു'], 'th.memory': ['Remembers in order', 'ക്രമത്തിൽ ഓർക്കുന്നു'], 'th.focus': ['Looks carefully', 'ശ്രദ്ധയോടെ നോക്കുന്നു']
  };

  /* Mistake patterns: what was seen, and what a teacher can do about it */
  LC.mistakes = {
    sound: { en: 'Mixes up letters that sound alike.', ml: 'ഒരുപോലെ കേൾക്കുന്ന അക്ഷരങ്ങൾ മാറിപ്പോകുന്നു.', fix: 'Say the two sounds slowly one after the other and let the child point. Use a picture for each sound.' },
    shape: { en: 'Mixes up letters that look alike.', ml: 'കാണാൻ സാമ്യമുള്ള അക്ഷരങ്ങൾ മാറിപ്പോകുന്നു.', fix: 'Trace both letters in sand or air, and say what is different. Sort letter cards into two piles.' },
    mirror: { en: 'Flips letters such as b and d, p and q.', ml: 'b-യും d-യും, p-യും q-വും പോലുള്ള അക്ഷരങ്ങൾ തിരിഞ്ഞുപോകുന്നു.', fix: 'Use the “bed” hand trick for b and d. Trace one letter for a week before adding its mirror.' },
    order: { en: 'Is not sure of alphabet order.', ml: 'അക്ഷരമാലയുടെ ക്രമം ഉറച്ചിട്ടില്ല.', fix: 'Sing from different starting letters, then arrange 6 mixed letter cards in order.' },
    vowel: { en: 'Mixes up the short vowel sounds a, e, i, o, u.', ml: 'a, e, i, o, u എന്നിവയുടെ ശബ്ദം മാറിപ്പോകുന്നു.', fix: 'Change only the middle letter: pan, pen, pin, pun. Read the set aloud every day.' },
    ending: { en: 'Misses the last sound of a word.', ml: 'വാക്കിന്റെ അവസാന ശബ്ദം ശ്രദ്ധിക്കുന്നില്ല.', fix: 'Stretch the word and clap on the last sound. Sort words by ending: -at, -un, -all.' },
    guess: { en: 'Guesses a word from its first letter.', ml: 'ആദ്യ അക്ഷരം മാത്രം നോക്കി വാക്ക് ഊഹിക്കുന്നു.', fix: 'Cover the word and open it one letter at a time, so the child reads to the end.' },
    spell: { en: 'Knows the word but cannot build it letter by letter.', ml: 'വാക്ക് അറിയാം, പക്ഷേ അക്ഷരം ചേർത്ത് ഉണ്ടാക്കാൻ കഴിയുന്നില്ല.', fix: 'Say each sound, pick its card, then read the whole word. Five words a day.' },
    smallWords: { en: 'Skips small words such as on, under and in.', ml: 'on, under, in പോലുള്ള ചെറിയ വാക്കുകൾ വിട്ടുപോകുന്നു.', fix: 'Act it out with a ball and a box: on, under, in. Then match the sentence strip.' },
    skim: { en: 'Reads part of the sentence and guesses the rest.', ml: 'വാക്യത്തിന്റെ ഒരു ഭാഗം വായിച്ച് ബാക്കി ഊഹിക്കുന്നു.', fix: 'Finger-read each word. Then ask who, what and where about the same sentence.' },
    grammar: { en: 'Uses the wrong verb form for the person.', ml: 'ആളിന് ചേരുന്ന ക്രിയാരൂപം മാറിപ്പോകുന്നു.', fix: 'Drill one pattern with real people in class: I am, she is, they are. Say it, then write it.' },
    wordUse: { en: 'Is not sure which word fits the meaning.', ml: 'അർത്ഥത്തിന് ചേരുന്ന വാക്ക് കണ്ടെത്താൻ ബുദ്ധിമുട്ടുന്നു.', fix: 'Give three wrong and one right ending, and let the child say why the wrong ones are funny.' },
    order4: { en: 'Can read the words but not arrange a sentence.', ml: 'വാക്കുകൾ വായിക്കും, പക്ഷേ വാക്യമായി ക്രമീകരിക്കാൻ കഴിയുന്നില്ല.', fix: 'Cut a sentence into word cards, mix them, and rebuild it while saying it aloud.' },
    find: { en: 'Misses facts that are written in the story.', ml: 'കഥയിൽ എഴുതിയ കാര്യങ്ങൾ വിട്ടുപോകുന്നു.', fix: 'Ask the question first, then read. The child puts a finger on the line with the answer.' },
    infer: { en: 'Finds facts but cannot yet explain why.', ml: 'കാര്യങ്ങൾ കണ്ടെത്തും, പക്ഷേ കാരണം പറയാൻ ബുദ്ധിമുട്ടുന്നു.', fix: 'Stop in the middle of a story and ask: why did this happen, and what will happen next?' },
    length: { en: 'Mixes up short and long vowel signs.', ml: 'ഹ്രസ്വവും ദീർഘവും (ഉദാ: കു, കൂ) മാറിപ്പോകുന്നു.', fix: 'Clap once for short and stretch the arms for long. Read pairs such as കുട and കൂട, or दिन and दीन.' },
    sign: { en: 'Mixes up vowel signs.', ml: 'സ്വരചിഹ്നങ്ങൾ മാറിപ്പോകുന്നു.', fix: 'Take one letter through all its signs every day. Teach two signs at a time.' },
    double: { en: 'Finds double letters hard (മ്മ, ക്ക).', ml: 'കൂട്ടക്ഷരങ്ങൾ (മ്മ, ക്ക) ബുദ്ധിമുട്ടാണ്.', fix: 'Read single and double side by side: ആമ and അമ്മ. Press harder on the double sound.' },
    reverse: { en: 'Turns the digits around (63 for 36).', ml: 'അക്കങ്ങൾ തിരിഞ്ഞുപോകുന്നു (36-ന് 63).', fix: 'Build the number with ten-sticks and ones, then write the tens first.' },
    hundreds: { en: 'Writes a number the way it sounds (306 for 36).', ml: 'കേൾക്കുന്നതുപോലെ സംഖ്യ എഴുതുന്നു (36-ന് 306).', fix: 'Use a two-box tens and ones frame. Only one digit may go in each box.' },
    place: { en: 'Does not yet see tens and ones as different.', ml: 'പത്തിന്റെയും ഒന്നിന്റെയും സ്ഥാനം തിരിച്ചറിയുന്നില്ല.', fix: 'Bundle sticks in tens. Show 47 as 4 bundles and 7 sticks before any written sums.' },
    crossTen: { en: 'Gets stuck when counting past a ten or a hundred.', ml: 'പത്തോ നൂറോ കടന്ന് എണ്ണുമ്പോൾ തെറ്റുന്നു.', fix: 'Count aloud across the ten on a number line: 68, 69, 70, 71.' },
    before: { en: 'Mixes up before and after.', ml: 'മുമ്പും ശേഷവും മാറിപ്പോകുന്നു.', fix: 'Step forward and back on a floor number line while saying before and after.' },
    noCarry: { en: 'Adds each column but forgets to carry.', ml: 'ഓരോ അക്കവും കൂട്ടും, പക്ഷേ ശിഷ്ടം ചേർക്കാൻ മറക്കുന്നു.', fix: 'Add with bundles of ten sticks and trade 10 ones for 1 ten. Write the carried 1 in a coloured box.' },
    writeBoth: { en: 'Writes both digits of a column instead of carrying.', ml: 'ശിഷ്ടം വെക്കാതെ രണ്ടക്കവും എഴുതുന്നു.', fix: 'Rule: one box, one digit. Estimate first (25 + 17 is about 40), so 312 looks wrong.' },
    wrongOp: { en: 'Chooses the wrong operation.', ml: 'ഏത് ക്രിയ ചെയ്യണം എന്നതിൽ തെറ്റുന്നു.', fix: 'Act out or draw the problem before any sum. Ask: will the answer be bigger or smaller?' },
    slip: { en: 'Knows the method but makes small counting slips.', ml: 'രീതി അറിയാം, പക്ഷേ എണ്ണുമ്പോൾ ചെറിയ തെറ്റ് വരുന്നു.', fix: 'Practise number facts to 20 for two minutes a day, and teach one way to check an answer.' },
    flip: { en: 'Always takes the smaller digit from the bigger one (72 − 28 = 56).', ml: 'എപ്പോഴും വലിയ അക്കത്തിൽനിന്ന് ചെറിയത് കുറയ്ക്കുന്നു (72 − 28 = 56).', fix: 'Show with bundles that 8 ones cannot come from 2 ones. Open one ten first, then subtract.' },
    noReduce: { en: 'Borrows but forgets to reduce the tens.', ml: 'കടമെടുക്കും, പക്ഷേ പത്തിന്റെ സ്ഥാനത്ത് കുറയ്ക്കാൻ മറക്കുന്നു.', fix: 'Cross out the old ten and write the new one above it every single time.' },
    addNotMul: { en: 'Adds instead of multiplying.', ml: 'ഗുണിക്കുന്നതിനു പകരം കൂട്ടുന്നു.', fix: 'Draw equal groups: 6 plates with 4 laddus each. Then write 4+4+4+4+4+4, then 6 × 4.' },
    tables: { en: 'Is not yet secure in the times tables.', ml: 'ഗുണനപ്പട്ടിക ഉറച്ചിട്ടില്ല.', fix: 'Learn one table a week with skip counting. Ask 5 quick facts at the start of each class.' },
    oneStep: { en: 'Stops after the first step of a two-step problem.', ml: 'രണ്ടുഘട്ട പ്രശ്നത്തിൽ ആദ്യഘട്ടത്തിൽ നിർത്തുന്നു.', fix: 'Underline the final question. Ask after each step: have I answered what was asked?' }
  };

  /* Buttons, headings and messages */
  LC.ui = {
    start: { en: 'Start', ml: 'തുടങ്ങാം' },
    resume: { en: 'Continue', ml: 'തുടരാം' },
    heroTitle: { en: 'Check the student’s level', ml: 'കുട്ടിയുടെ പഠനനില നോക്കാം' },
    name: { en: 'Student’s name', ml: 'കുട്ടിയുടെ പേര്' },
    nameErr: { en: 'Please write the student’s name.', ml: 'കുട്ടിയുടെ പേര് എഴുതൂ.' },
    cls: { en: 'Class', ml: 'ക്ലാസ്' }, clsErr: { en: 'Please choose a class.', ml: 'ക്ലാസ് തിരഞ്ഞെടുക്കൂ.' },
    code: { en: 'Admission number (optional)', ml: 'അഡ്മിഷൻ നമ്പർ (നിർബന്ധമില്ല)' },
    codeHint: { en: 'Use the same number after the course.', ml: 'കോഴ്സിനു ശേഷവും ഇതേ നമ്പർ നൽകൂ.' },
    when: { en: 'When is this check?', ml: 'ഈ പരിശോധന എപ്പോഴാണ്?' },
    whenStart: { en: 'After orientation', ml: 'ഓറിയന്റേഷനു ശേഷം' }, whenEnd: { en: 'After the course', ml: 'കോഴ്സിനു ശേഷം' },
    which: { en: 'What should we check?', ml: 'ഏതൊക്കെ വിഷയം നോക്കണം?' }, whichErr: { en: 'Choose at least one subject.', ml: 'ഒരു വിഷയമെങ്കിലും തിരഞ്ഞെടുക്കൂ.' },
    who: { en: 'Is a teacher with the child?', ml: 'കൂടെ ടീച്ചർ ഉണ്ടോ?' },
    whoYes: { en: 'Yes, with reading aloud', ml: 'ഉണ്ട്, വായന കേൾക്കാം' }, whoNo: { en: 'No, the child is alone', ml: 'ഇല്ല, കുട്ടി തനിച്ച്' },
    setupTitle: { en: 'Who is the student?', ml: 'കുട്ടി ആരാണ്?' },
    clsFirstTitle: { en: 'Which class is the student in?', ml: 'കുട്ടി ഏതു ക്ലാസിലാണ്?' }, clsFirst: { en: 'Choose the class', ml: 'ക്ലാസ് തിരഞ്ഞെടുക്കൂ' },
    go: { en: 'Let’s go', ml: 'തുടങ്ങാം' },
    next: { en: 'Next', ml: 'അടുത്തത്' }, dontKnow: { en: 'I don’t know', ml: 'അറിയില്ല' },
    listen: { en: 'Listen again', ml: 'വീണ്ടും കേൾക്കൂ' }, readQ: { en: 'Hear the question', ml: 'ചോദ്യം കേൾക്കൂ' },
    clear: { en: 'Clear', ml: 'മായ്ക്കൂ' }, pause: { en: 'Pause', ml: 'നിർത്തുക' },
    pauseTitle: { en: 'Take a little break?', ml: 'ചെറിയ ഇടവേള എടുക്കാം?' },
    pauseText: { en: 'Your answers are saved. You can continue later.', ml: 'ഉത്തരങ്ങൾ സേവ് ചെയ്തു. പിന്നീട് തുടരാം.' },
    keepGoing: { en: 'Keep going', ml: 'തുടരാം' }, stopNow: { en: 'Stop for now', ml: 'ഇപ്പോൾ നിർത്താം' },
    hello: { en: 'Hello', ml: 'ഹലോ' },
    aboutIntro: { en: 'Tell me about you.', ml: 'നിന്നെക്കുറിച്ച് പറയൂ.' },
    stopTitle: { en: 'Next', ml: 'അടുത്തത്' },
    stopText: { en: 'If you don’t know one, that is fine.', ml: 'അറിയില്ലെങ്കിലും കുഴപ്പമില്ല.' },
    niceWork: { en: 'Nice work!', ml: 'നന്നായി!' },
    ready: { en: 'I’m ready', ml: 'ഞാൻ റെഡി' }, aloudTitle: { en: 'Read aloud', ml: 'ഉറക്കെ വായിക്കൂ' },
    aloudText: { en: 'Teacher: let the child read. Tap every item the child could not read.', ml: 'ടീച്ചർ: കുട്ടി വായിക്കട്ടെ. വായിക്കാൻ കഴിയാത്തത് തൊടുക.' },
    aloudHow: { en: 'How did the child read?', ml: 'കുട്ടി എങ്ങനെ വായിച്ചു?' },
    aloudDone: { en: 'Reading done', ml: 'വായന കഴിഞ്ഞു' },
    flu: { smooth: { en: 'Smoothly', ml: 'ഒഴുക്കോടെ' }, slow: { en: 'Slowly', ml: 'പതുക്കെ' }, parts: { en: 'Letter by letter', ml: 'ഓരോ അക്ഷരമായി' }, cannot: { en: 'Could not read', ml: 'വായിക്കാനായില്ല' } },
    rows: { letters: { en: 'Letters', ml: 'അക്ഷരങ്ങൾ' }, words: { en: 'Words', ml: 'വാക്കുകൾ' }, story: { en: 'Sentences', ml: 'വാക്യങ്ങൾ' } },
    done: { en: 'You did it', ml: 'അടിപൊളി' },
    doneText: { en: 'This is how far you have come.', ml: 'നീ ഇവിടെ വരെ എത്തി.' },
    step: { en: 'Step', ml: 'ഘട്ടം' }, of5: { en: 'of 5', ml: '/ 5' },
    startStep: { en: 'At the start', ml: 'തുടക്കത്തിൽ' },
    parentHead: { en: 'For parents', ml: 'രക്ഷിതാക്കൾക്ക്' }, teacherHead: { en: 'For the teacher', ml: 'ടീച്ചർക്ക്' },
    home: { en: 'Home', ml: 'ഹോം' }, staff: { en: 'Staff', ml: 'സ്റ്റാഫ്' },
    share: { en: 'Share', ml: 'ഷെയർ' }, print: { en: 'Print or save PDF', ml: 'പ്രിന്റ് / PDF' }, another: { en: 'Check another student', ml: 'അടുത്ത കുട്ടി' }
  };
  LC.t = (k, lang) => { const v = typeof k === 'string' ? LC.ui[k] : k; return v ? (v[lang || LC.lang] || v.en) : ''; };
})();
