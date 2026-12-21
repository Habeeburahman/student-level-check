/* QUESTION BANK
   Each subject climbs 5 steps. Each step has 4 slots. Each slot has 3 versions (A, B, C),
   so a child who takes the check again after the course sees different questions of the same difficulty.

   In every options list the FIRST option is the correct one (the screen shuffles them).
   The second value on a wrong option is the mistake it reveals; the report counts those.

   p    instruction (see strings.js)      say  text spoken aloud    text  text shown big
   img  picture shown                     o    options              pics  options are pictures
   build  tiles in the right order        order  words in the right order                         */
(function () {
  const LC = (window.LC = window.LC || {});

  /* ---------------------------------------------------------------- ENGLISH */
  const en = {
    steps: [
      { slots: [
        { skill: 'en.name', v: [
          { p: 'hearLetter', say: 'B', o: [['B'], ['D', 'sound'], ['P', 'sound'], ['V', 'sound']] },
          { p: 'hearLetter', say: 'M', o: [['M'], ['N', 'sound'], ['W', 'shape'], ['H']] },
          { p: 'hearLetter', say: 'G', o: [['G'], ['J', 'sound'], ['C', 'shape'], ['Q', 'shape']] } ] },
        { skill: 'en.case', v: [
          { p: 'smallLetter', text: 'R', o: [['r'], ['n', 'shape'], ['t'], ['v']] },
          { p: 'smallLetter', text: 'G', o: [['g'], ['q', 'mirror'], ['j'], ['y']] },
          { p: 'smallLetter', text: 'D', o: [['d'], ['b', 'mirror'], ['p', 'mirror'], ['a']] } ] },
        { skill: 'en.mirror', v: [
          { p: 'hearLetter', say: 'b', o: [['b'], ['d', 'mirror'], ['p', 'mirror'], ['q', 'mirror']] },
          { p: 'hearLetter', say: 'd', o: [['d'], ['b', 'mirror'], ['q', 'mirror'], ['p', 'mirror']] },
          { p: 'hearLetter', say: 'p', o: [['p'], ['q', 'mirror'], ['b', 'mirror'], ['d', 'mirror']] } ] },
        { skill: 'en.order', v: [
          { p: 'nextLetter', text: 'E  F  G  _', o: [['H'], ['I', 'order'], ['J', 'order'], ['D', 'order']] },
          { p: 'nextLetter', text: 'M  N  O  _', o: [['P'], ['Q', 'order'], ['L', 'order'], ['R', 'order']] },
          { p: 'nextLetter', text: 'R  S  T  _', o: [['U'], ['V', 'order'], ['W', 'order'], ['Q', 'order']] } ] }
      ] },
      { slots: [
        { skill: 'en.first', v: [
          { p: 'firstLetter', img: 'apple', say: 'apple', o: [['a'], ['e', 'vowel'], ['i', 'vowel'], ['o', 'vowel']] },
          { p: 'firstLetter', img: 'egg', say: 'egg', o: [['e'], ['a', 'vowel'], ['i', 'vowel'], ['o', 'vowel']] },
          { p: 'firstLetter', img: 'umbrella', say: 'umbrella', o: [['u'], ['a', 'vowel'], ['o', 'vowel'], ['m']] } ] },
        { skill: 'en.vowel', v: [
          { p: 'missingLetter', img: 'cat', say: 'cat', text: 'c _ t', o: [['a'], ['u', 'vowel'], ['o', 'vowel'], ['e', 'vowel']] },
          { p: 'missingLetter', img: 'pen', say: 'pen', text: 'p _ n', o: [['e'], ['a', 'vowel'], ['i', 'vowel'], ['u', 'vowel']] },
          { p: 'missingLetter', img: 'sun', say: 'sun', text: 's _ n', o: [['u'], ['a', 'vowel'], ['o', 'vowel'], ['i', 'vowel']] } ] },
        { skill: 'en.vowel', v: [
          { p: 'hearWord', say: 'pan', o: [['pan'], ['pen', 'vowel'], ['pin', 'vowel'], ['pun', 'vowel']] },
          { p: 'hearWord', say: 'cup', o: [['cup'], ['cap', 'vowel'], ['cop', 'vowel'], ['cub', 'ending']] },
          { p: 'hearWord', say: 'ship', o: [['ship'], ['shop', 'vowel'], ['sheep', 'vowel'], ['chip', 'sound']] } ] },
        { skill: 'en.rhyme', v: [
          { p: 'rhyme', say: 'cat', text: 'cat', o: [['hat'], ['cap', 'ending'], ['cut', 'ending'], ['dog']] },
          { p: 'rhyme', say: 'sun', text: 'sun', o: [['run'], ['sum', 'ending'], ['sit', 'ending'], ['bag']] },
          { p: 'rhyme', say: 'ball', text: 'ball', o: [['tall'], ['bell', 'vowel'], ['bat', 'ending'], ['bus', 'ending']] } ] }
      ] },
      { slots: [
        { skill: 'en.word', v: [
          { p: 'picWord', img: 'dog', o: [['dog'], ['dig', 'vowel'], ['god', 'mirror'], ['dot', 'guess']] },
          { p: 'picWord', img: 'sun', o: [['sun'], ['sum', 'guess'], ['run', 'sound'], ['sin', 'vowel']] },
          { p: 'picWord', img: 'fish', o: [['fish'], ['fist', 'guess'], ['dish', 'sound'], ['fresh', 'guess']] } ] },
        { skill: 'en.word', v: [
          { p: 'wordPic', text: 'book', pics: 1, o: [['book'], ['ball', 'guess'], ['boat', 'guess'], ['bus', 'guess']] },
          { p: 'wordPic', text: 'tree', pics: 1, o: [['tree'], ['sun'], ['fish'], ['chair']] },
          { p: 'wordPic', text: 'chair', pics: 1, o: [['chair'], ['cat', 'guess'], ['cow', 'guess'], ['school', 'guess']] } ] },
        { skill: 'en.longWord', v: [
          { p: 'hearWord', say: 'happy', o: [['happy'], ['hippo', 'guess'], ['hobby', 'guess'], ['heavy', 'guess']] },
          { p: 'hearWord', say: 'school', o: [['school'], ['stool', 'guess'], ['cool', 'ending'], ['skill', 'guess']] },
          { p: 'hearWord', say: 'water', o: [['water'], ['waiter', 'guess'], ['winter', 'guess'], ['later', 'sound']] } ] },
        { skill: 'en.spell', v: [
          { p: 'buildWord', img: 'fish', say: 'fish', build: ['f', 'i', 's', 'h'], extra: ['e', 't'], err: 'spell' },
          { p: 'buildWord', img: 'book', say: 'book', build: ['b', 'o', 'o', 'k'], extra: ['d', 'u'], err: 'spell' },
          { p: 'buildWord', img: 'tree', say: 'tree', build: ['t', 'r', 'e', 'e'], extra: ['a', 'i'], err: 'spell' } ] }
      ] },
      { slots: [
        { skill: 'en.sentence', v: [
          { p: 'picSentence', img: 's-mat', o: [['The cat is on the mat.'], ['The cat is under the mat.', 'smallWords'], ['The dog is on the mat.', 'skim'], ['The cat is in the box.', 'skim']] },
          { p: 'picSentence', img: 's-read', o: [['The girl is reading a book.'], ['The girl is eating an apple.', 'skim'], ['The boy is reading a book.', 'skim'], ['The girl is closing the door.', 'skim']] },
          { p: 'picSentence', img: 's-ball', o: [['The boy is kicking a ball.'], ['The boy is holding a ball.', 'skim'], ['The girl is kicking a ball.', 'skim'], ['The boy is buying a ball.', 'skim']] } ] },
        { skill: 'en.grammar', v: [
          { p: 'fillGap', text: 'She ____ to school every day.', o: [['goes'], ['go', 'grammar'], ['going', 'grammar'], ['gone', 'grammar']] },
          { p: 'fillGap', text: 'They ____ playing now.', o: [['are'], ['is', 'grammar'], ['am', 'grammar'], ['was', 'grammar']] },
          { p: 'fillGap', text: 'I ____ a student.', o: [['am'], ['is', 'grammar'], ['are', 'grammar'], ['be', 'grammar']] } ] },
        { skill: 'en.wordOrder', v: [
          { p: 'orderWords', order: ['The', 'cat', 'is', 'happy.'], err: 'order4' },
          { p: 'orderWords', order: ['I', 'go', 'to', 'school.'], err: 'order4' },
          { p: 'orderWords', order: ['This', 'is', 'my', 'book.'], err: 'order4' } ] },
        { skill: 'en.understand', v: [
          { p: 'readAnswer', text: 'Ravi has two pens and one book. He gives one pen to Meena.', q: 'How many pens does Ravi have now?', o: [['one'], ['two', 'skim'], ['three', 'skim'], ['none', 'skim']] },
          { p: 'readAnswer', text: 'The ball is under the chair. The cat is on the chair.', q: 'Where is the ball?', o: [['under the chair'], ['on the chair', 'smallWords'], ['in the bag', 'skim'], ['on the table', 'skim']] },
          { p: 'readAnswer', text: 'Anu was hungry, so she ate a mango.', q: 'Why did Anu eat a mango?', o: [['She was hungry.'], ['She was sleepy.', 'skim'], ['She was angry.', 'guess'], ['It was raining.', 'skim']] } ] }
      ] },
      { story: [
        { title: 'Kittu and the Rain', img: 's-mat',
          text: ['Meera has a small cat. His name is Kittu.', 'One evening it rained very hard. Kittu was outside. He came home wet and cold.', 'Meera dried him with a towel and gave him warm milk. Soon Kittu fell asleep on his pink mat.'],
          qs: [
            { skill: 'en.find', q: "What is the cat's name?", o: [['Kittu'], ['Meera', 'find'], ['Milky', 'find'], ['Rain', 'find']] },
            { skill: 'en.find', q: 'What did Meera give the cat?', o: [['warm milk'], ['a fish', 'find'], ['a ball', 'find'], ['cold water', 'find']] },
            { skill: 'en.why', q: 'Why was Kittu wet?', o: [['He was out in the rain.'], ['He fell in the river.', 'infer'], ['Meera gave him a bath.', 'infer'], ['He spilled his milk.', 'infer']] },
            { skill: 'en.why', q: 'How did Kittu feel at the end?', o: [['warm and safe'], ['angry', 'infer'], ['afraid', 'infer'], ['hungry', 'infer']] } ] },
        { title: 'The Mango Seed', img: 'tree',
          text: ['Appu ate a sweet mango. He put the seed in the soil behind his house.', 'Every day he gave it water. After two weeks, a small green plant came up.', 'Appu ran to call his grandmother. “One day it will give us shade and fruit,” she said.'],
          qs: [
            { skill: 'en.find', q: 'What did Appu put in the soil?', o: [['a mango seed'], ['a coin', 'find'], ['a flower', 'find'], ['a green plant', 'find']] },
            { skill: 'en.find', q: 'How often did he water it?', o: [['every day'], ['once a week', 'find'], ['two times', 'find'], ['never', 'find']] },
            { skill: 'en.why', q: 'Why did Appu run to his grandmother?', o: [['to show her the new plant'], ['to ask for a mango', 'infer'], ['because he was afraid', 'infer'], ['because it was raining', 'infer']] },
            { skill: 'en.why', q: 'What will the plant become?', o: [['a mango tree'], ['a coconut tree', 'infer'], ['a rose bush', 'infer'], ['a tall house', 'infer']] } ] },
        { title: 'The Paper Boat', img: 'boat',
          text: ['Sara and her brother Nabeel made a paper boat. They put it on the river.', 'The boat moved fast. Then it stopped near a stone. Nabeel wanted to jump in.', '“No, the water is deep,” said Sara. She used a long stick and pulled the boat back.'],
          qs: [
            { skill: 'en.find', q: 'What was the boat made of?', o: [['paper'], ['wood', 'find'], ['stone', 'find'], ['leaves', 'find']] },
            { skill: 'en.find', q: 'Where did the boat stop?', o: [['near a stone'], ['near a bridge', 'find'], ['under a tree', 'find'], ['at the school', 'find']] },
            { skill: 'en.why', q: 'Why did Sara say no?', o: [['The water was deep.'], ['The boat was broken.', 'infer'], ['It was very late.', 'infer'], ['She was angry.', 'infer']] },
            { skill: 'en.why', q: 'What kind of girl is Sara?', o: [['careful and clever'], ['lazy', 'infer'], ['rude', 'infer'], ['sleepy', 'infer']] } ] } ] }
    ],
    /* Read-aloud page for "teacher beside me": the same rows as the paper level test */
    aloud: { letters: ['A', 'B', 'C', 'D', 'E', 'b', 'd', 'g'], words: ['Cat', 'Dog', 'Pen', 'Top', 'Sun', 'Book', 'School', 'Happy'], story: ['This is a cat.', 'The cat is on the mat.', 'The cat is happy.'] }
  };

  /* -------------------------------------------------------------- MALAYALAM */
  const ml = {
    steps: [
      { slots: [
        { skill: 'ml.vowel', v: [
          { p: 'hearLetter', say: 'ആ', o: [['ആ'], ['എ', 'sound'], ['ഓ', 'sound'], ['ഇ', 'sound']] },
          { p: 'hearLetter', say: 'ഇ', o: [['ഇ'], ['ഉ', 'shape'], ['എ', 'sound'], ['അ', 'sound']] },
          { p: 'hearLetter', say: 'എ', o: [['എ'], ['ഒ', 'sound'], ['അ', 'sound'], ['ഇ', 'sound']] } ] },
        { skill: 'ml.cons', v: [
          { p: 'hearLetter', say: 'ക', o: [['ക'], ['ത', 'shape'], ['ച', 'sound'], ['ഗ', 'sound']] },
          { p: 'hearLetter', say: 'ത', o: [['ത'], ['ക', 'shape'], ['ന', 'shape'], ['ട', 'sound']] },
          { p: 'hearLetter', say: 'ച', o: [['ച'], ['പ', 'shape'], ['വ', 'shape'], ['ജ', 'sound']] } ] },
        { skill: 'ml.look', v: [
          { p: 'hearLetter', say: 'ബ', o: [['ബ'], ['ഖ', 'shape'], ['ദ', 'shape'], ['സ', 'shape']] },
          { p: 'hearLetter', say: 'ഫ', o: [['ഫ'], ['ഹ', 'shape'], ['ഘ', 'shape'], ['ദ', 'shape']] },
          { p: 'hearLetter', say: 'ഞ', o: [['ഞ'], ['ങ', 'shape'], ['ണ', 'shape'], ['ന', 'shape']] } ] },
        { skill: 'ml.first', v: [
          { p: 'firstLetter', img: 'elephant', say: 'ആന', o: [['ആ'], ['എ', 'sound'], ['ഒ', 'sound'], ['ഈ', 'sound']] },
          { p: 'firstLetter', img: 'tree', say: 'മരം', o: [['മ'], ['ന', 'sound'], ['വ', 'sound'], ['ര', 'sound']] },
          { p: 'firstLetter', img: 'cow', say: 'പശു', o: [['പ'], ['വ', 'shape'], ['ശ', 'sound'], ['ച', 'shape']] } ] }
      ] },
      { slots: [
        { skill: 'ml.sign', v: [
          { p: 'hearSound', say: 'മൂ', o: [['മൂ'], ['മു', 'length'], ['മീ', 'sign'], ['മോ', 'sign']] },
          { p: 'hearSound', say: 'പാ', o: [['പാ'], ['പ', 'length'], ['പീ', 'sign'], ['പൈ', 'sign']] },
          { p: 'hearSound', say: 'തോ', o: [['തോ'], ['തൊ', 'length'], ['താ', 'sign'], ['തേ', 'sign']] } ] },
        { skill: 'ml.length', v: [
          { p: 'hearWord', say: 'കുട', o: [['കുട'], ['കൂട', 'length'], ['കട', 'sign'], ['കൊട', 'sign']] },
          { p: 'hearWord', say: 'പാട്ട്', o: [['പാട്ട്'], ['പട്ട്', 'length'], ['പൂട്ട്', 'sign'], ['പൊട്ട്', 'sign']] },
          { p: 'hearWord', say: 'കോട്ട', o: [['കോട്ട'], ['കൊട്ട', 'length'], ['കാട്ട', 'sign'], ['കട്ട', 'sign']] } ] },
        { skill: 'ml.sign', v: [
          { p: 'missingPart', img: 'flower', say: 'പൂവ്', text: '__ വ്', o: [['പൂ'], ['പു', 'length'], ['പാ', 'sign'], ['പീ', 'sign']] },
          { p: 'missingPart', img: 'boat', say: 'തോണി', text: '__ ണി', o: [['തോ'], ['തൊ', 'length'], ['താ', 'sign'], ['തേ', 'sign']] },
          { p: 'missingPart', img: 'house', say: 'വീട്', text: '__ ട്', o: [['വീ'], ['വി', 'length'], ['വേ', 'sign'], ['വാ', 'sign']] } ] },
        { skill: 'ml.join', v: [
          { p: 'joinSign', text: 'ക + ◌ാ', o: [['കാ'], ['കി', 'sign'], ['കെ', 'sign'], ['കൗ', 'sign']] },
          { p: 'joinSign', text: 'മ + ◌ീ', o: [['മീ'], ['മി', 'length'], ['മേ', 'sign'], ['മു', 'sign']] },
          { p: 'joinSign', text: 'ത + ◌േ', o: [['തേ'], ['തെ', 'length'], ['തോ', 'sign'], ['തൈ', 'sign']] } ] }
      ] },
      { slots: [
        { skill: 'ml.word', v: [
          { p: 'picWord', img: 'boat', o: [['തോണി'], ['തേനി', 'sign'], ['തോട്', 'guess'], ['പാണി', 'guess']] },
          { p: 'picWord', img: 'plant', o: [['ചെടി'], ['ചെവി', 'guess'], ['കൊടി', 'guess'], ['ചാടി', 'sign']] },
          { p: 'picWord', img: 'flower', o: [['പൂവ്'], ['പാവ', 'sign'], ['പൂച്ച', 'guess'], ['പുക', 'guess']] } ] },
        { skill: 'ml.word', v: [
          { p: 'wordPic', text: 'പന്ത്', pics: 1, o: [['ball'], ['book', 'guess'], ['pen', 'guess'], ['boat']] },
          { p: 'wordPic', text: 'മരം', pics: 1, o: [['tree'], ['house'], ['fish', 'guess'], ['chair']] },
          { p: 'wordPic', text: 'കസേര', pics: 1, o: [['chair'], ['elephant'], ['umbrella', 'guess'], ['bus']] } ] },
        { skill: 'ml.double', v: [
          { p: 'hearWord', say: 'അമ്മ', o: [['അമ്മ'], ['ആമ', 'double'], ['അമ്മു', 'sign'], ['അമ്മി', 'sign']] },
          { p: 'hearWord', say: 'കൊക്ക്', o: [['കൊക്ക്'], ['കേക്ക്', 'sign'], ['കാക്ക', 'sign'], ['കൊട്ട', 'double']] },
          { p: 'hearWord', say: 'കടുക്', o: [['കടുക്'], ['കടവ്', 'guess'], ['കുടുക്ക്', 'double'], ['കടുപ്പം', 'guess']] } ] },
        { skill: 'ml.spell', v: [
          { p: 'buildWord', img: 'elephant', say: 'ആന', build: ['ആ', 'ന'], extra: ['അ', 'ണ'], err: 'spell' },
          { p: 'buildWord', img: 'boat', say: 'തോണി', build: ['തോ', 'ണി'], extra: ['തൊ', 'നി'], err: 'spell' },
          { p: 'buildWord', img: 'book', say: 'പുസ്തകം', build: ['പു', 'സ്ത', 'കം'], extra: ['പൂ', 'ത്ത'], err: 'spell' } ] }
      ] },
      { slots: [
        { skill: 'ml.sentence', v: [
          { p: 'picSentence', img: 's-read', o: [['കുട്ടി പുസ്തകം വായിക്കുന്നു.'], ['കുട്ടി പന്ത് കളിക്കുന്നു.', 'skim'], ['കുട്ടി പുസ്തകം വാങ്ങുന്നു.', 'skim'], ['കുട്ടി ഉറങ്ങുന്നു.', 'skim']] },
          { p: 'picSentence', img: 's-mat', o: [['പൂച്ച പായയിൽ ഉറങ്ങുന്നു.'], ['പൂച്ച പാൽ കുടിക്കുന്നു.', 'skim'], ['നായ പായയിൽ ഉറങ്ങുന്നു.', 'skim'], ['പൂച്ച മരത്തിൽ കയറുന്നു.', 'skim']] },
          { p: 'picSentence', img: 's-drink', o: [['കുട്ടി വെള്ളം കുടിക്കുന്നു.'], ['കുട്ടി ചോറ് കഴിക്കുന്നു.', 'skim'], ['കുട്ടി വെള്ളം കോരുന്നു.', 'skim'], ['കുട്ടി പാട്ട് പാടുന്നു.', 'skim']] } ] },
        { skill: 'ml.use', v: [
          { p: 'fillGap', text: 'ആന ഒരു വലിയ ____ ആണ്.', o: [['മൃഗം'], ['പക്ഷി', 'wordUse'], ['പൂവ്', 'wordUse'], ['മരം', 'wordUse']] },
          { p: 'fillGap', text: 'ഞാൻ എന്നും സ്കൂളിൽ ____.', o: [['പോകുന്നു'], ['കുടിക്കുന്നു', 'wordUse'], ['പറക്കുന്നു', 'wordUse'], ['ഉദിക്കുന്നു', 'wordUse']] },
          { p: 'fillGap', text: 'സൂര്യൻ കിഴക്ക് ____.', o: [['ഉദിക്കുന്നു'], ['കഴിക്കുന്നു', 'wordUse'], ['ഓടുന്നു', 'wordUse'], ['വായിക്കുന്നു', 'wordUse']] } ] },
        { skill: 'ml.wordOrder', v: [
          { p: 'orderWords', order: ['ആനി', 'ആനയ്ക്ക്', 'പൂവ്', 'കൊടുത്തു'], lastFixed: 1, err: 'order4' },
          { p: 'orderWords', order: ['ഇത്', 'എന്റെ', 'പുസ്തകം', 'ആണ്'], accept: ['എന്റെ പുസ്തകം ഇത് ആണ്'], err: 'order4' },
          { p: 'orderWords', order: ['ഞങ്ങൾ', 'പാർക്കിൽ', 'പന്ത്', 'കളിച്ചു'], lastFixed: 1, err: 'order4' } ] },
        { skill: 'ml.understand', v: [
          { p: 'readAnswer', text: 'രാമു കടയിൽ പോയി. അവൻ അരിയും പഴവും വാങ്ങി.', q: 'രാമു എവിടെ പോയി?', o: [['കടയിൽ'], ['സ്കൂളിൽ', 'skim'], ['വീട്ടിൽ', 'skim'], ['പാർക്കിൽ', 'skim']] },
          { p: 'readAnswer', text: 'മഴ പെയ്തു. മീര കുട എടുത്തു.', q: 'മീര എന്തിനാണ് കുട എടുത്തത്?', o: [['മഴ പെയ്തതുകൊണ്ട്'], ['വിശന്നതുകൊണ്ട്', 'skim'], ['ഉറക്കം വന്നതുകൊണ്ട്', 'skim'], ['കളിക്കാൻ വേണ്ടി', 'skim']] },
          { p: 'readAnswer', text: 'പന്ത് കസേരയുടെ അടിയിലാണ്. പൂച്ച കസേരയുടെ മുകളിലാണ്.', q: 'പന്ത് എവിടെയാണ്?', o: [['കസേരയുടെ അടിയിൽ'], ['കസേരയുടെ മുകളിൽ', 'skim'], ['പെട്ടിയിൽ', 'skim'], ['മരത്തിൽ', 'skim']] } ] }
      ] },
      { story: [
        { title: 'ആനയും ആനിയും', img: 'm-ele',
          text: ['ആനി ഒരു പെൺകുട്ടിയാണ്. ആന ഒരു വലിയ മൃഗമാണ്.', 'ആന ആനിയുടെ സുഹൃത്താണ്.', 'ആനി ആനയ്ക്ക് പൂവ് കൊടുത്തു. ആന സന്തോഷിച്ചു.'],
          qs: [
            { skill: 'ml.find', q: 'ആന ആരുടെ സുഹൃത്താണ്?', o: [['ആനിയുടെ'], ['അമ്മുവിന്റെ', 'find'], ['രാമുവിന്റെ', 'find'], ['മീരയുടെ', 'find']] },
            { skill: 'ml.find', q: 'ആനി ആനയ്ക്ക് എന്ത് കൊടുത്തു?', o: [['പൂവ്'], ['പഴം', 'find'], ['വെള്ളം', 'find'], ['പന്ത്', 'find']] },
            { skill: 'ml.why', q: 'പൂവ് കിട്ടിയപ്പോൾ ആനയ്ക്ക് എന്ത് തോന്നി?', o: [['സന്തോഷം'], ['സങ്കടം', 'infer'], ['ദേഷ്യം', 'infer'], ['പേടി', 'infer']] },
            { skill: 'ml.why', q: 'ഈ കഥ എന്തിനെക്കുറിച്ചാണ്?', o: [['സൗഹൃദം'], ['മഴ', 'infer'], ['യാത്ര', 'infer'], ['പഠനം', 'infer']] } ] },
        { title: 'അപ്പുവിന്റെ മാവ്', img: 'tree',
          text: ['അപ്പു ഒരു മാമ്പഴം കഴിച്ചു. അവൻ അതിന്റെ വിത്ത് മുറ്റത്ത് നട്ടു.', 'എല്ലാ ദിവസവും അവൻ വെള്ളം ഒഴിച്ചു. കുറച്ചു ദിവസം കഴിഞ്ഞപ്പോൾ ഒരു ചെറിയ തൈ മുളച്ചു.', 'അപ്പു സന്തോഷത്തോടെ മുത്തശ്ശിയെ വിളിച്ചു.'],
          qs: [
            { skill: 'ml.find', q: 'അപ്പു എന്താണ് നട്ടത്?', o: [['മാമ്പഴത്തിന്റെ വിത്ത്'], ['ഒരു പൂവ്', 'find'], ['ഒരു തേങ്ങ', 'find'], ['നെല്ല്', 'find']] },
            { skill: 'ml.find', q: 'അപ്പു വിത്ത് എവിടെ നട്ടു?', o: [['മുറ്റത്ത്'], ['സ്കൂളിൽ', 'find'], ['പുഴയിൽ', 'find'], ['പാടത്ത്', 'find']] },
            { skill: 'ml.why', q: 'തൈ മുളയ്ക്കാൻ അപ്പു എന്ത് ചെയ്തു?', o: [['എല്ലാ ദിവസവും വെള്ളം ഒഴിച്ചു'], ['പാട്ട് പാടി', 'infer'], ['വിത്ത് പുറത്തെടുത്തു', 'infer'], ['ഒന്നും ചെയ്തില്ല', 'infer']] },
            { skill: 'ml.why', q: 'ഈ തൈ വലുതായാൽ എന്താകും?', o: [['മാവ്'], ['തെങ്ങ്', 'infer'], ['വാഴ', 'infer'], ['പ്ലാവ്', 'infer']] } ] },
        { title: 'കടലാസ് തോണി', img: 'boat',
          text: ['സാറയും നബീലും ഒരു കടലാസ് തോണി ഉണ്ടാക്കി. അവർ അത് പുഴയിൽ ഇട്ടു.', 'തോണി ഒരു കല്ലിൽ തട്ടി നിന്നു. നബീൽ പുഴയിൽ ഇറങ്ങാൻ നോക്കി.', '“വേണ്ട, ആഴമുണ്ട്,” സാറ പറഞ്ഞു. അവൾ ഒരു നീണ്ട വടികൊണ്ട് തോണി അടുപ്പിച്ചു.'],
          qs: [
            { skill: 'ml.find', q: 'തോണി എന്തുകൊണ്ടാണ് ഉണ്ടാക്കിയത്?', o: [['കടലാസുകൊണ്ട്'], ['മരംകൊണ്ട്', 'find'], ['കല്ലുകൊണ്ട്', 'find'], ['ഇലകൊണ്ട്', 'find']] },
            { skill: 'ml.find', q: 'തോണി എവിടെ തട്ടി നിന്നു?', o: [['ഒരു കല്ലിൽ'], ['ഒരു മരത്തിൽ', 'find'], ['ഒരു പാലത്തിൽ', 'find'], ['ഒരു വീട്ടിൽ', 'find']] },
            { skill: 'ml.why', q: 'സാറ എന്തിനാണ് “വേണ്ട” എന്ന് പറഞ്ഞത്?', o: [['പുഴയ്ക്ക് ആഴമുള്ളതുകൊണ്ട്'], ['മഴ പെയ്തതുകൊണ്ട്', 'infer'], ['നേരം വൈകിയതുകൊണ്ട്', 'infer'], ['തോണി കീറിയതുകൊണ്ട്', 'infer']] },
            { skill: 'ml.why', q: 'സാറ എങ്ങനെയുള്ള കുട്ടിയാണ്?', o: [['ശ്രദ്ധയും ബുദ്ധിയും ഉള്ള കുട്ടി'], ['മടിയുള്ള കുട്ടി', 'infer'], ['ദേഷ്യക്കാരിയായ കുട്ടി', 'infer'], ['സങ്കടമുള്ള കുട്ടി', 'infer']] } ] } ] }
    ],
    aloud: { letters: ['അ', 'ആ', 'ക', 'ത', 'ച', 'ങ്ങ', 'ക്ഷ', 'ഞ', 'ബ', 'ഫ', 'ഡ'], words: ['അമ്മ', 'അമ്മു', 'ആന', 'ആനി', 'കടുക്', 'കൊക്ക്', 'കേക്ക്', 'തോണി', 'ചെടി'], story: ['ആനി ഒരു പെൺകുട്ടിയാണ്.', 'ആന ആനിയുടെ സുഹൃത്താണ്.', 'ആനി ആനയ്ക്ക് പൂവ് കൊടുത്തു.'] }
  };

  /* ------------------------------------------------------------------ HINDI */
  const hi = {
    steps: [
      { slots: [
        { skill: 'hi.vowel', v: [
          { p: 'hearLetter', say: 'आ', o: [['आ'], ['इ', 'sound'], ['उ', 'sound'], ['ओ', 'shape']] },
          { p: 'hearLetter', say: 'इ', o: [['इ'], ['ड', 'shape'], ['झ', 'shape'], ['उ', 'sound']] },
          { p: 'hearLetter', say: 'ए', o: [['ए'], ['प', 'shape'], ['आ', 'sound'], ['उ', 'sound']] } ] },
        { skill: 'hi.cons', v: [
          { p: 'hearLetter', say: 'क', o: [['क'], ['फ', 'shape'], ['ख', 'sound'], ['व', 'shape']] },
          { p: 'hearLetter', say: 'म', o: [['म'], ['भ', 'shape'], ['न', 'sound'], ['स', 'shape']] },
          { p: 'hearLetter', say: 'ल', o: [['ल'], ['त', 'shape'], ['न', 'sound'], ['र', 'sound']] } ] },
        { skill: 'hi.look', v: [
          { p: 'hearLetter', say: 'घ', o: [['घ'], ['ध', 'shape'], ['छ', 'shape'], ['ग', 'sound']] },
          { p: 'hearLetter', say: 'भ', o: [['भ'], ['म', 'shape'], ['झ', 'shape'], ['ब', 'sound']] },
          { p: 'hearLetter', say: 'ब', o: [['ब'], ['व', 'shape'], ['क', 'shape'], ['प', 'sound']] } ] },
        { skill: 'hi.first', v: [
          { p: 'firstLetter', img: 'house', say: 'घर', o: [['घ'], ['ध', 'shape'], ['ग', 'sound'], ['म', 'sound']] },
          { p: 'firstLetter', img: 'bus', say: 'बस', o: [['ब'], ['व', 'shape'], ['प', 'sound'], ['क', 'shape']] },
          { p: 'firstLetter', img: 'fish', say: 'मछली', o: [['म'], ['भ', 'shape'], ['न', 'sound'], ['स', 'shape']] } ] }
      ] },
      { slots: [
        { skill: 'hi.sign', v: [
          { p: 'hearSound', say: 'की', o: [['की'], ['कि', 'length'], ['के', 'sign'], ['को', 'sign']] },
          { p: 'hearSound', say: 'मू', o: [['मू'], ['मु', 'length'], ['मी', 'sign'], ['मे', 'sign']] },
          { p: 'hearSound', say: 'ते', o: [['ते'], ['ती', 'sign'], ['तो', 'sign'], ['ता', 'sign']] } ] },
        { skill: 'hi.length', v: [
          { p: 'hearWord', say: 'पिता', o: [['पिता'], ['पीता', 'length'], ['पता', 'sign'], ['पति', 'sign']] },
          { p: 'hearWord', say: 'दिन', o: [['दिन'], ['दीन', 'length'], ['दान', 'sign'], ['देन', 'sign']] },
          { p: 'hearWord', say: 'फूल', o: [['फूल'], ['फुल', 'length'], ['फल', 'sign'], ['फेल', 'sign']] } ] },
        { skill: 'hi.sign', v: [
          { p: 'missingPart', img: 'flower', say: 'फूल', text: '__ ल', o: [['फू'], ['फु', 'length'], ['फा', 'sign'], ['फी', 'sign']] },
          { p: 'missingPart', img: 'book', say: 'किताब', text: '__ ताब', o: [['कि'], ['की', 'length'], ['के', 'sign'], ['का', 'sign']] },
          { p: 'missingPart', img: 'elephant', say: 'हाथी', text: 'हा __', o: [['थी'], ['थि', 'length'], ['था', 'sign'], ['थे', 'sign']] } ] },
        { skill: 'hi.join', v: [
          { p: 'joinSign', text: 'क + ◌ा', o: [['का'], ['कि', 'sign'], ['के', 'sign'], ['कु', 'sign']] },
          { p: 'joinSign', text: 'न + ◌ी', o: [['नी'], ['नि', 'length'], ['ने', 'sign'], ['ना', 'sign']] },
          { p: 'joinSign', text: 'म + ◌े', o: [['मे'], ['मै', 'sign'], ['मो', 'sign'], ['मी', 'sign']] } ] }
      ] },
      { slots: [
        { skill: 'hi.word', v: [
          { p: 'picWord', img: 'house', o: [['घर'], ['घड़ी', 'guess'], ['धन', 'shape'], ['पर', 'shape']] },
          { p: 'picWord', img: 'mango', o: [['आम'], ['आग', 'guess'], ['काम', 'guess'], ['नाम', 'guess']] },
          { p: 'picWord', img: 'cow', o: [['गाय'], ['चाय', 'guess'], ['गाना', 'guess'], ['राय', 'guess']] } ] },
        { skill: 'hi.word', v: [
          { p: 'wordPic', text: 'नाव', pics: 1, o: [['boat'], ['fish'], ['house'], ['bus']] },
          { p: 'wordPic', text: 'पेड़', pics: 1, o: [['tree'], ['flower', 'guess'], ['chair'], ['cow']] },
          { p: 'wordPic', text: 'कुर्सी', pics: 1, o: [['chair'], ['dog', 'guess'], ['umbrella'], ['book', 'guess']] } ] },
        { skill: 'hi.hear', v: [
          { p: 'hearWord', say: 'जल', o: [['जल'], ['जाल', 'sign'], ['कल', 'sound'], ['चल', 'sound']] },
          { p: 'hearWord', say: 'वन', o: [['वन'], ['मन', 'sound'], ['धन', 'sound'], ['बैन', 'sign']] },
          { p: 'hearWord', say: 'बंदर', o: [['बंदर'], ['अंदर', 'sound'], ['बादल', 'guess'], ['सुंदर', 'guess']] } ] },
        { skill: 'hi.spell', v: [
          { p: 'buildWord', img: 'house', say: 'घर', build: ['घ', 'र'], extra: ['ध', 'ग'], err: 'spell' },
          { p: 'buildWord', img: 'boat', say: 'नाव', build: ['ना', 'व'], extra: ['न', 'ब'], err: 'spell' },
          { p: 'buildWord', img: 'book', say: 'किताब', build: ['कि', 'ता', 'ब'], extra: ['की', 'व'], err: 'spell' } ] }
      ] },
      { slots: [
        { skill: 'hi.sentence', v: [
          { p: 'picSentence', img: 's-read', o: [['लड़की किताब पढ़ रही है।'], ['लड़की खाना खा रही है।', 'skim'], ['लड़का किताब पढ़ रहा है।', 'skim'], ['लड़की सो रही है।', 'skim']] },
          { p: 'picSentence', img: 's-sleep', o: [['लड़का सो रहा है।'], ['लड़का खेल रहा है।', 'skim'], ['लड़की सो रही है।', 'skim'], ['लड़का रो रहा है।', 'skim']] },
          { p: 'picSentence', img: 's-drink', o: [['लड़की पानी पी रही है।'], ['लड़की गाना गा रही है।', 'skim'], ['लड़का पानी पी रहा है।', 'skim'], ['लड़की पानी ला रही है।', 'skim']] } ] },
        { skill: 'hi.grammar', v: [
          { p: 'fillGap', text: 'राम स्कूल ____ है।', o: [['जाता'], ['जाती', 'grammar'], ['जाते', 'grammar'], ['जाना', 'grammar']] },
          { p: 'fillGap', text: 'मैं पानी पीता ____।', o: [['हूँ'], ['है', 'grammar'], ['हैं', 'grammar'], ['हो', 'grammar']] },
          { p: 'fillGap', text: 'यह मेरा घर ____।', o: [['है'], ['हैं', 'grammar'], ['हूँ', 'grammar'], ['हो', 'grammar']] } ] },
        { skill: 'hi.wordOrder', v: [
          { p: 'orderWords', order: ['राम', 'स्कूल', 'जाता', 'है'], accept: ['स्कूल राम जाता है'], err: 'order4' },
          { p: 'orderWords', order: ['यह', 'मेरा', 'घर', 'है'], accept: ['यह घर मेरा है', 'मेरा घर यह है'], err: 'order4' },
          { p: 'orderWords', order: ['मुझे', 'आम', 'पसंद', 'है'], accept: ['आम मुझे पसंद है'], err: 'order4' } ] },
        { skill: 'hi.understand', v: [
          { p: 'readAnswer', text: 'सीता बाज़ार गई। वह फल लाई।', q: 'सीता क्या लाई?', o: [['फल'], ['फूल', 'sign'], ['दूध', 'skim'], ['किताब', 'skim']] },
          { p: 'readAnswer', text: 'बारिश हो रही है। राजू के पास छाता है।', q: 'राजू के पास क्या है?', o: [['छाता'], ['किताब', 'skim'], ['गेंद', 'skim'], ['बारिश', 'skim']] },
          { p: 'readAnswer', text: 'गेंद कुर्सी के नीचे है। बिल्ली कुर्सी के ऊपर है।', q: 'गेंद कहाँ है?', o: [['कुर्सी के नीचे'], ['कुर्सी के ऊपर', 'skim'], ['घर में', 'skim'], ['पेड़ पर', 'skim']] } ] }
      ] },
      { story: [
        { title: 'किट्टू और बारिश', img: 's-mat',
          text: ['मीरा के पास एक बिल्ली है। उसका नाम किट्टू है।', 'एक दिन बहुत बारिश हुई। किट्टू भीग गई।', 'मीरा ने उसे गरम दूध दिया। किट्टू खुश हो गई।'],
          qs: [
            { skill: 'hi.find', q: 'बिल्ली का नाम क्या है?', o: [['किट्टू'], ['मीरा', 'find'], ['राजू', 'find'], ['चिंटू', 'find']] },
            { skill: 'hi.find', q: 'मीरा ने किट्टू को क्या दिया?', o: [['गरम दूध'], ['मछली', 'find'], ['गेंद', 'find'], ['ठंडा पानी', 'find']] },
            { skill: 'hi.why', q: 'किट्टू क्यों भीग गई?', o: [['बारिश हुई'], ['वह नदी में गिरी', 'infer'], ['मीरा ने नहलाया', 'infer'], ['दूध गिर गया', 'infer']] },
            { skill: 'hi.why', q: 'अंत में किट्टू कैसी थी?', o: [['खुश'], ['दुखी', 'infer'], ['नाराज़', 'infer'], ['भूखी', 'infer']] } ] },
        { title: 'आम का पेड़', img: 'tree',
          text: ['राजू ने एक आम खाया। उसने गुठली ज़मीन में बो दी।', 'वह रोज़ पानी देता था। कुछ दिन बाद एक छोटा पौधा निकला।', 'राजू ने दादी को बुलाया। दादी बहुत खुश हुईं।'],
          qs: [
            { skill: 'hi.find', q: 'राजू ने क्या खाया?', o: [['आम'], ['केला', 'find'], ['सेब', 'find'], ['रोटी', 'find']] },
            { skill: 'hi.find', q: 'राजू ने किसे बुलाया?', o: [['दादी को'], ['माँ को', 'find'], ['दोस्त को', 'find'], ['भाई को', 'find']] },
            { skill: 'hi.why', q: 'पौधा निकलने के लिए राजू ने क्या किया?', o: [['रोज़ पानी दिया'], ['गाना गाया', 'infer'], ['गुठली फेंक दी', 'infer'], ['कुछ नहीं किया', 'infer']] },
            { skill: 'hi.why', q: 'पौधा बड़ा होकर क्या बनेगा?', o: [['आम का पेड़'], ['नारियल का पेड़', 'infer'], ['केले का पेड़', 'infer'], ['गुलाब', 'infer']] } ] },
        { title: 'काग़ज़ की नाव', img: 'boat',
          text: ['सारा और नबील ने काग़ज़ की नाव बनाई। उन्होंने नाव नदी में डाली।', 'नाव एक पत्थर के पास रुक गई। नबील पानी में जाने लगा।', 'सारा ने कहा, “रुको, पानी गहरा है।” फिर उसने लंबी लकड़ी से नाव खींच ली।'],
          qs: [
            { skill: 'hi.find', q: 'नाव किससे बनी थी?', o: [['काग़ज़ से'], ['लकड़ी से', 'find'], ['पत्थर से', 'find'], ['पत्ते से', 'find']] },
            { skill: 'hi.find', q: 'नाव कहाँ रुकी?', o: [['पत्थर के पास'], ['पुल के पास', 'find'], ['घर के पास', 'find'], ['पेड़ के पास', 'find']] },
            { skill: 'hi.why', q: 'सारा ने नबील को क्यों रोका?', o: [['पानी गहरा था'], ['बारिश हो रही थी', 'infer'], ['रात हो गई थी', 'infer'], ['नाव टूट गई थी', 'infer']] },
            { skill: 'hi.why', q: 'सारा कैसी लड़की है?', o: [['समझदार'], ['आलसी', 'infer'], ['डरपोक', 'infer'], ['गुस्सैल', 'infer']] } ] } ] }
    ],
    aloud: { letters: ['अ', 'आ', 'इ', 'उ', 'क', 'घ', 'भ', 'म'], words: ['जल', 'फल', 'घर', 'वन', 'कल', 'का', 'कि', 'की', 'कु', 'के'], story: ['यह घर है।', 'राम स्कूल जाता है।', 'सीता फल लाई।'] }
  };

  /* ------------------------------------------------------------------ MATHS
     Sums are made fresh each time inside fixed difficulty rules, and every likely wrong
     answer is worked out in advance so the report can name the mistake. */
  const R = (rnd, a, b) => a + Math.floor(rnd() * (b - a + 1));

  function addSum(rnd, kind) {
    let a, b;
    if (kind === 'plain') { do { a = R(rnd, 31, 65); b = R(rnd, 12, 34); } while ((a % 10) + (b % 10) > 9 || b % 10 === 0 || a % 10 === 0); }
    else if (kind === 'carry') { do { a = R(rnd, 24, 58); b = R(rnd, 16, 38); } while ((a % 10) + (b % 10) < 11 || a + b > 99); }
    else { do { a = R(rnd, 126, 468); b = R(rnd, 117, 389); } while ((a % 10) + (b % 10) < 11 || (Math.floor(a / 10) % 10) + (Math.floor(b / 10) % 10) < 9); }
    const ans = a + b, w = {};
    const put = (n, t) => { if (n !== ans && n >= 0 && !(n in w)) w[n] = t; };
    // add each column with no carrying
    const noCarry = String(a).split('').reverse().map((d, i) => (+d + (+String(b).split('').reverse()[i] || 0)) % 10).reverse().join('');
    put(+noCarry, 'noCarry'); put(ans - 10, 'noCarry'); put(ans - 100, 'noCarry'); put(ans - 110, 'noCarry');
    // write both digits of every column: 25 + 17 = 312
    put(+String(a).split('').map((d, i) => +d + +(String(b)[i] || 0)).join(''), 'writeBoth');
    put(a - b, 'wrongOp'); put(b - a, 'wrongOp');
    [1, -1, 2, -2].forEach(d => put(ans + d, 'slip')); put(ans + 10, 'slip');
    return { p: 'solve', text: a + ' + ' + b, ans, wrong: w };
  }

  function subSum(rnd, kind) {
    let a, b;
    if (kind === 'plain') { do { a = R(rnd, 55, 89); b = R(rnd, 21, 45); } while (a % 10 < b % 10 || b % 10 === 0 || Math.floor(a / 10) <= Math.floor(b / 10)); }
    else if (kind === 'borrow') { do { a = R(rnd, 52, 94); b = R(rnd, 17, 48); } while (a % 10 >= b % 10 || a % 10 === 0 || a - b < 12); }
    else if (kind === 'zero') { a = R(rnd, 6, 9) * 10; do { b = R(rnd, 23, 57); } while (b % 10 === 0 || b % 10 === 5 && rnd() > .3 || a - b < 11); }
    else { do { a = R(rnd, 302, 705); b = R(rnd, 118, 268); } while (a % 10 >= b % 10 || Math.floor(a / 10) % 10 > 2 || a - b < 110); }
    const ans = a - b, w = {};
    const put = (n, t) => { if (n !== ans && n >= 0 && !(n in w)) w[n] = t; };
    // always take the smaller digit from the bigger one: 72 - 28 = 56
    const sa = String(a), sb = String(b).padStart(sa.length, '0');
    put(+sa.split('').map((d, i) => Math.abs(d - sb[i])).join(''), 'flip');
    put(ans + 10, 'noReduce'); put(ans + 100, 'noReduce'); put(ans + 110, 'noReduce');
    put(a + b, 'wrongOp');
    [1, -1, 2, -2].forEach(d => put(ans + d, 'slip')); put(ans - 10, 'slip');
    return { p: 'solve', text: a + ' − ' + b, ans, wrong: w };
  }

  function mulSum(rnd, kind) {
    let a, b;
    if (kind === 'easy') { a = R(rnd, 3, 6); b = R(rnd, 2, 5); }
    else if (kind === 'mid') { a = R(rnd, 6, 9); b = R(rnd, 3, 5); }
    else if (kind === 'hard') { a = R(rnd, 6, 9); do { b = R(rnd, 6, 9); } while (a === b); }
    else { do { a = R(rnd, 13, 38); b = R(rnd, 3, 6); } while ((a % 10) * b < 10 || a % 10 === 0); }
    const ans = a * b, w = {};
    const put = (n, t) => { if (n !== ans && n >= 0 && !(n in w)) w[n] = t; };
    put(a + b, 'addNotMul');
    if (kind === 'long') {
      put(Math.floor(a / 10) * b * 10 + ((a % 10) * b) % 10, 'noCarry');
      put(+('' + Math.floor(a / 10) * b + (a % 10) * b), 'writeBoth');
    }
    put(a * (b + 1), 'tables'); put(a * (b - 1), 'tables'); put((a + 1) * b, 'tables'); put((a - 1) * b, 'tables');
    [1, -1, 2, -2, 10, -10].forEach(d => put(ans + d, 'tables'));
    return { p: 'solve', text: a + ' × ' + b, ans, wrong: w };
  }

  function divSum(rnd) {
    const b = R(rnd, 3, 6), q = R(rnd, 4, 9), a = b * q, w = {};
    const put = (n, t) => { if (n !== q && n >= 0 && !(n in w)) w[n] = t; };
    put(a - b, 'wrongOp'); put(a * b, 'wrongOp'); put(a + b, 'wrongOp');
    [1, -1, 2, -2].forEach(d => put(q + d, 'tables'));
    return { p: 'solve', text: a + ' ÷ ' + b, ans: q, wrong: w };
  }

  const ma = {
    steps: [
      { slots: [
        { skill: 'ma.hear', v: [
          { p: 'hearNumber', say: { en: 'thirty six', ml: 'മുപ്പത്തിയാറ്' }, ans: 36, wrong: { 63: 'reverse', 306: 'hundreds', 30: 'hundreds' } },
          { p: 'hearNumber', say: { en: 'forty seven', ml: 'നാല്പത്തിയേഴ്' }, ans: 47, wrong: { 74: 'reverse', 407: 'hundreds', 40: 'hundreds' } },
          { p: 'hearNumber', say: { en: 'fifty eight', ml: 'അമ്പത്തിയെട്ട്' }, ans: 58, wrong: { 85: 'reverse', 508: 'hundreds', 50: 'hundreds' } } ] },
        { skill: 'ma.place', v: [
          { p: 'placeValue', text: '[4]7', q: { en: 'In 47, what is the 4 worth?', ml: '47-ൽ 4-ന്റെ സ്ഥാനവില എത്ര?' }, o: [['40'], ['4', 'place'], ['7', 'place'], ['47', 'place']] },
          { p: 'placeValue', text: '[6]3', q: { en: 'In 63, what is the 6 worth?', ml: '63-ൽ 6-ന്റെ സ്ഥാനവില എത്ര?' }, o: [['60'], ['6', 'place'], ['3', 'place'], ['63', 'place']] },
          { p: 'placeValue', text: '[8]5', q: { en: 'In 85, what is the 8 worth?', ml: '85-ൽ 8-ന്റെ സ്ഥാനവില എത്ര?' }, o: [['80'], ['8', 'place'], ['5', 'place'], ['85', 'place']] } ] },
        { skill: 'ma.compare', v: [
          { p: 'biggest', o: [['91'], ['89', 'place'], ['19', 'reverse'], ['78', 'place']] },
          { p: 'biggest', o: [['302'], ['230', 'place'], ['203', 'place'], ['99', 'place']] },
          { p: 'biggest', o: [['510'], ['501', 'place'], ['150', 'place'], ['105', 'place']] } ] },
        { skill: 'ma.next', v: [
          { p: 'justAfter', text: '69', ans: 70, wrong: { 60: 'crossTen', 610: 'crossTen', 68: 'before', 79: 'crossTen', 80: 'crossTen' } },
          { p: 'justAfter', text: '99', ans: 100, wrong: { 98: 'before', 90: 'crossTen', 910: 'crossTen', 1000: 'crossTen' } },
          { p: 'justAfter', text: '109', ans: 110, wrong: { 108: 'before', 200: 'crossTen', 1010: 'crossTen', 120: 'crossTen' } } ] }
      ] },
      { slots: [
        { skill: 'ma.add', make: r => addSum(r, 'plain') },
        { skill: 'ma.addCarry', make: r => addSum(r, 'carry') },
        { skill: 'ma.addCarry', make: r => addSum(r, 'carry') },
        { skill: 'ma.add3', make: r => addSum(r, 'three') }
      ] },
      { slots: [
        { skill: 'ma.sub', make: r => subSum(r, 'plain') },
        { skill: 'ma.subBorrow', make: r => subSum(r, 'borrow') },
        { skill: 'ma.subBorrow', make: r => subSum(r, 'zero') },
        { skill: 'ma.sub3', make: r => subSum(r, 'three') }
      ] },
      { slots: [
        { skill: 'ma.tables', make: r => mulSum(r, 'easy') },
        { skill: 'ma.tables', make: r => mulSum(r, 'mid') },
        { skill: 'ma.hardTables', make: r => mulSum(r, 'hard') },
        { skill: 'ma.mul2', make: r => mulSum(r, 'long') }
      ] },
      { slots: [
        { skill: 'ma.div', make: r => divSum(r) },
        { skill: 'ma.story1', v: [
          { p: 'wordProblem', q: { en: 'Anu had 52 stamps. She gave 17 to a friend. How many stamps does she have now?', ml: 'അനുവിന്റെ കൈയിൽ 52 സ്റ്റാമ്പ് ഉണ്ടായിരുന്നു. 17 എണ്ണം കൂട്ടുകാരിക്ക് കൊടുത്തു. ഇനി എത്ര സ്റ്റാമ്പ് ബാക്കിയുണ്ട്?' }, img: null, ans: 35, wrong: { 69: 'wrongOp', 45: 'noReduce', 34: 'slip', 36: 'slip', 25: 'slip' } },
          { p: 'wordProblem', q: { en: '34 people were in a bus. 28 more people got in. How many people are in the bus now?', ml: 'ഒരു ബസിൽ 34 പേർ ഉണ്ടായിരുന്നു. 28 പേർ കൂടി കയറി. ഇപ്പോൾ ബസിൽ ആകെ എത്ര പേരുണ്ട്?' }, img: 'bus', ans: 62, wrong: { 6: 'wrongOp', 52: 'noCarry', 61: 'slip', 63: 'slip' } },
          { p: 'wordProblem', q: { en: 'A school had 80 chairs. 35 of them broke. How many good chairs are left?', ml: 'സ്കൂളിൽ 80 കസേര ഉണ്ടായിരുന്നു. അതിൽ 35 എണ്ണം പൊട്ടി. നല്ല കസേര ഇനി എത്രയുണ്ട്?' }, img: 'chair', ans: 45, wrong: { 115: 'wrongOp', 55: 'noReduce', 44: 'slip', 46: 'slip' } } ] },
        { skill: 'ma.storyGroups', v: [
          { p: 'wordProblem', q: { en: 'There are 6 boxes. Each box has 8 pens. How many pens are there in all?', ml: '6 പെട്ടികളുണ്ട്. ഓരോ പെട്ടിയിലും 8 പേന വീതം ഉണ്ട്. ആകെ എത്ര പേനയുണ്ട്?' }, img: 'pen', ans: 48, wrong: { 14: 'addNotMul', 2: 'wrongOp', 42: 'tables', 54: 'tables', 40: 'tables', 56: 'tables' } },
          { p: 'wordProblem', q: { en: '24 mangoes are shared equally among 4 children. How many mangoes does each child get?', ml: '24 മാമ്പഴം 4 കുട്ടികൾക്ക് തുല്യമായി വീതിച്ചു. ഓരോ കുട്ടിക്കും എത്ര മാമ്പഴം കിട്ടും?' }, img: 'mango', ans: 6, wrong: { 20: 'wrongOp', 28: 'wrongOp', 96: 'wrongOp', 5: 'tables', 7: 'tables', 8: 'tables' } },
          { p: 'wordProblem', q: { en: 'One boat can carry 7 people. How many people can 5 boats carry?', ml: 'ഒരു തോണിയിൽ 7 പേർക്ക് കയറാം. അങ്ങനെയുള്ള 5 തോണികളിൽ ആകെ എത്ര പേർക്ക് കയറാം?' }, img: 'boat', ans: 35, wrong: { 12: 'addNotMul', 2: 'wrongOp', 30: 'tables', 28: 'tables', 42: 'tables', 40: 'tables' } } ] },
        { skill: 'ma.story2', v: [
          { p: 'wordProblem', q: { en: 'One pen costs ₹12. You buy 3 pens and give ₹50. How much money do you get back?', ml: 'ഒരു പേനയ്ക്ക് 12 രൂപ. നീ 3 പേന വാങ്ങി 50 രൂപ കൊടുത്തു. എത്ര രൂപ തിരികെ കിട്ടും?' }, img: 'pen', ans: 14, wrong: { 36: 'oneStep', 38: 'oneStep', 24: 'noReduce', 65: 'wrongOp' } },
          { p: 'wordProblem', q: { en: 'One book costs ₹25. You buy 2 books and one pen for ₹10. How much do you pay?', ml: 'ഒരു പുസ്തകത്തിന് 25 രൂപ. നീ 2 പുസ്തകവും 10 രൂപയുടെ ഒരു പേനയും വാങ്ങി. ആകെ എത്ര രൂപ കൊടുക്കണം?' }, img: 'book', ans: 60, wrong: { 35: 'oneStep', 50: 'oneStep', 37: 'oneStep' } },
          { p: 'wordProblem', q: { en: 'Ravi had ₹100. He spent ₹45 on food and ₹20 on the bus. How much money is left?', ml: 'രവിയുടെ കൈയിൽ 100 രൂപ ഉണ്ടായിരുന്നു. ഭക്ഷണത്തിന് 45 രൂപയും ബസിന് 20 രൂപയും ചെലവായി. ഇനി എത്ര രൂപ ബാക്കിയുണ്ട്?' }, img: 'bus', ans: 35, wrong: { 55: 'oneStep', 80: 'oneStep', 65: 'oneStep', 165: 'wrongOp', 45: 'noReduce' } } ] }
      ] }
    ]
  };

  /* --------------------------------------------------------------- THINKING
     Eight short puzzles, two for each skill. No reading needed. Shape codes: shape letter + colour
     c circle, s square, t triangle, d diamond; r red, b blue, y yellow, g green */
  const th = {
    steps: [ { slots: [
      { skill: 'th.pattern', v: [
        { p: 'pattern', shapes: ['cr', 'cb', 'cr', 'cb', 'cr', '?'], shapeOpts: 1, o: [['cb'], ['cr'], ['sb'], ['cy']] },
        { p: 'pattern', shapes: ['tg', 'sy', 'tg', 'sy', 'tg', '?'], shapeOpts: 1, o: [['sy'], ['tg'], ['sg'], ['ty']] },
        { p: 'pattern', shapes: ['dy', 'cb', 'dy', 'cb', 'dy', '?'], shapeOpts: 1, o: [['cb'], ['dy'], ['db'], ['cy']] } ] },
      { skill: 'th.odd', v: [
        { p: 'oddOne', pics: 1, o: [['bus'], ['dog'], ['cat'], ['cow']] },
        { p: 'oddOne', pics: 1, o: [['chair'], ['apple'], ['mango'], ['banana']] },
        { p: 'oddOne', pics: 1, o: [['pen'], ['cat'], ['dog'], ['fish']] } ] },
      { skill: 'th.memory', v: [
        { p: 'memory', memory: ['apple', 'bus', 'cat'], extra: ['sun', 'pen', 'fish'] },
        { p: 'memory', memory: ['ball', 'tree', 'cow'], extra: ['egg', 'house', 'dog'] },
        { p: 'memory', memory: ['pen', 'mango', 'boat'], extra: ['chair', 'flower', 'book'] } ] },
      { skill: 'th.focus', v: [
        { p: 'tapFlowers', find: 'flower', among: ['apple', 'ball'], n: 5, of: 16 },
        { p: 'tapFish', find: 'fish', among: ['umbrella', 'water'], n: 5, of: 16 },
        { p: 'tapMango', find: 'mango', among: ['banana', 'sun'], n: 5, of: 16 } ] },
      { skill: 'th.pattern', v: [
        { p: 'patternNum', text: '3, 6, 9, 12, ?', o: [['15'], ['13'], ['14'], ['18']] },
        { p: 'patternNum', text: '5, 10, 15, 20, ?', o: [['25'], ['21'], ['30'], ['24']] },
        { p: 'patternNum', text: '20, 18, 16, 14, ?', o: [['12'], ['13'], ['10'], ['16']] } ] },
      { skill: 'th.odd', v: [
        { p: 'oddOne', pics: 1, o: [['egret'], ['dog'], ['cow'], ['elephant']] },
        { p: 'oddOne', pics: 1, o: [['egg'], ['tree'], ['flower'], ['plant']] },
        { p: 'oddOne', pics: 1, o: [['sun'], ['pen'], ['book'], ['school']] } ] },
      { skill: 'th.memory', v: [
        { p: 'memory', memory: ['umbrella', 'dog', 'egg', 'book'], extra: ['water', 'chair'] },
        { p: 'memory', memory: ['fish', 'sun', 'pen', 'house'], extra: ['plant', 'ball'] },
        { p: 'memory', memory: ['cow', 'flower', 'bus', 'apple'], extra: ['mango', 'tree'] } ] },
      { skill: 'th.focus', v: [
        { p: 'tapRedTri', findShape: 'tr', amongShapes: ['sr', 'tb', 'cr'], n: 6, of: 20 },
        { p: 'tapBlueCircle', findShape: 'cb', amongShapes: ['sb', 'cr', 'tb'], n: 6, of: 20 },
        { p: 'tapYellowSquare', findShape: 'sy', amongShapes: ['dy', 'sg', 'cy'], n: 6, of: 20 } ] }
    ] } ]
  };

  LC.bank = { ml, en, hi, ma, th };
  LC.rng = seed => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
})();
