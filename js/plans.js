/* TEACHING PLANS
   plan[subject][step - 1] is what to teach a child whose NEXT step is that one.
   goal   what the child should be able to do     day    a 20-minute daily routine
   use    materials (your own level-test cards are named first)     check  how to know it is done
   home   one thing a parent can do, in English and Malayalam */
(function () {
  const LC = (window.LC = window.LC || {});
  LC.plan = {
    ml: [
      { goal: 'Name 20 common letters without stopping', day: ['5 min: say and trace 3 letters in sand or air', '10 min: letter hunt with cards; sort look-alikes such as ക and ത', '5 min: first-letter game with pictures'], use: 'Malayalam level card, boxes 1, 4, 7 and 8; letter cards; sand tray', check: 'Reads 10 mixed letters, 9 correct',
        home: ['Ask the child to find one letter in a newspaper heading every evening.', 'ദിവസവും വൈകുന്നേരം പത്രത്തിന്റെ തലക്കെട്ടിൽ ഒരു അക്ഷരം കണ്ടുപിടിക്കാൻ പറയൂ.'] },
      { goal: 'Read any letter with the signs ാ ി ീ ു ൂ െ േ ൊ ോ', day: ['5 min: one letter through all its signs, aloud', '10 min: short and long pairs, such as കുട and കൂട, with pictures', '5 min: write 5 pairs from dictation'], use: 'Malayalam level card, box 3 (ആ, ആന, ആനി); sign strips; picture pairs', check: 'Reads 10 letter and sign pairs, 9 correct',
        home: ['Say two words such as കുട and കൂട. Let the child point to the right picture or thing.', 'കുട, കൂട പോലെ രണ്ടു വാക്കുകൾ പറഞ്ഞ് ശരിയായത് കാണിക്കാൻ പറയൂ.'] },
      { goal: 'Read simple words and double letters at sight', day: ['5 min: flash 10 known words', '10 min: build 5 new words with syllable tiles, then read them', '5 min: ആമ and അമ്മ, single and double side by side'], use: 'Malayalam level card, boxes 2, 5 and 6; syllable tiles; picture cards', check: 'Reads 12 words in one minute',
        home: ['Stick five word labels on things at home, and read them together.', 'വീട്ടിലെ അഞ്ച് സാധനങ്ങളിൽ പേരെഴുതി ഒട്ടിക്കൂ. ഒരുമിച്ച് വായിക്കൂ.'] },
      { goal: 'Read a full sentence smoothly and say what it means', day: ['5 min: teacher reads, child repeats with a finger under each word', '10 min: word-card sentences: mix, rebuild, read', '5 min: ask who, what and where'], use: 'Sentences from “ആനയും ആനിയും”; word-card strips; action pictures', check: 'Reads 5 new sentences and answers 4 of 5 questions',
        home: ['Read one sentence in turns: you read one, then the child reads one.', 'ഒരു വാക്യം നിങ്ങൾ വായിക്കൂ, അടുത്തത് കുട്ടി വായിക്കട്ടെ.'] },
      { goal: 'Read a short story alone and explain why things happened', day: ['5 min: look at the picture and guess the story', '10 min: read alone, then retell in own words', '5 min: one “why” and one “what next” question'], use: '“ആനയും ആനിയും” card; short storybooks; class library', check: 'Reads a 60-word story and answers 4 of 5 questions, with one “why”',
        home: ['Ask the child to tell you today’s story before sleeping.', 'ഉറങ്ങുന്നതിനു മുമ്പ് ഇന്ന് വായിച്ച കഥ പറഞ്ഞുതരാൻ പറയൂ.'] }
    ],
    en: [
      { goal: 'Name all capital and small letters', day: ['5 min: alphabet song from different letters', '10 min: match capital and small letter cards; trace b and d separately', '5 min: letter bingo'], use: 'English level card, box 1; letter cards; sand tray', check: 'Names 20 mixed letters, 18 correct',
        home: ['Read shop boards and bus names together, one letter at a time.', 'കടയുടെ ബോർഡും ബസിന്റെ പേരും ഓരോ അക്ഷരമായി ഒരുമിച്ച് വായിക്കൂ.'] },
      { goal: 'Say the sound of every letter and hear the five short vowels', day: ['5 min: letter sounds with actions', '10 min: change one letter: pan, pen, pin, pun', '5 min: first and last sound game'], use: 'English level card, box 3 (Apple, Egg, Ink); picture cards; vowel cards', check: 'Reads 10 three-letter words, 8 correct',
        home: ['Play “I see something that starts with the sound b”.', '“b എന്ന ശബ്ദത്തിൽ തുടങ്ങുന്ന ഒന്ന് കാണുന്നു” എന്ന കളി കളിക്കൂ.'] },
      { goal: 'Read and spell 40 common words', day: ['5 min: flash 10 words', '10 min: build and read words with letter tiles', '5 min: write 5 words from dictation'], use: 'English level card, boxes 2 and 4 (Cat, Dog, Book, School); letter tiles', check: 'Reads 20 mixed words in one minute and spells 8 of 10',
        home: ['Pick three words a day. Read, cover, write and check.', 'ദിവസം മൂന്നു വാക്ക്: വായിക്കൂ, മറയ്ക്കൂ, എഴുതൂ, ഒത്തുനോക്കൂ.'] },
      { goal: 'Read and make simple sentences with am, is, are, go and goes', day: ['5 min: say 5 sentences about real people in class', '10 min: rebuild mixed word cards into sentences', '5 min: picture and one written sentence'], use: 'English level card, box 5; word-card strips; action pictures', check: 'Reads 5 new sentences and writes 3 correct ones',
        home: ['Ask the child to say one English sentence about the day.', 'ഇന്നത്തെ ദിവസത്തെക്കുറിച്ച് ഒരു ഇംഗ്ലീഷ് വാക്യം പറയാൻ പറയൂ.'] },
      { goal: 'Read a short passage alone and answer “why” questions', day: ['5 min: picture talk and 3 new words', '10 min: read alone, then retell in 3 sentences', '5 min: one fact question and one “why” question'], use: 'Graded readers; “This is a cat” story card, then longer stories', check: 'Reads 80 words and answers 4 of 5 questions',
        home: ['Let the child read a short story to you, even if you do not know English.', 'നിങ്ങൾക്ക് ഇംഗ്ലീഷ് അറിയില്ലെങ്കിലും കുട്ടി ഒരു ചെറിയ കഥ വായിച്ചു കേൾപ്പിക്കട്ടെ.'] }
    ],
    hi: [
      { goal: 'Name 20 common letters', day: ['5 min: say and trace 3 letters', '10 min: sort look-alikes: घ and ध, भ and म, ब and व', '5 min: first-letter game with pictures'], use: 'Hindi level card, box 1 (अ आ इ उ क); letter cards', check: 'Reads 10 mixed letters, 9 correct',
        home: ['Let the child show you three Hindi letters learnt today.', 'ഇന്ന് പഠിച്ച മൂന്ന് ഹിന്ദി അക്ഷരങ്ങൾ കാണിച്ചുതരാൻ പറയൂ.'] },
      { goal: 'Read any letter with the matras ा ि ी ु ू े ो', day: ['5 min: one letter through all its matras', '10 min: short and long pairs: कि and की, दिन and दीन', '5 min: write 5 pairs from dictation'], use: 'Hindi level card, box 3 (का कि की कु के); matra strips', check: 'Reads 10 letter and matra pairs, 9 correct',
        home: ['Say कि or की and let the child clap once for short, and stretch for long.', 'कि, की എന്ന് പറയൂ. ചെറുതിന് ഒന്ന് കൈയടിക്കട്ടെ, നീണ്ടതിന് കൈ നീട്ടട്ടെ.'] },
      { goal: 'Read 30 simple words', day: ['5 min: flash 10 words', '10 min: build words with tiles, match to pictures', '5 min: write 5 words from dictation'], use: 'Hindi level card, box 2 (जल फल घर वन कल); picture cards', check: 'Reads 12 words in one minute',
        home: ['Name five things at home in Hindi together.', 'വീട്ടിലെ അഞ്ച് സാധനങ്ങളുടെ ഹിന്ദി പേര് ഒരുമിച്ച് പറയൂ.'] },
      { goal: 'Read and make short sentences with है, हैं and हूँ', day: ['5 min: say 5 sentences: मैं… हूँ, वह… है, वे… हैं', '10 min: rebuild mixed word cards', '5 min: picture and one written sentence'], use: 'Hindi level card, box 4 (यह घर है। राम स्कूल जाता है।); word strips', check: 'Reads 5 new sentences and writes 3',
        home: ['Ask the child to say “यह … है” about things around.', 'ചുറ്റുമുള്ള സാധനങ്ങളെക്കുറിച്ച് “यह … है” എന്ന് പറയാൻ പറയൂ.'] },
      { goal: 'Read a short story and explain it', day: ['5 min: picture talk and 3 new words', '10 min: read alone, then retell in Malayalam or Hindi', '5 min: one क्या and one क्यों question'], use: 'Short Hindi story cards; class 5 and 6 readers', check: 'Reads a 50-word story and answers 4 of 5 questions',
        home: ['Watch a short Hindi cartoon and ask what happened.', 'ഒരു ചെറിയ ഹിന്ദി കാർട്ടൂൺ കണ്ട് എന്ത് സംഭവിച്ചു എന്ന് ചോദിക്കൂ.'] }
    ],
    ma: [
      { goal: 'Read, write and compare numbers to 100, and know tens and ones', day: ['5 min: count across tens on a number line', '10 min: make numbers with bundles of ten sticks', '5 min: which is bigger? card game'], use: 'Ice-cream sticks in tens; number line; number cards', check: 'Writes 10 dictated numbers, 9 correct',
        home: ['Let the child read prices and say which costs more.', 'സാധനങ്ങളുടെ വില വായിച്ച് ഏതിനാണ് കൂടുതൽ എന്ന് പറയാൻ പറയൂ.'] },
      { goal: 'Add 2-digit and 3-digit numbers with carrying', day: ['5 min: number facts to 20', '10 min: add with ten-bundles, then on paper', '5 min: guess the answer first, then check'], use: 'Maths level card, Addition (25 + 17, 48 + 26); ten-bundles; squared paper', check: '5 carrying sums, 4 correct',
        home: ['Add two prices together while shopping.', 'കടയിൽ പോകുമ്പോൾ രണ്ടു വിലകൾ കൂട്ടാൻ പറയൂ.'] },
      { goal: 'Subtract with borrowing, also from zero', day: ['5 min: take-away facts to 20', '10 min: open one ten-bundle, then subtract on paper', '5 min: check by adding back'], use: 'Maths level card, Subtraction (72 − 28, 90 − 35); ten-bundles; squared paper', check: '5 borrowing sums, 4 correct',
        home: ['Give ₹100 in play and ask how much change comes back.', '100 രൂപ കൊടുത്താൽ എത്ര ബാക്കി കിട്ടും എന്ന് കളിയായി ചോദിക്കൂ.'] },
      { goal: 'Know tables to 10 and multiply a 2-digit number', day: ['5 min: skip-count one table', '10 min: draw equal groups, then write the fact', '5 min: 10 quick facts in pairs'], use: 'Maths level card, Multiplication (6 × 4, 7 × 5, 9 × 3); dot arrays; table chart', check: '20 mixed facts in 2 minutes, 18 correct',
        home: ['Say one table together every night for a week.', 'ഒരാഴ്ച ഒരേ ഗുണനപ്പട്ടിക എല്ലാ രാത്രിയും ഒരുമിച്ച് ചൊല്ലൂ.'] },
      { goal: 'Solve one-step and two-step problems in words', day: ['5 min: tell a number story and draw it', '10 min: read, underline the question, choose the sum', '5 min: child makes a problem for a friend'], use: 'Shop play with price tags; problem cards; drawing book', check: '5 word problems, 4 correct with the right operation',
        home: ['Ask one real question a day: 4 people, 2 chapatis each, how many?', 'ദിവസവും ഒരു ചോദ്യം: 4 പേർക്ക് 2 ചപ്പാത്തി വീതം, ആകെ എത്ര?'] }
    ]
  };
  /* When all five steps are climbed */
  LC.planDone = {
    ml: 'Ready for class-level reading and writing. Give longer stories, a diary and short compositions.',
    en: 'Ready for class-level English. Work on longer passages, speaking and paragraph writing.',
    hi: 'Ready for class-level Hindi. Work on longer stories, conversation and letter writing.',
    ma: 'Ready for class-level maths. Move to fractions, decimals, measurement and longer problems.'
  };
  LC.homeDone = ['Keep a storybook within reach and let the child choose what to read.', 'ഒരു കഥാപുസ്തകം കൈയെത്തുന്നിടത്ത് വെക്കൂ. ഏത് വായിക്കണം എന്ന് കുട്ടി തീരുമാനിക്കട്ടെ.'];
})();
