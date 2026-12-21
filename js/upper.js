/* HIGHER STEPS 6, 7 AND 8, for older classes
   Steps 1 to 5 (in bank.js) cover reading and number basics. These three steps carry the climb up to class 10:
     step 6  grammar and word knowledge  (maths: fractions and decimals)
     step 7  a longer passage with "why" questions  (maths: percent, ratio, area, negative numbers)
     step 8  idioms, voice, reported speech, correct usage  (maths: equations, powers, interest, geometry)
   Same rules as bank.js: the FIRST option is the right one, the second value names the mistake.
   A child only reaches these steps by passing the ones below, or by starting near them (see engine.js startStep). */
(function () {
  const LC = (window.LC = window.LC || {}), B = LC.bank;
  const R = (rnd, a, b) => a + Math.floor(rnd() * (b - a + 1));

  /* ---------------------------------------------------------------- ENGLISH */
  B.en.steps.push(
    { slots: [
      { skill: 'en.tense', v: [
        { p: 'fillGap', text: 'Yesterday we ____ a film at school.', o: [['watched'], ['watch', 'tense'], ['watching', 'tense'], ['watches', 'tense']] },
        { p: 'fillGap', text: 'Last year Ravi ____ to Delhi.', o: [['went'], ['go', 'tense'], ['goes', 'tense'], ['gone', 'tense']] },
        { p: 'fillGap', text: 'Look! The baby ____.', o: [['is sleeping'], ['sleeps', 'tense'], ['slept', 'tense'], ['sleep', 'tense']] } ] },
      { skill: 'en.vocab', v: [
        { p: 'sameMeaning', text: 'begin', o: [['start'], ['finish', 'vocab'], ['follow', 'vocab'], ['break', 'vocab']] },
        { p: 'sameMeaning', text: 'quickly', o: [['fast'], ['slowly', 'vocab'], ['loudly', 'vocab'], ['softly', 'vocab']] },
        { p: 'sameMeaning', text: 'tiny', o: [['very small'], ['very big', 'vocab'], ['very old', 'vocab'], ['very soft', 'vocab']] } ] },
      { skill: 'en.opposite', v: [
        { p: 'opposite', text: 'brave', o: [['cowardly'], ['strong', 'vocab'], ['clever', 'vocab'], ['bold', 'vocab']] },
        { p: 'opposite', text: 'expand', o: [['shrink'], ['grow', 'vocab'], ['open', 'vocab'], ['spread', 'vocab']] },
        { p: 'opposite', text: 'polite', o: [['rude'], ['kind', 'vocab'], ['gentle', 'vocab'], ['quiet', 'vocab']] } ] },
      { skill: 'en.prep', v: [
        { p: 'fillGap', text: 'She is very good ____ drawing.', o: [['at'], ['in', 'prep'], ['on', 'prep'], ['for', 'prep']] },
        { p: 'fillGap', text: 'He has lived here ____ 2015.', o: [['since'], ['for', 'prep'], ['at', 'prep'], ['on', 'prep']] },
        { p: 'fillGap', text: 'The cat jumped ____ the wall.', o: [['over'], ['of', 'prep'], ['at', 'prep'], ['since', 'prep']] } ] }
    ] },
    { story: [
      { title: 'The Library on a Bicycle', img: 'st-library',
        text: ['Divya is fourteen. Every Sunday she ties a box of old books to her bicycle and rides to the fishing village near her house.',
          'The village has no library, and many children there had never owned a storybook. At first only two children came. They were shy and stood far away.',
          'Divya did not give up. She read a funny story aloud, under the coconut trees. The next Sunday, twelve children were waiting for her, eager to choose a book.',
          'Now the older children help the younger ones to read. “The books are not mine any more,” Divya says. “They belong to the whole village.”'],
        qs: [
          { skill: 'en.find', q: 'How often does Divya visit the village?', o: [['every Sunday'], ['every day', 'find'], ['once a month', 'find'], ['only once', 'find']] },
          { skill: 'en.why', q: 'Why did more children come the next Sunday?', o: [['They enjoyed the story she read aloud.'], ['Divya gave them money.', 'infer'], ['Their school was closed.', 'infer'], ['It was raining.', 'infer']] },
          { skill: 'en.vocab', q: 'In the story, “eager” means:', o: [['wanting something very much'], ['tired and sleepy', 'vocab'], ['angry and upset', 'vocab'], ['shy and afraid', 'vocab']] },
          { skill: 'en.main', q: 'What is the main idea of the story?', o: [['One person can bring reading to a whole village.'], ['Bicycles are good for health.', 'mainIdea'], ['Fishing villages have coconut trees.', 'mainIdea'], ['Children should not read on Sundays.', 'mainIdea']] } ] },
      { title: 'The Rain Gauge', img: 'st-science',
        text: ['For the school science fair, Arjun wanted to know how much rain fell on his street. He cut a plastic bottle, marked a scale on it and kept it on the terrace.',
          'Every morning at seven he wrote the reading in a notebook. In one week of June it collected 180 millimetres of rain, but in the next week only 40.',
          'His friends laughed at the “broken bottle”. But Arjun drew a neat graph, and showed that the street flooded only in weeks with more than 100 millimetres.',
          'The judges gave him the first prize. The ward member asked for his notebook, because the drains on the street were going to be cleaned before the next monsoon.'],
        qs: [
          { skill: 'en.find', q: 'How much rain fell in the second week?', o: [['40 millimetres'], ['180 millimetres', 'find'], ['100 millimetres', 'find'], ['7 millimetres', 'find']] },
          { skill: 'en.why', q: 'Why did the ward member want the notebook?', o: [['It could help plan when to clean the drains.'], ['He wanted to win a prize.', 'infer'], ['He liked Arjun’s graph colours.', 'infer'], ['He wanted to buy the bottle.', 'infer']] },
          { skill: 'en.why', q: 'How did Arjun’s friends feel about the bottle at first?', o: [['They thought it was silly.'], ['They were afraid of it.', 'infer'], ['They wanted one too.', 'infer'], ['They were proud of it.', 'infer']] },
          { skill: 'en.main', q: 'What is the lesson of this story?', o: [['Careful records can solve real problems.'], ['Plastic bottles are useful.', 'mainIdea'], ['Rain is bad for streets.', 'mainIdea'], ['Friends always laugh.', 'mainIdea']] } ] },
      { title: 'Saving the Backwater', img: 'st-lake',
        text: ['The backwater behind Fathima’s school was once so clean that people could see small fish near the shore. Slowly, plastic covers and bottles began to float everywhere.',
          'The nature club decided to act. Every Saturday the members collected plastic from the bank, and sorted it so that some could be recycled.',
          'They also painted signs and spoke to the shopkeepers nearby. Two shops started giving cloth bags instead of plastic covers.',
          'After six months the fish came back near the shore. “We did not clean the water,” Fathima said. “We only stopped people from making it dirty.”'],
        qs: [
          { skill: 'en.find', q: 'What did two shops start giving?', o: [['cloth bags'], ['plastic covers', 'find'], ['paper boats', 'find'], ['free fish', 'find']] },
          { skill: 'en.why', q: 'Why did the club speak to the shopkeepers?', o: [['To reduce plastic at its source.'], ['To buy snacks for the club.', 'infer'], ['To sell the plastic they collected.', 'infer'], ['To ask for prize money.', 'infer']] },
          { skill: 'en.why', q: 'What does Fathima mean in the last line?', o: [['Stopping pollution matters more than cleaning up.'], ['The club did no work at all.', 'infer'], ['The water became dirty again.', 'infer'], ['Only shopkeepers cleaned the water.', 'infer']] },
          { skill: 'en.main', q: 'What would be the best title for this story?', o: [['Small Steps, Clean Water'], ['Fish for Sale', 'mainIdea'], ['A Day at the Shop', 'mainIdea'], ['How to Paint a Sign', 'mainIdea']] } ] }
    ] },
    { slots: [
      { skill: 'en.voice', v: [
        { p: 'sameSentence', text: 'The cat chased the mouse.', o: [['The mouse was chased by the cat.'], ['The cat was chased by the mouse.', 'voice'], ['The mouse chased the cat.', 'voice'], ['The mouse is chasing the cat.', 'voice']] },
        { p: 'sameSentence', text: 'Meena wrote a letter.', o: [['A letter was written by Meena.'], ['A letter is written by Meena.', 'tense'], ['Meena was written by a letter.', 'voice'], ['A letter wrote Meena.', 'voice']] },
        { p: 'sameSentence', text: 'They are building a bridge.', o: [['A bridge is being built by them.'], ['A bridge was built by them.', 'tense'], ['They are built by a bridge.', 'voice'], ['A bridge built them.', 'voice']] } ] },
      { skill: 'en.reported', v: [
        { p: 'sameSentence', text: 'Ravi said, “I am tired.”', o: [['Ravi said that he was tired.'], ['Ravi said that I am tired.', 'reported'], ['Ravi told that he was tired.', 'reported'], ['Ravi said that he will be tired.', 'reported']] },
        { p: 'sameSentence', text: 'Anu said, “I will come tomorrow.”', o: [['Anu said that she would come the next day.'], ['Anu said that I will come tomorrow.', 'reported'], ['Anu said that she will came tomorrow.', 'grammar'], ['Anu said that she comes yesterday.', 'reported']] },
        { p: 'sameSentence', text: 'The teacher said, “Open your books.”', o: [['The teacher told us to open our books.'], ['The teacher said us to open your books.', 'reported'], ['The teacher told that open your books.', 'reported'], ['The teacher asked opening our books.', 'reported']] } ] },
      { skill: 'en.idiom', v: [
        { p: 'meaningOf', text: 'It is raining cats and dogs.', o: [['It is raining very heavily.'], ['Cats and dogs are falling from the sky.', 'figurative'], ['Animals are playing in the rain.', 'figurative'], ['The rain has stopped.', 'vocab']] },
        { p: 'meaningOf', text: 'Anu told a joke to break the ice.', o: [['to help people feel relaxed'], ['to break something frozen', 'figurative'], ['to make people angry', 'vocab'], ['to end the party', 'vocab']] },
        { p: 'meaningOf', text: 'The exam was a piece of cake.', o: [['It was very easy.'], ['It was very sweet.', 'figurative'], ['It was very short.', 'vocab'], ['It was very hard.', 'vocab']] } ] },
      { skill: 'en.correct', v: [
        { p: 'correctSentence', o: [['Each of the students has a book.'], ['Each of the students have a book.', 'agreement'], ['Each of the student has a book.', 'agreement'], ['Each of the students having a book.', 'grammar']] },
        { p: 'correctSentence', o: [['She has been living here since 2010.'], ['She is living here since 2010.', 'tense'], ['She has been living here for 2010.', 'prep'], ['She have been living here since 2010.', 'agreement']] },
        { p: 'correctSentence', o: [['He did not go to school yesterday.'], ['He did not went to school yesterday.', 'tense'], ['He not went to school yesterday.', 'grammar'], ['He does not went to school yesterday.', 'tense']] } ] }
    ] }
  );

  /* -------------------------------------------------------------- MALAYALAM */
  B.ml.steps.push(
    { slots: [
      { skill: 'ml.opposite', v: [
        { p: 'opposite', text: 'ഉയരം', o: [['താഴ്ച'], ['വലുപ്പം', 'vocab'], ['നീളം', 'vocab'], ['ഭാരം', 'vocab']] },
        { p: 'opposite', text: 'സത്യം', o: [['അസത്യം'], ['ധർമ്മം', 'vocab'], ['ശരി', 'vocab'], ['നീതി', 'vocab']] },
        { p: 'opposite', text: 'ആരംഭം', o: [['അവസാനം'], ['തുടക്കം', 'vocab'], ['നടുവ്', 'vocab'], ['വഴി', 'vocab']] } ] },
      { skill: 'ml.synonym', v: [
        { p: 'sameMeaning', text: 'സൂര്യൻ', o: [['ആദിത്യൻ'], ['ചന്ദ്രൻ', 'vocab'], ['ആകാശം', 'vocab'], ['നക്ഷത്രം', 'vocab']] },
        { p: 'sameMeaning', text: 'വെള്ളം', o: [['ജലം'], ['അഗ്നി', 'vocab'], ['വായു', 'vocab'], ['ഭൂമി', 'vocab']] },
        { p: 'sameMeaning', text: 'മരം', o: [['വൃക്ഷം'], ['ഇല', 'vocab'], ['പൂവ്', 'vocab'], ['വേര്', 'vocab']] } ] },
      { skill: 'ml.spellRight', v: [
        { p: 'rightSpelling', o: [['വിദ്യാർത്ഥി'], ['വിധ്യാർത്ഥി', 'spellRule'], ['വിദ്യാർതി', 'spellRule'], ['വിദ്യർത്ഥി', 'spellRule']] },
        { p: 'rightSpelling', o: [['പരീക്ഷ'], ['പരിക്ഷ', 'length'], ['പരീഷ', 'spellRule'], ['പരീക്ക', 'spellRule']] },
        { p: 'rightSpelling', o: [['ആശുപത്രി'], ['ആശുപത്ത്രി', 'spellRule'], ['ആസുപത്രി', 'spellRule'], ['അശുപത്രി', 'length']] } ] },
      { skill: 'ml.form', v: [
        { p: 'plural', text: 'കുട്ടി', o: [['കുട്ടികൾ'], ['കുട്ടിയെ', 'wordForm'], ['കുട്ടിക്ക്', 'wordForm'], ['കുട്ടിയുടെ', 'wordForm']] },
        { p: 'plural', text: 'മരം', o: [['മരങ്ങൾ'], ['മരത്തിൽ', 'wordForm'], ['മരത്തെ', 'wordForm'], ['മരത്തിന്റെ', 'wordForm']] },
        { p: 'plural', text: 'പുസ്തകം', o: [['പുസ്തകങ്ങൾ'], ['പുസ്തകത്തിൽ', 'wordForm'], ['പുസ്തകത്തിന്', 'wordForm'], ['പുസ്തകമേ', 'wordForm']] } ] }
    ] },
    { story: [
      { title: 'സൈക്കിളിലെ വായനശാല', img: 'st-library',
        text: ['ദിവ്യയ്ക്ക് പതിനാല് വയസ്സാണ്. എല്ലാ ഞായറാഴ്ചയും അവൾ പഴയ പുസ്തകങ്ങൾ നിറച്ച ഒരു പെട്ടി സൈക്കിളിൽ കെട്ടി അടുത്തുള്ള കടപ്പുറത്തെ ഗ്രാമത്തിലേക്ക് പോകും.',
          'ആ ഗ്രാമത്തിൽ വായനശാലയില്ല. അവിടെയുള്ള പല കുട്ടികളും ഒരു കഥാപുസ്തകം പോലും സ്വന്തമായി കണ്ടിട്ടില്ല. ആദ്യം രണ്ടു കുട്ടികൾ മാത്രമേ വന്നുള്ളൂ. അവർ നാണിച്ച് ദൂരെ മാറിനിന്നു.',
          'ദിവ്യ പിന്മാറിയില്ല. തെങ്ങിൻചുവട്ടിലിരുന്ന് അവൾ ഒരു രസകരമായ കഥ ഉറക്കെ വായിച്ചു. അടുത്ത ഞായറാഴ്ച പന്ത്രണ്ട് കുട്ടികൾ പുസ്തകം എടുക്കാൻ ആകാംക്ഷയോടെ കാത്തുനിന്നു.',
          'ഇപ്പോൾ മുതിർന്ന കുട്ടികൾ ചെറിയവരെ വായിക്കാൻ സഹായിക്കുന്നു. “ഈ പുസ്തകങ്ങൾ ഇനി എന്റേതല്ല, ഗ്രാമത്തിന്റേതാണ്,” ദിവ്യ പറയുന്നു.'],
        qs: [
          { skill: 'ml.find', q: 'ദിവ്യ എപ്പോഴാണ് ഗ്രാമത്തിൽ പോകുന്നത്?', o: [['എല്ലാ ഞായറാഴ്ചയും'], ['എല്ലാ ദിവസവും', 'find'], ['മാസത്തിൽ ഒരിക്കൽ', 'find'], ['ഒരിക്കൽ മാത്രം', 'find']] },
          { skill: 'ml.why', q: 'അടുത്ത ആഴ്ച കൂടുതൽ കുട്ടികൾ വന്നത് എന്തുകൊണ്ട്?', o: [['ദിവ്യ വായിച്ച കഥ അവർക്ക് ഇഷ്ടപ്പെട്ടു'], ['ദിവ്യ അവർക്ക് പണം കൊടുത്തു', 'infer'], ['സ്കൂൾ അവധിയായിരുന്നു', 'infer'], ['മഴ പെയ്തു', 'infer']] },
          { skill: 'ml.vocab', q: '“ആകാംക്ഷ” എന്ന വാക്കിന്റെ അർത്ഥം:', o: [['അറിയാനും കിട്ടാനുമുള്ള തിടുക്കം'], ['ഉറക്കം', 'vocab'], ['ദേഷ്യം', 'vocab'], ['പേടി', 'vocab']] },
          { skill: 'ml.main', q: 'ഈ കഥയുടെ പ്രധാന ആശയം എന്ത്?', o: [['ഒരാൾ വിചാരിച്ചാൽ ഒരു ഗ്രാമത്തെ മുഴുവൻ വായിപ്പിക്കാം'], ['സൈക്കിൾ ആരോഗ്യത്തിന് നല്ലതാണ്', 'mainIdea'], ['കടപ്പുറത്ത് തെങ്ങുകളുണ്ട്', 'mainIdea'], ['ഞായറാഴ്ച വായിക്കരുത്', 'mainIdea']] } ] },
      { title: 'മഴമാപിനി', img: 'st-science',
        text: ['സ്കൂളിലെ ശാസ്ത്രമേളയ്ക്കുവേണ്ടി തന്റെ തെരുവിൽ എത്ര മഴ പെയ്യുന്നു എന്നറിയാൻ അർജുൻ ആഗ്രഹിച്ചു. അവൻ ഒരു പ്ലാസ്റ്റിക് കുപ്പി മുറിച്ച് അളവുകൾ അടയാളപ്പെടുത്തി ടെറസിൽ വെച്ചു.',
          'എല്ലാ ദിവസവും രാവിലെ ഏഴുമണിക്ക് അവൻ അളവ് നോട്ടുബുക്കിൽ എഴുതി. ജൂണിലെ ഒരാഴ്ച 180 മില്ലിമീറ്റർ മഴ കിട്ടി. അടുത്ത ആഴ്ച 40 മാത്രം.',
          '“പൊട്ടക്കുപ്പി” എന്ന് പറഞ്ഞ് കൂട്ടുകാർ കളിയാക്കി. പക്ഷേ അർജുൻ വൃത്തിയായി ഒരു ഗ്രാഫ് വരച്ചു. 100 മില്ലിമീറ്ററിൽ കൂടുതൽ മഴ പെയ്ത ആഴ്ചകളിൽ മാത്രമാണ് തെരുവിൽ വെള്ളം കയറിയതെന്ന് അവൻ കാണിച്ചു.',
          'വിധികർത്താക്കൾ അവന് ഒന്നാം സമ്മാനം നൽകി. അടുത്ത മഴക്കാലത്തിനു മുമ്പ് ഓടകൾ വൃത്തിയാക്കാനുള്ളതിനാൽ വാർഡ് മെമ്പർ ആ നോട്ടുബുക്ക് ചോദിച്ചുവാങ്ങി.'],
        qs: [
          { skill: 'ml.find', q: 'രണ്ടാമത്തെ ആഴ്ച എത്ര മഴ പെയ്തു?', o: [['40 മില്ലിമീറ്റർ'], ['180 മില്ലിമീറ്റർ', 'find'], ['100 മില്ലിമീറ്റർ', 'find'], ['7 മില്ലിമീറ്റർ', 'find']] },
          { skill: 'ml.why', q: 'വാർഡ് മെമ്പർ നോട്ടുബുക്ക് ചോദിച്ചത് എന്തിന്?', o: [['ഓട വൃത്തിയാക്കേണ്ട സമയം തീരുമാനിക്കാൻ'], ['സമ്മാനം നേടാൻ', 'infer'], ['ഗ്രാഫിന്റെ നിറം ഇഷ്ടപ്പെട്ടതുകൊണ്ട്', 'infer'], ['കുപ്പി വാങ്ങാൻ', 'infer']] },
          { skill: 'ml.why', q: 'ആദ്യം കൂട്ടുകാർക്ക് കുപ്പിയെക്കുറിച്ച് എന്ത് തോന്നി?', o: [['അത് വെറും തമാശയാണെന്ന്'], ['അവർക്ക് പേടി തോന്നി', 'infer'], ['അവർക്കും ഒന്ന് വേണമെന്ന്', 'infer'], ['അവർക്ക് അഭിമാനം തോന്നി', 'infer']] },
          { skill: 'ml.main', q: 'ഈ കഥയിൽനിന്ന് പഠിക്കാവുന്ന പാഠം എന്ത്?', o: [['ശ്രദ്ധയോടെയുള്ള കണക്കെടുപ്പ് യഥാർത്ഥ പ്രശ്നങ്ങൾ പരിഹരിക്കും'], ['പ്ലാസ്റ്റിക് കുപ്പി നല്ലതാണ്', 'mainIdea'], ['മഴ തെരുവിന് ദോഷമാണ്', 'mainIdea'], ['കൂട്ടുകാർ എപ്പോഴും കളിയാക്കും', 'mainIdea']] } ] },
      { title: 'കായലിനെ രക്ഷിച്ചവർ', img: 'st-lake',
        text: ['ഫാത്തിമയുടെ സ്കൂളിനു പിന്നിലെ കായൽ ഒരുകാലത്ത് വളരെ തെളിഞ്ഞതായിരുന്നു. കരയ്ക്കടുത്ത് ചെറുമീനുകളെ കാണാമായിരുന്നു. പതുക്കെ പ്ലാസ്റ്റിക് കവറുകളും കുപ്പികളും എല്ലായിടത്തും പൊങ്ങിക്കിടക്കാൻ തുടങ്ങി.',
          'പരിസ്ഥിതി ക്ലബ്ബ് ഒരു തീരുമാനമെടുത്തു. എല്ലാ ശനിയാഴ്ചയും അംഗങ്ങൾ കരയിലെ പ്ലാസ്റ്റിക് ശേഖരിച്ച് തരംതിരിച്ചു. ചിലത് പുനരുപയോഗത്തിന് അയച്ചു.',
          'അവർ ബോർഡുകൾ എഴുതിവെച്ചു, അടുത്തുള്ള കടക്കാരോട് സംസാരിച്ചു. രണ്ടു കടകൾ പ്ലാസ്റ്റിക് കവറിനു പകരം തുണിസഞ്ചി കൊടുക്കാൻ തുടങ്ങി.',
          'ആറുമാസം കഴിഞ്ഞപ്പോൾ മീനുകൾ കരയിലേക്ക് തിരിച്ചുവന്നു. “ഞങ്ങൾ വെള്ളം വൃത്തിയാക്കിയില്ല, ആളുകൾ അത് വൃത്തികേടാക്കുന്നത് തടഞ്ഞതേയുള്ളൂ,” ഫാത്തിമ പറഞ്ഞു.'],
        qs: [
          { skill: 'ml.find', q: 'രണ്ടു കടകൾ എന്താണ് കൊടുക്കാൻ തുടങ്ങിയത്?', o: [['തുണിസഞ്ചി'], ['പ്ലാസ്റ്റിക് കവർ', 'find'], ['കടലാസ് തോണി', 'find'], ['മീൻ', 'find']] },
          { skill: 'ml.why', q: 'ക്ലബ്ബ് കടക്കാരോട് സംസാരിച്ചത് എന്തിന്?', o: [['പ്ലാസ്റ്റിക് തുടക്കത്തിൽത്തന്നെ കുറയ്ക്കാൻ'], ['പലഹാരം വാങ്ങാൻ', 'infer'], ['ശേഖരിച്ച പ്ലാസ്റ്റിക് വിൽക്കാൻ', 'infer'], ['സമ്മാനത്തുക ചോദിക്കാൻ', 'infer']] },
          { skill: 'ml.why', q: 'അവസാന വരിയിൽ ഫാത്തിമ ഉദ്ദേശിക്കുന്നത് എന്ത്?', o: [['മാലിന്യം തടയുന്നതാണ് വൃത്തിയാക്കുന്നതിനേക്കാൾ പ്രധാനം'], ['ക്ലബ്ബ് ഒരു പണിയും ചെയ്തില്ല', 'infer'], ['വെള്ളം വീണ്ടും വൃത്തികേടായി', 'infer'], ['കടക്കാരാണ് വെള്ളം വൃത്തിയാക്കിയത്', 'infer']] },
          { skill: 'ml.main', q: 'ഈ കഥയ്ക്ക് ഏറ്റവും നല്ല പേര് ഏത്?', o: [['ചെറിയ ചുവടുകൾ, തെളിഞ്ഞ വെള്ളം'], ['മീൻ വിൽപ്പനയ്ക്ക്', 'mainIdea'], ['കടയിലെ ഒരു ദിവസം', 'mainIdea'], ['ബോർഡ് എഴുതുന്ന വിധം', 'mainIdea']] } ] }
    ] },
    { slots: [
      { skill: 'ml.proverb', v: [
        { p: 'meaningOf', text: 'മിന്നുന്നതെല്ലാം പൊന്നല്ല', o: [['പുറമേ ഭംഗിയുള്ളതെല്ലാം നല്ലതാകണമെന്നില്ല'], ['സ്വർണ്ണം എപ്പോഴും മിന്നും', 'figurative'], ['മിന്നൽ പൊന്നിനേക്കാൾ നല്ലതാണ്', 'figurative'], ['പൊന്ന് വാങ്ങരുത്', 'figurative']] },
        { p: 'meaningOf', text: 'ഒരുമയുണ്ടെങ്കിൽ ഉലക്കമേലും കിടക്കാം', o: [['ഒത്തൊരുമയുണ്ടെങ്കിൽ ഏത് ബുദ്ധിമുട്ടും സഹിക്കാം'], ['ഉലക്കയിൽ കിടന്നുറങ്ങണം', 'figurative'], ['ഉലക്ക നല്ല കട്ടിലാണ്', 'figurative'], ['ഒറ്റയ്ക്ക് ജീവിക്കുന്നതാണ് നല്ലത്', 'vocab']] },
        { p: 'meaningOf', text: 'അണ്ണാൻകുഞ്ഞും തന്നാലായത്', o: [['ഓരോരുത്തരും കഴിയുന്ന സഹായം ചെയ്യണം'], ['അണ്ണാൻ വലിയ ജീവിയാണ്', 'figurative'], ['ചെറിയവർ ഒന്നും ചെയ്യേണ്ട', 'vocab'], ['അണ്ണാന് കുഞ്ഞുങ്ങളുണ്ട്', 'figurative']] } ] },
      { skill: 'ml.idiom', v: [
        { p: 'meaningOf', text: 'കണ്ണിലെ കൃഷ്ണമണി', o: [['ഏറ്റവും പ്രിയപ്പെട്ടത്'], ['കണ്ണിന്റെ ഒരു ഭാഗം', 'figurative'], ['ഒരു മണി', 'figurative'], ['കണ്ണിലെ അസുഖം', 'figurative']] },
        { p: 'meaningOf', text: 'മുതലക്കണ്ണീർ', o: [['കപടമായ ദുഃഖം'], ['മുതലയുടെ കണ്ണുനീർ', 'figurative'], ['വലിയ സന്തോഷം', 'vocab'], ['പുഴയിലെ വെള്ളം', 'figurative']] },
        { p: 'meaningOf', text: 'ആനക്കാര്യം', o: [['വലിയ കാര്യം'], ['ആനയെക്കുറിച്ചുള്ള കാര്യം', 'figurative'], ['ചെറിയ കാര്യം', 'vocab'], ['ആനയെ വളർത്തൽ', 'figurative']] } ] },
      { skill: 'ml.correct', v: [
        { p: 'correctSentence', o: [['ഏകദേശം അമ്പതു പേർ വന്നു.'], ['ഏകദേശം അമ്പതോളം പേർ വന്നു.', 'redundant'], ['ഏകദേശം അമ്പതോളം പേരോളം വന്നു.', 'redundant'], ['അമ്പതോളം പേരോളം വന്നു.', 'redundant']] },
        { p: 'correctSentence', o: [['അമ്മ കുട്ടിക്ക് പാൽ കൊടുത്തു.'], ['അമ്മ കുട്ടിയെ പാൽ കൊടുത്തു.', 'wordForm'], ['അമ്മ കുട്ടിയാൽ പാൽ കൊടുത്തു.', 'wordForm'], ['അമ്മ കുട്ടിയിൽ പാൽ കൊടുത്തു.', 'wordForm']] },
        { p: 'correctSentence', o: [['ഇന്നലെ ഞാൻ സ്കൂളിൽ പോയി.'], ['ഇന്നലെ ഞാൻ സ്കൂളിൽ പോകും.', 'tense'], ['നാളെ ഞാൻ സ്കൂളിൽ പോയി.', 'tense'], ['ഇന്നലെ ഞാൻ സ്കൂളിൽ പോകുന്നു.', 'tense']] } ] },
      { skill: 'ml.context', v: [
        { p: 'fillGap', text: 'മഴ പെയ്യാത്തതിനാൽ പാടങ്ങൾ ____.', o: [['വരണ്ടുണങ്ങി'], ['നിറഞ്ഞൊഴുകി', 'wordUse'], ['പൂത്തുലഞ്ഞു', 'wordUse'], ['കുളിർന്നു', 'wordUse']] },
        { p: 'fillGap', text: 'കഠിനമായി പരിശ്രമിച്ചതിനാൽ അവൾ പരീക്ഷയിൽ ____.', o: [['വിജയിച്ചു'], ['പരാജയപ്പെട്ടു', 'wordUse'], ['ഉറങ്ങിപ്പോയി', 'wordUse'], ['വഴക്കിട്ടു', 'wordUse']] },
        { p: 'fillGap', text: 'വഴിയിൽ കിട്ടിയ പേഴ്സ് അവൻ ഉടമസ്ഥന് ____.', o: [['തിരികെ നൽകി'], ['ഒളിപ്പിച്ചു', 'wordUse'], ['വലിച്ചെറിഞ്ഞു', 'wordUse'], ['വിറ്റു', 'wordUse']] } ] }
    ] }
  );

  /* ------------------------------------------------------------------ HINDI */
  B.hi.steps.push(
    { slots: [
      { skill: 'hi.opposite', v: [
        { p: 'opposite', text: 'दिन', o: [['रात'], ['सुबह', 'vocab'], ['शाम', 'vocab'], ['दोपहर', 'vocab']] },
        { p: 'opposite', text: 'सुख', o: [['दुख'], ['खुशी', 'vocab'], ['प्यार', 'vocab'], ['शांति', 'vocab']] },
        { p: 'opposite', text: 'ऊपर', o: [['नीचे'], ['आगे', 'vocab'], ['पीछे', 'vocab'], ['अंदर', 'vocab']] } ] },
      { skill: 'hi.synonym', v: [
        { p: 'sameMeaning', text: 'पानी', o: [['जल'], ['आग', 'vocab'], ['हवा', 'vocab'], ['धरती', 'vocab']] },
        { p: 'sameMeaning', text: 'सूरज', o: [['सूर्य'], ['चाँद', 'vocab'], ['तारा', 'vocab'], ['आकाश', 'vocab']] },
        { p: 'sameMeaning', text: 'पेड़', o: [['वृक्ष'], ['पत्ता', 'vocab'], ['फूल', 'vocab'], ['फल', 'vocab']] } ] },
      { skill: 'hi.gender', v: [
        { p: 'feminine', text: 'लड़का', o: [['लड़की'], ['लड़के', 'wordForm'], ['लड़कों', 'wordForm'], ['लड़कपन', 'wordForm']] },
        { p: 'feminine', text: 'घोड़ा', o: [['घोड़ी'], ['घोड़े', 'wordForm'], ['घोड़ों', 'wordForm'], ['घुड़सवार', 'wordForm']] },
        { p: 'feminine', text: 'राजा', o: [['रानी'], ['राज्य', 'wordForm'], ['राजकुमार', 'wordForm'], ['महाराजा', 'wordForm']] } ] },
      { skill: 'hi.plural', v: [
        { p: 'plural', text: 'किताब', o: [['किताबें'], ['किताबी', 'wordForm'], ['किताबो', 'wordForm'], ['किताबा', 'wordForm']] },
        { p: 'plural', text: 'लड़की', o: [['लड़कियाँ'], ['लड़कीयाँ', 'spellRule'], ['लड़कें', 'wordForm'], ['लड़कीं', 'wordForm']] },
        { p: 'plural', text: 'कमरा', o: [['कमरे'], ['कमरें', 'wordForm'], ['कमराएँ', 'wordForm'], ['कमरियाँ', 'wordForm']] } ] }
    ] },
    { story: [
      { title: 'साइकिल पर पुस्तकालय', img: 'st-library',
        text: ['दिव्या चौदह साल की है। हर रविवार वह पुरानी किताबों का एक डिब्बा साइकिल पर बाँधकर पास के मछुआरों के गाँव जाती है।',
          'उस गाँव में कोई पुस्तकालय नहीं है। पहले दिन सिर्फ़ दो बच्चे आए। वे शरमाकर दूर खड़े रहे।',
          'दिव्या ने हार नहीं मानी। उसने नारियल के पेड़ के नीचे एक मज़ेदार कहानी ज़ोर से पढ़ी। अगले रविवार बारह बच्चे उत्सुकता से उसका इंतज़ार कर रहे थे।',
          'अब बड़े बच्चे छोटे बच्चों को पढ़ना सिखाते हैं। दिव्या कहती है, “ये किताबें अब मेरी नहीं, पूरे गाँव की हैं।”'],
        qs: [
          { skill: 'hi.find', q: 'दिव्या गाँव कब जाती है?', o: [['हर रविवार'], ['हर दिन', 'find'], ['महीने में एक बार', 'find'], ['सिर्फ़ एक बार', 'find']] },
          { skill: 'hi.why', q: 'अगले रविवार ज़्यादा बच्चे क्यों आए?', o: [['उन्हें कहानी अच्छी लगी'], ['दिव्या ने पैसे दिए', 'infer'], ['स्कूल बंद था', 'infer'], ['बारिश हो रही थी', 'infer']] },
          { skill: 'hi.vocab', q: '“उत्सुकता” का अर्थ है:', o: [['कुछ पाने या जानने की तीव्र इच्छा'], ['नींद', 'vocab'], ['गुस्सा', 'vocab'], ['डर', 'vocab']] },
          { skill: 'hi.main', q: 'कहानी का मुख्य विचार क्या है?', o: [['एक व्यक्ति पूरे गाँव में पढ़ने की आदत ला सकता है'], ['साइकिल चलाना अच्छा है', 'mainIdea'], ['गाँव में नारियल के पेड़ हैं', 'mainIdea'], ['रविवार को नहीं पढ़ना चाहिए', 'mainIdea']] } ] },
      { title: 'वर्षा मापक', img: 'st-science',
        text: ['विज्ञान मेले के लिए अर्जुन जानना चाहता था कि उसकी गली में कितनी बारिश होती है। उसने एक प्लास्टिक की बोतल काटी, उस पर निशान लगाए और छत पर रख दी।',
          'वह रोज़ सुबह सात बजे नाप अपनी कॉपी में लिखता था। जून के एक हफ़्ते में 180 मिलीमीटर बारिश हुई, पर अगले हफ़्ते सिर्फ़ 40।',
          'दोस्तों ने “टूटी बोतल” कहकर मज़ाक उड़ाया। पर अर्जुन ने एक साफ़ ग्राफ़ बनाकर दिखाया कि गली में पानी तभी भरा जब हफ़्ते में 100 मिलीमीटर से ज़्यादा बारिश हुई।',
          'उसे पहला इनाम मिला। अगली बरसात से पहले नालियाँ साफ़ होनी थीं, इसलिए वार्ड सदस्य ने उसकी कॉपी माँग ली।'],
        qs: [
          { skill: 'hi.find', q: 'दूसरे हफ़्ते कितनी बारिश हुई?', o: [['40 मिलीमीटर'], ['180 मिलीमीटर', 'find'], ['100 मिलीमीटर', 'find'], ['7 मिलीमीटर', 'find']] },
          { skill: 'hi.why', q: 'वार्ड सदस्य ने कॉपी क्यों माँगी?', o: [['नालियाँ कब साफ़ करनी हैं, यह तय करने के लिए'], ['इनाम जीतने के लिए', 'infer'], ['ग्राफ़ का रंग पसंद आया', 'infer'], ['बोतल खरीदने के लिए', 'infer']] },
          { skill: 'hi.why', q: 'शुरू में दोस्तों को बोतल के बारे में क्या लगा?', o: [['कि यह बेकार मज़ाक है'], ['उन्हें डर लगा', 'infer'], ['उन्हें भी एक चाहिए थी', 'infer'], ['उन्हें गर्व हुआ', 'infer']] },
          { skill: 'hi.main', q: 'इस कहानी की सीख क्या है?', o: [['ध्यान से रखे गए आँकड़े असली समस्याएँ सुलझा सकते हैं'], ['प्लास्टिक की बोतल अच्छी है', 'mainIdea'], ['बारिश गली के लिए बुरी है', 'mainIdea'], ['दोस्त हमेशा मज़ाक करते हैं', 'mainIdea']] } ] },
      { title: 'झील को बचाने वाले', img: 'st-lake',
        text: ['फ़ातिमा के स्कूल के पीछे की झील कभी इतनी साफ़ थी कि किनारे पर छोटी मछलियाँ दिखती थीं। धीरे-धीरे हर जगह प्लास्टिक की थैलियाँ और बोतलें तैरने लगीं।',
          'पर्यावरण क्लब ने कुछ करने की ठानी। हर शनिवार सदस्य किनारे से प्लास्टिक इकट्ठा करते और उसे छाँटते थे।',
          'उन्होंने बोर्ड लगाए और पास के दुकानदारों से बात की। दो दुकानें प्लास्टिक की थैली की जगह कपड़े के थैले देने लगीं।',
          'छह महीने बाद मछलियाँ फिर किनारे पर आ गईं। फ़ातिमा ने कहा, “हमने पानी साफ़ नहीं किया, हमने बस लोगों को उसे गंदा करने से रोका।”'],
        qs: [
          { skill: 'hi.find', q: 'दो दुकानें क्या देने लगीं?', o: [['कपड़े के थैले'], ['प्लास्टिक की थैलियाँ', 'find'], ['काग़ज़ की नाव', 'find'], ['मछलियाँ', 'find']] },
          { skill: 'hi.why', q: 'क्लब ने दुकानदारों से बात क्यों की?', o: [['ताकि प्लास्टिक शुरू में ही कम हो'], ['नाश्ता खरीदने के लिए', 'infer'], ['प्लास्टिक बेचने के लिए', 'infer'], ['इनाम माँगने के लिए', 'infer']] },
          { skill: 'hi.why', q: 'आख़िरी पंक्ति में फ़ातिमा क्या कहना चाहती है?', o: [['गंदगी रोकना सफ़ाई से ज़्यादा ज़रूरी है'], ['क्लब ने कोई काम नहीं किया', 'infer'], ['पानी फिर गंदा हो गया', 'infer'], ['दुकानदारों ने पानी साफ़ किया', 'infer']] },
          { skill: 'hi.main', q: 'इस कहानी का सबसे अच्छा शीर्षक कौन-सा है?', o: [['छोटे कदम, साफ़ पानी'], ['मछली बिकाऊ है', 'mainIdea'], ['दुकान पर एक दिन', 'mainIdea'], ['बोर्ड कैसे बनाएँ', 'mainIdea']] } ] }
    ] },
    { slots: [
      { skill: 'hi.idiom', v: [
        { p: 'meaningOf', text: 'नौ दो ग्यारह होना', o: [['भाग जाना'], ['गिनती करना', 'figurative'], ['ग्यारह बजना', 'figurative'], ['जोड़ करना', 'figurative']] },
        { p: 'meaningOf', text: 'आँखों का तारा', o: [['बहुत प्यारा'], ['आसमान का तारा', 'figurative'], ['आँख की बीमारी', 'figurative'], ['चमकती आँखें', 'figurative']] },
        { p: 'meaningOf', text: 'ईद का चाँद होना', o: [['बहुत दिनों बाद दिखाई देना'], ['ईद मनाना', 'figurative'], ['चाँद देखना', 'figurative'], ['रोज़ मिलना', 'vocab']] } ] },
      { skill: 'hi.correct', v: [
        { p: 'correctSentence', o: [['राम ने खाना खाया।'], ['राम ने खाना खाई।', 'agreement'], ['राम खाना खाया।', 'grammar'], ['राम को खाना खाया।', 'grammar']] },
        { p: 'correctSentence', o: [['सीता ने किताब पढ़ी।'], ['सीता ने किताब पढ़ा।', 'agreement'], ['सीता किताब पढ़ी।', 'grammar'], ['सीता ने किताब पढ़े।', 'agreement']] },
        { p: 'correctSentence', o: [['मैं कल दिल्ली गया था।'], ['मैं कल दिल्ली जाऊँगा था।', 'tense'], ['मैं कल दिल्ली जाता हूँ था।', 'tense'], ['मैंने कल दिल्ली गया।', 'grammar']] } ] },
      { skill: 'hi.tense', v: [
        { p: 'changeForm', text: 'वह खाना खाता है।', q: 'भूतकाल में बदलिए', o: [['उसने खाना खाया।'], ['वह खाना खाएगा।', 'tense'], ['वह खाना खा रहा है।', 'tense'], ['उसने खाना खाता।', 'grammar']] },
        { p: 'changeForm', text: 'मैं स्कूल जाता हूँ।', q: 'भविष्यकाल में बदलिए', o: [['मैं स्कूल जाऊँगा।'], ['मैं स्कूल गया।', 'tense'], ['मैं स्कूल जा रहा हूँ।', 'tense'], ['मैं स्कूल जाऊँगा था।', 'grammar']] },
        { p: 'changeForm', text: 'वे गाना गाते हैं।', q: 'भूतकाल में बदलिए', o: [['उन्होंने गाना गाया।'], ['वे गाना गाएँगे।', 'tense'], ['वे गाना गा रहे हैं।', 'tense'], ['उन्होंने गाना गाते।', 'grammar']] } ] },
      { skill: 'hi.context', v: [
        { p: 'fillGap', text: 'बारिश के कारण मैच ____ हो गया।', o: [['रद्द'], ['तेज़', 'wordUse'], ['मीठा', 'wordUse'], ['हरा', 'wordUse']] },
        { p: 'fillGap', text: 'मेहनत करने से ____ मिलती है।', o: [['सफलता'], ['असफलता', 'wordUse'], ['हार', 'wordUse'], ['निराशा', 'wordUse']] },
        { p: 'fillGap', text: 'डॉक्टर ने मरीज़ को ____ दी।', o: [['दवाई'], ['सज़ा', 'wordUse'], ['गेंद', 'wordUse'], ['कुर्सी', 'wordUse']] } ] }
    ] }
  );

  /* ------------------------------------------------------------------ MATHS */
  /* "3/4 of 24": the wrong answers show forgetting to multiply, or using only one part of the fraction */
  function fracOf(rnd) {
    const d = [3, 4, 5, 6, 8][R(rnd, 0, 4)], n = R(rnd, 2, d - 1), m = d * R(rnd, 3, 9), ans = (m / d) * n, w = {};
    const put = (x, t) => { if (x !== ans && x > 0 && Number.isInteger(x) && !(x in w)) w[x] = t; };
    put(m / d, 'fraction'); put(m * n, 'fraction'); put(m - ans, 'fraction'); put(m / n, 'fraction'); put(ans + n, 'slip'); put(ans - n, 'slip');
    return { p: 'solve', text: n + '/' + d + ' of ' + m, ans, wrong: w };
  }
  /* "25% of 80" */
  function pctOf(rnd) {
    const p = [10, 20, 25, 50, 75, 40][R(rnd, 0, 5)], base = { 10: 10, 20: 5, 25: 4, 50: 2, 75: 4, 40: 5 }[p] * R(rnd, 3, 30), ans = (base * p) / 100, w = {};
    const put = (x, t) => { if (x !== ans && x > 0 && Number.isInteger(x) && !(x in w)) w[x] = t; };
    put(base - ans, 'percent'); put(base * p, 'percent'); put(base + ans, 'percent'); put(base / p, 'percent'); put(ans + 10, 'slip');
    return { p: 'solve', text: p + '% of ' + base, ans, wrong: w };
  }
  /* "3x + 5 = 26" */
  function equation(rnd) {
    const a = R(rnd, 2, 9), x = R(rnd, 2, 12), b = R(rnd, 1, 20), c = a * x + b, w = {};
    const put = (v, t) => { if (v !== x && v > 0 && Number.isInteger(v) && !(v in w)) w[v] = t; };
    put(c - b, 'equation'); put((c + b) / a, 'equation'); put(c / a, 'equation'); put(c - b - a, 'equation'); put(x + 1, 'slip'); put(x - 1, 'slip');
    return { p: 'findX', text: a + 'x + ' + b + ' = ' + c, ans: x, wrong: w };
  }

  B.ma.steps.push(
    { slots: [
      { skill: 'ma.fracOf', make: r => fracOf(r) },
      { skill: 'ma.fracCompare', v: [
        { p: 'biggest', o: [['3/4'], ['2/3', 'fraction'], ['1/2', 'fraction'], ['3/5', 'fraction']] },
        { p: 'biggest', o: [['5/6'], ['4/5', 'fraction'], ['7/10', 'fraction'], ['2/3', 'fraction']] },
        { p: 'biggest', o: [['0.6'], ['0.56', 'decimal'], ['0.509', 'decimal'], ['0.06', 'decimal']] } ] },
      { skill: 'ma.decimal', v: [
        { p: 'pickAnswer', text: '2.5 + 1.25 = ?', o: [['3.75'], ['3.30', 'decimal'], ['1.50', 'decimal'], ['4.75', 'slip']] },
        { p: 'pickAnswer', text: '0.4 × 3 = ?', o: [['1.2'], ['0.12', 'decimal'], ['12', 'decimal'], ['0.7', 'wrongOp']] },
        { p: 'pickAnswer', text: '6 ÷ 0.5 = ?', o: [['12'], ['3', 'decimal'], ['0.3', 'decimal'], ['1.2', 'decimal']] } ] },
      { skill: 'ma.fracStory', v: [
        { p: 'wordProblem', q: { en: 'A class has 40 students. 3/5 of them are girls. How many girls are there?', ml: 'ഒരു ക്ലാസിൽ 40 കുട്ടികളുണ്ട്. അതിൽ 3/5 ഭാഗം പെൺകുട്ടികളാണ്. എത്ര പെൺകുട്ടികളുണ്ട്?' }, ans: 24, wrong: { 8: 'fraction', 16: 'oneStep', 120: 'fraction', 15: 'fraction' } },
        { p: 'wordProblem', q: { en: 'Ammu has read 1/3 of a book of 120 pages. How many pages are still left to read?', ml: '120 പേജുള്ള ഒരു പുസ്തകത്തിന്റെ 1/3 ഭാഗം അമ്മു വായിച്ചു. ഇനി എത്ര പേജ് വായിക്കാനുണ്ട്?' }, img: 'book', ans: 80, wrong: { 40: 'oneStep', 360: 'fraction', 117: 'fraction', 119: 'fraction' } },
        { p: 'wordProblem', q: { en: 'A rope is 2.5 metres long. How many centimetres is that?', ml: 'ഒരു കയറിന് 2.5 മീറ്റർ നീളമുണ്ട്. അത് എത്ര സെന്റിമീറ്ററാണ്?' }, ans: 250, wrong: { 25: 'decimal', 2500: 'decimal', 205: 'decimal', 2: 'decimal' } } ] }
    ] },
    { slots: [
      { skill: 'ma.percent', make: r => pctOf(r) },
      { skill: 'ma.area', v: [
        { p: 'wordProblem', q: { en: 'A rectangle is 12 cm long and 5 cm wide. What is its area in square cm?', ml: 'ഒരു ചതുരത്തിന് 12 സെ.മീ. നീളവും 5 സെ.മീ. വീതിയും ഉണ്ട്. അതിന്റെ പരപ്പളവ് എത്ര ചതുരശ്ര സെ.മീ.?' }, ans: 60, wrong: { 34: 'area', 17: 'area', 7: 'wrongOp' } },
        { p: 'wordProblem', q: { en: 'A square has sides of 9 cm. What is its perimeter in cm?', ml: 'ഒരു സമചതുരത്തിന്റെ വശം 9 സെ.മീ. ആണ്. അതിന്റെ ചുറ്റളവ് എത്ര സെ.മീ.?' }, ans: 36, wrong: { 81: 'area', 18: 'area', 27: 'slip' } },
        { p: 'wordProblem', q: { en: 'A floor is 6 m long and 4 m wide. Tiles cost ₹50 for each square metre. What is the total cost in rupees?', ml: 'ഒരു തറയ്ക്ക് 6 മീ. നീളവും 4 മീ. വീതിയും ഉണ്ട്. ഒരു ചതുരശ്ര മീറ്ററിന് ടൈലിന് 50 രൂപ. ആകെ എത്ര രൂപ?' }, ans: 1200, wrong: { 1000: 'area', 500: 'area', 24: 'oneStep', 60: 'oneStep' } } ] },
      { skill: 'ma.integer', v: [
        { p: 'pickAnswer', text: '−7 + 3 = ?', o: [['−4'], ['4', 'integer'], ['−10', 'integer'], ['10', 'integer']] },
        { p: 'pickAnswer', text: '−5 − 4 = ?', o: [['−9'], ['−1', 'integer'], ['9', 'integer'], ['1', 'integer']] },
        { p: 'pickAnswer', text: '(−6) × (−3) = ?', o: [['18'], ['−18', 'integer'], ['−9', 'integer'], ['9', 'integer']] } ] },
      { skill: 'ma.ratio', v: [
        { p: 'wordProblem', q: { en: 'Ravi and Anu share ₹60 in the ratio 2 : 3. How much does Anu get?', ml: 'രവിയും അനുവും 60 രൂപ 2 : 3 എന്ന അംശബന്ധത്തിൽ പങ്കിട്ടു. അനുവിന് എത്ര രൂപ കിട്ടും?' }, ans: 36, wrong: { 24: 'ratio', 20: 'ratio', 30: 'ratio', 12: 'ratio' } },
        { p: 'wordProblem', q: { en: '4 pens cost ₹48. How much do 7 pens cost?', ml: '4 പേനയ്ക്ക് 48 രൂപ. 7 പേനയ്ക്ക് എത്ര രൂപ?' }, img: 'pen', ans: 84, wrong: { 12: 'oneStep', 51: 'wrongOp', 336: 'ratio', 55: 'wrongOp' } },
        { p: 'wordProblem', q: { en: 'On a map, 1 cm stands for 5 km. Two towns are 7 cm apart on the map. How many km apart are they?', ml: 'ഒരു ഭൂപടത്തിൽ 1 സെ.മീ. എന്നത് 5 കി.മീ. ആണ്. ഭൂപടത്തിൽ രണ്ടു പട്ടണങ്ങൾ തമ്മിൽ 7 സെ.മീ. അകലം. ശരിക്കും എത്ര കി.മീ. അകലമുണ്ട്?' }, ans: 35, wrong: { 12: 'wrongOp', 7: 'oneStep', 2: 'wrongOp' } } ] }
    ] },
    { slots: [
      { skill: 'ma.equation', make: r => equation(r) },
      { skill: 'ma.power', v: [
        { p: 'solve', text: '2⁵', ans: 32, wrong: { 10: 'power', 7: 'power', 25: 'power', 16: 'power' } },
        { p: 'solve', text: '3⁴', ans: 81, wrong: { 12: 'power', 7: 'power', 27: 'power', 64: 'power' } },
        { p: 'solve', text: '10³', ans: 1000, wrong: { 30: 'power', 13: 'power', 100: 'power', 10000: 'power' } } ] },
      { skill: 'ma.money', v: [
        { p: 'wordProblem', q: { en: 'Find the simple interest on ₹2000 at 5% a year for 3 years.', ml: '2000 രൂപയ്ക്ക് വർഷം 5% നിരക്കിൽ 3 വർഷത്തെ സാധാരണ പലിശ എത്ര?' }, ans: 300, wrong: { 100: 'oneStep', 2300: 'oneStep', 30000: 'percent', 3000: 'percent' } },
        { p: 'wordProblem', q: { en: 'A shirt costs ₹800. There is a 25% discount. What is the price now?', ml: 'ഒരു ഷർട്ടിന് 800 രൂപ. 25% കിഴിവുണ്ട്. ഇപ്പോഴത്തെ വില എത്ര?' }, ans: 600, wrong: { 200: 'oneStep', 775: 'percent', 1000: 'wrongOp', 825: 'wrongOp' } },
        { p: 'wordProblem', q: { en: 'The price of a book rose from ₹200 to ₹250. By what percent did it rise?', ml: 'ഒരു പുസ്തകത്തിന്റെ വില 200 രൂപയിൽനിന്ന് 250 രൂപയായി. എത്ര ശതമാനം കൂടി?' }, img: 'book', ans: 25, wrong: { 50: 'percent', 20: 'percent', 125: 'percent' } } ] },
      { skill: 'ma.shape', v: [
        { p: 'wordProblem', q: { en: 'A right-angled triangle has two shorter sides of 6 cm and 8 cm. How long is the longest side in cm?', ml: 'ഒരു മട്ടത്രികോണത്തിന്റെ ചെറിയ രണ്ടു വശങ്ങൾ 6 സെ.മീ., 8 സെ.മീ. ആണ്. ഏറ്റവും നീളമുള്ള വശം എത്ര സെ.മീ.?' }, ans: 10, wrong: { 14: 'pythag', 48: 'pythag', 100: 'pythag', 2: 'pythag' } },
        { p: 'wordProblem', q: { en: 'Two angles of a triangle are 50° and 60°. What is the third angle in degrees?', ml: 'ഒരു ത്രികോണത്തിന്റെ രണ്ടു കോണുകൾ 50°, 60° ആണ്. മൂന്നാമത്തെ കോൺ എത്ര ഡിഗ്രി?' }, ans: 70, wrong: { 110: 'oneStep', 250: 'angles', 10: 'angles', 90: 'angles' } },
        { p: 'wordProblem', q: { en: 'Find the average of 4, 8, 6, 10 and 7.', ml: '4, 8, 6, 10, 7 എന്നിവയുടെ ശരാശരി എത്ര?' }, ans: 7, wrong: { 35: 'oneStep', 6: 'slip', 8: 'slip', 9: 'slip' } } ] }
    ] }
  );

  /* ------------------------------------------------- THINKING, for class 4 and up */
  B.th.steps.push({ slots: [
    { skill: 'th.pattern', v: [
      { p: 'patternNum', text: '2, 6, 18, 54, ?', o: [['162'], ['108'], ['72'], ['60']] },
      { p: 'patternNum', text: '1, 4, 9, 16, 25, ?', o: [['36'], ['30'], ['34'], ['49']] },
      { p: 'patternNum', text: '2, 3, 5, 8, 13, ?', o: [['21'], ['18'], ['19'], ['26']] } ] },
    { skill: 'th.odd', v: [
      { p: 'analogy', text: 'Bird : Nest  =  Bee : ?', o: [['Hive'], ['Honey'], ['Flower'], ['Wing']] },
      { p: 'analogy', text: 'Doctor : Hospital  =  Teacher : ?', o: [['School'], ['Book'], ['Student'], ['Chalk']] },
      { p: 'analogy', text: 'Hot : Cold  =  Day : ?', o: [['Night'], ['Sun'], ['Warm'], ['Morning']] } ] },
    { skill: 'th.memory', v: [
      { p: 'memory', memory: ['apple', 'bus', 'cat', 'sun', 'pen'], extra: ['fish'] },
      { p: 'memory', memory: ['ball', 'tree', 'cow', 'egg', 'house'], extra: ['dog'] },
      { p: 'memory', memory: ['pen', 'mango', 'boat', 'chair', 'flower'], extra: ['book'] } ] },
    { skill: 'th.focus', v: [
      { p: 'tapRedTri', findShape: 'tr', amongShapes: ['sr', 'tb', 'cr', 'dr', 'tg'], n: 7, of: 20 },
      { p: 'tapBlueCircle', findShape: 'cb', amongShapes: ['sb', 'cr', 'db', 'cg', 'tb'], n: 7, of: 20 },
      { p: 'tapYellowSquare', findShape: 'sy', amongShapes: ['dy', 'sg', 'cy', 'sr', 'ty'], n: 7, of: 20 } ] },
    { skill: 'th.pattern', v: [
      { p: 'pattern', shapes: ['cr', 'sb', 'ty', 'cr', 'sb', '?'], shapeOpts: 1, o: [['ty'], ['cr'], ['sb'], ['tb']] },
      { p: 'pattern', shapes: ['tg', 'tg', 'dy', 'tg', 'tg', '?'], shapeOpts: 1, o: [['dy'], ['tg'], ['dg'], ['ty']] },
      { p: 'pattern', shapes: ['sr', 'cr', 'sb', 'cb', 'sy', '?'], shapeOpts: 1, o: [['cy'], ['sy'], ['cr'], ['cb']] } ] },
    { skill: 'th.logic', v: [
      { p: 'logic', text: 'Anu is taller than Babu. Babu is taller than Chinnu. Who is the shortest?', o: [['Chinnu'], ['Anu'], ['Babu'], ['Cannot tell']] },
      { p: 'logic', text: 'All roses are flowers. Some flowers are red. Which must be true?', o: [['Every rose is a flower.'], ['Every rose is red.'], ['Every flower is a rose.'], ['No rose is red.']] },
      { p: 'logic', text: 'Today is Tuesday. What day will it be 10 days from today?', o: [['Friday'], ['Thursday'], ['Saturday'], ['Sunday']] } ] },
    { skill: 'th.pattern', v: [
      { p: 'pattern', text: 'A, C, E, G, ?', o: [['I'], ['H'], ['J'], ['K']] },
      { p: 'patternNum', text: '100, 91, 82, 73, ?', o: [['64'], ['63'], ['65'], ['54']] },
      { p: 'patternNum', text: '3, 4, 7, 11, 18, ?', o: [['29'], ['25'], ['28'], ['36']] } ] },
    { skill: 'th.logic', v: [
      { p: 'logic', text: 'A clock shows 3:00. What is the angle between its hands, in degrees?', o: [['90'], ['60'], ['180'], ['45']] },
      { p: 'logic', text: 'If 5 machines make 5 toys in 5 minutes, how many minutes do 10 machines take to make 10 toys?', o: [['5'], ['10'], ['20'], ['1']] },
      { p: 'logic', text: 'Riya faces north and turns right twice. Which way does she face now?', o: [['South'], ['East'], ['West'], ['North']] } ] }
  ] });

  /* --------------------------------------------------------- WORDS FOR THESE STEPS */
  Object.assign(LC.prompts, {
    sameMeaning: { en: 'Which word means the same?', ml: 'ഇതേ അർത്ഥമുള്ള വാക്ക് ഏതാണ്?' },
    opposite: { en: 'Which word means the opposite?', ml: 'ഇതിന്റെ വിപരീതപദം ഏതാണ്?' },
    rightSpelling: { en: 'Which word is spelt correctly?', ml: 'ശരിയായി എഴുതിയ വാക്ക് ഏതാണ്?' },
    plural: { en: 'Which word means more than one?', ml: 'ഇതിന്റെ ബഹുവചനം ഏതാണ്?' },
    feminine: { en: 'Which is the female form of this word?', ml: 'ഇതിന്റെ സ്ത്രീലിംഗം ഏതാണ്?' },
    sameSentence: { en: 'Which sentence says the same thing?', ml: 'ഇതേ കാര്യം പറയുന്ന വാക്യം ഏതാണ്?' },
    meaningOf: { en: 'What does this mean?', ml: 'ഇതിന്റെ അർത്ഥം എന്താണ്?' },
    correctSentence: { en: 'Which sentence is correct?', ml: 'ശരിയായ വാക്യം ഏതാണ്?' },
    changeForm: { en: 'Change the sentence as asked.', ml: 'പറഞ്ഞതുപോലെ വാക്യം മാറ്റൂ.' },
    pickAnswer: { en: 'Work it out. Tap the answer.', ml: 'ചെയ്തുനോക്കൂ. ഉത്തരം തൊടൂ.' },
    findX: { en: 'What is x?', ml: 'x-ന്റെ വില എത്ര?' },
    analogy: { en: 'Which word completes the pair?', ml: 'ജോടി പൂർത്തിയാക്കുന്ന വാക്ക് ഏതാണ്?' },
    logic: { en: 'Think carefully. Tap the answer.', ml: 'നന്നായി ചിന്തിക്കൂ. ഉത്തരം തൊടൂ.' }
  });

  const steps6 = { ml: [['Words and grammar', 'പദപരിചയം'], ['Long passage', 'നീണ്ട വായന'], ['Proverbs and usage', 'പഴഞ്ചൊല്ലും പ്രയോഗവും']],
    en: [['Grammar and words', 'വ്യാകരണം'], ['Long passage', 'നീണ്ട വായന'], ['Advanced usage', 'ഉയർന്ന പ്രയോഗം']],
    hi: [['Words and grammar', 'വ്യാകരണം'], ['Long passage', 'നീണ്ട വായന'], ['Idioms and usage', 'ശൈലിയും പ്രയോഗവും']],
    ma: [['Fractions and decimals', 'ഭിന്നസംഖ്യ, ദശാംശം'], ['Percent, ratio and area', 'ശതമാനം, അംശബന്ധം'], ['Algebra and geometry', 'ബീജഗണിതം, ജ്യാമിതി']] };
  for (const s in steps6) steps6[s].forEach(([en, ml]) => { LC.subjects[s].steps.en.push(en); LC.subjects[s].steps.ml.push(ml); });

  Object.assign(LC.skills, {
    'en.tense': ['Uses past and present tenses', 'കാലങ്ങൾ ശരിയായി ഉപയോഗിക്കുന്നു'], 'en.vocab': ['Knows word meanings', 'വാക്കുകളുടെ അർത്ഥം അറിയാം'], 'en.opposite': ['Knows opposites', 'വിപരീതപദങ്ങൾ അറിയാം'], 'en.prep': ['Uses prepositions', 'at, in, since പോലുള്ളവ ശരിയായി ഉപയോഗിക്കുന്നു'],
    'en.main': ['Finds the main idea', 'പ്രധാന ആശയം കണ്ടെത്തുന്നു'], 'en.voice': ['Changes active to passive', 'കർത്തരി, കർമ്മണി മാറ്റുന്നു'], 'en.reported': ['Uses reported speech', 'പരോക്ഷ ആഖ്യാനം അറിയാം'], 'en.idiom': ['Understands idioms', 'ശൈലികൾ മനസ്സിലാക്കുന്നു'], 'en.correct': ['Spots correct grammar', 'ശരിയായ വാക്യം തിരിച്ചറിയുന്നു'],
    'ml.opposite': ['Knows opposites', 'വിപരീതപദങ്ങൾ അറിയാം'], 'ml.synonym': ['Knows words of the same meaning', 'പര്യായപദങ്ങൾ അറിയാം'], 'ml.spellRight': ['Spells harder words', 'കഠിനമായ വാക്കുകൾ ശരിയായി എഴുതുന്നു'], 'ml.form': ['Knows plural and case forms', 'ബഹുവചനവും വിഭക്തിയും അറിയാം'],
    'ml.vocab': ['Knows word meanings', 'വാക്കുകളുടെ അർത്ഥം അറിയാം'], 'ml.main': ['Finds the main idea', 'പ്രധാന ആശയം കണ്ടെത്തുന്നു'], 'ml.proverb': ['Understands proverbs', 'പഴഞ്ചൊല്ലുകൾ മനസ്സിലാക്കുന്നു'], 'ml.idiom': ['Understands idioms', 'ശൈലികൾ മനസ്സിലാക്കുന്നു'], 'ml.correct': ['Spots correct sentences', 'ശരിയായ വാക്യം തിരിച്ചറിയുന്നു'], 'ml.context': ['Chooses words by meaning', 'സന്ദർഭത്തിന് ചേർന്ന വാക്ക് തിരഞ്ഞെടുക്കുന്നു'],
    'hi.opposite': ['Knows opposites (विलोम)', 'വിപരീതപദങ്ങൾ അറിയാം'], 'hi.synonym': ['Knows synonyms (पर्यायवाची)', 'പര്യായപദങ്ങൾ അറിയാം'], 'hi.gender': ['Knows gender forms (लिंग)', 'ലിംഗം അറിയാം'], 'hi.plural': ['Knows plural forms (वचन)', 'വചനം അറിയാം'],
    'hi.vocab': ['Knows word meanings', 'വാക്കുകളുടെ അർത്ഥം അറിയാം'], 'hi.main': ['Finds the main idea', 'പ്രധാന ആശയം കണ്ടെത്തുന്നു'], 'hi.idiom': ['Understands मुहावरे', 'ശൈലികൾ മനസ്സിലാക്കുന്നു'], 'hi.correct': ['Uses ने and verb agreement', 'ने, ക്രിയാരൂപം ശരിയായി ഉപയോഗിക്കുന്നു'], 'hi.tense': ['Changes tense (काल)', 'കാലം മാറ്റുന്നു'], 'hi.context': ['Chooses words by meaning', 'സന്ദർഭത്തിന് ചേർന്ന വാക്ക് തിരഞ്ഞെടുക്കുന്നു'],
    'ma.fracOf': ['Finds a fraction of a number', 'ഒരു സംഖ്യയുടെ ഭിന്നഭാഗം കാണുന്നു'], 'ma.fracCompare': ['Compares fractions and decimals', 'ഭിന്നസംഖ്യയും ദശാംശവും താരതമ്യം ചെയ്യുന്നു'], 'ma.decimal': ['Calculates with decimals', 'ദശാംശ ക്രിയകൾ ചെയ്യുന്നു'], 'ma.fracStory': ['Solves fraction and measure problems', 'ഭിന്നസംഖ്യ, അളവ് പ്രശ്നങ്ങൾ'],
    'ma.percent': ['Finds a percentage', 'ശതമാനം കാണുന്നു'], 'ma.area': ['Finds area and perimeter', 'പരപ്പളവും ചുറ്റളവും കാണുന്നു'], 'ma.integer': ['Works with negative numbers', 'ന്യൂനസംഖ്യകൾ ഉപയോഗിക്കുന്നു'], 'ma.ratio': ['Uses ratio and proportion', 'അംശബന്ധം ഉപയോഗിക്കുന്നു'],
    'ma.equation': ['Solves simple equations', 'ലളിതമായ സമവാക്യം നിർധാരണം ചെയ്യുന്നു'], 'ma.power': ['Knows powers', 'കൃതികൾ അറിയാം'], 'ma.money': ['Solves interest and discount problems', 'പലിശ, കിഴിവ് പ്രശ്നങ്ങൾ'], 'ma.shape': ['Uses geometry and averages', 'ജ്യാമിതിയും ശരാശരിയും'],
    'th.logic': ['Reasons step by step', 'ഘട്ടംഘട്ടമായി യുക്തിപൂർവം ചിന്തിക്കുന്നു']
  });

  Object.assign(LC.mistakes, {
    tense: { en: 'Mixes up past, present and future forms.', ml: 'ഭൂതം, വർത്തമാനം, ഭാവി എന്നീ കാലങ്ങൾ മാറിപ്പോകുന്നു.', fix: 'Make a three-column chart (yesterday, today, tomorrow). Say one sentence in all three columns every day.' },
    vocab: { en: 'Does not yet know the meaning of common class-level words.', ml: 'ക്ലാസിലെ സാധാരണ വാക്കുകളുടെ അർത്ഥം ഉറച്ചിട്ടില്ല.', fix: 'Keep a word diary: five new words a week, each with its meaning, its opposite and one sentence.' },
    prep: { en: 'Is not sure which small linking word fits (at, in, since, for).', ml: 'at, in, since, for പോലുള്ള വാക്കുകൾ മാറിപ്പോകുന്നു.', fix: 'Teach in fixed pairs: good at, since 2015, for two years. Fill gaps in short daily sentences.' },
    agreement: { en: 'The verb does not agree with the subject.', ml: 'കർത്താവിന് ചേരുന്ന ക്രിയാരൂപം തെറ്റുന്നു.', fix: 'Underline the real subject first (each, the book, सीता), then choose the verb.' },
    voice: { en: 'Mixes up who does the action when changing the sentence.', ml: 'വാക്യം മാറ്റുമ്പോൾ ആര് ചെയ്യുന്നു എന്നത് മാറിപ്പോകുന്നു.', fix: 'Draw an arrow from the doer to the action before changing a sentence. Keep the tense the same.' },
    reported: { en: 'Copies the exact words instead of reporting them.', ml: 'പറഞ്ഞ വാക്കുകൾ അതേപടി പകർത്തുന്നു, പരോക്ഷമാക്കുന്നില്ല.', fix: 'Change three things every time: the person (I to he), the tense one step back, and the time word.' },
    figurative: { en: 'Takes idioms and proverbs word for word.', ml: 'ശൈലികളും പഴഞ്ചൊല്ലുകളും അക്ഷരാർത്ഥത്തിൽ എടുക്കുന്നു.', fix: 'Teach one idiom or proverb a day with a real situation where people use it. Let students act it out.' },
    mainIdea: { en: 'Picks a detail instead of the main idea.', ml: 'പ്രധാന ആശയത്തിനു പകരം ഒരു ചെറിയ വിശദാംശം തിരഞ്ഞെടുക്കുന്നു.', fix: 'After reading, ask: what is the whole story about, in one sentence? Compare it with a small detail.' },
    spellRule: { en: 'Makes spelling mistakes in longer words.', ml: 'നീണ്ട വാക്കുകളിൽ അക്ഷരത്തെറ്റ് വരുന്നു.', fix: 'Split long words into parts and say each part while writing. Keep a list of the child’s own wrong words.' },
    wordForm: { en: 'Mixes up word forms (plural, case, gender).', ml: 'വാക്കിന്റെ രൂപങ്ങൾ (വചനം, വിഭക്തി, ലിംഗം) മാറിപ്പോകുന്നു.', fix: 'Take one word through all its forms in a table, and use each form in a spoken sentence.' },
    redundant: { en: 'Uses two words that mean the same thing together.', ml: 'ഒരേ അർത്ഥമുള്ള രണ്ടു വാക്കുകൾ ഒരുമിച്ച് ഉപയോഗിക്കുന്നു.', fix: 'Show pairs such as ഏകദേശം and -ഓളം, and ask the child to keep only one.' },
    fraction: { en: 'Is not sure what a fraction of a number means.', ml: 'ഒരു സംഖ്യയുടെ ഭിന്നഭാഗം എന്താണെന്ന് ഉറച്ചിട്ടില്ല.', fix: 'Share real objects into equal groups first. 3/4 of 24: make 4 groups, then take 3 of them.' },
    decimal: { en: 'Lines up or reads decimal places wrongly.', ml: 'ദശാംശസ്ഥാനങ്ങൾ തെറ്റായി വായിക്കുകയോ നിരത്തുകയോ ചെയ്യുന്നു.', fix: 'Use money: 2.5 is ₹2 and 50 paise. Line up the points before adding.' },
    percent: { en: 'Does not yet understand percent as “out of 100”.', ml: 'ശതമാനം എന്നാൽ “നൂറിൽ” എന്ന് ഉറച്ചിട്ടില്ല.', fix: 'Start with 10% and 50% of money amounts, then build 25% and 75% from them.' },
    area: { en: 'Mixes up area and perimeter.', ml: 'പരപ്പളവും ചുറ്റളവും മാറിപ്പോകുന്നു.', fix: 'Walk around the classroom for perimeter, cover a desk with paper squares for area. Draw both.' },
    integer: { en: 'Makes sign mistakes with negative numbers.', ml: 'ന്യൂനസംഖ്യകളിൽ ചിഹ്നം തെറ്റുന്നു.', fix: 'Use a number line with 0 in the middle, and a lift that goes up and below the ground floor.' },
    ratio: { en: 'Is not sure how to share in a ratio.', ml: 'അംശബന്ധത്തിൽ പങ്കിടുന്നത് ഉറച്ചിട്ടില്ല.', fix: 'Add the parts first (2 + 3 = 5), find one part, then multiply. Act it out with coins.' },
    equation: { en: 'Undoes the steps of an equation in the wrong order.', ml: 'സമവാക്യത്തിൽ ക്രിയകൾ തെറ്റായ ക്രമത്തിൽ മാറ്റുന്നു.', fix: 'Use a balance picture: whatever you do to one side, do to the other. Undo + before ×.' },
    power: { en: 'Multiplies the base by the power instead of repeating it.', ml: 'കൃതിയെ ആവർത്തിച്ച് ഗുണിക്കുന്നതിനു പകരം ഒറ്റത്തവണ ഗുണിക്കുന്നു.', fix: 'Write powers out in full: 2⁵ = 2 × 2 × 2 × 2 × 2. Count the factors.' },
    pythag: { en: 'Does not yet know the rule for right-angled triangles.', ml: 'മട്ടത്രികോണത്തിന്റെ നിയമം ഉറച്ചിട്ടില്ല.', fix: 'Draw squares on the three sides on graph paper and count them. Learn 3-4-5 and 6-8-10.' },
    angles: { en: 'Does not use the angle sum of a triangle (180°).', ml: 'ത്രികോണത്തിലെ കോണുകളുടെ തുക 180° എന്നത് ഉപയോഗിക്കുന്നില്ല.', fix: 'Tear the three corners of a paper triangle and put them in a line: they make a straight angle.' }
  });

  /* What to teach next, for steps 6 to 8 (same shape as plans.js) */
  LC.plan.ml.push(
    { goal: 'Use opposites, synonyms, plurals and correct spelling of class-level words', day: ['5 min: five new words with meaning and opposite', '10 min: word table: one word in every form', '5 min: dictation of 5 hard words'], use: 'Malayalam textbook word lists; word diary', check: '10 mixed word questions, 8 correct',
      home: ['Ask the child for one new word from today, with its meaning and opposite.', 'ഇന്ന് പഠിച്ച ഒരു പുതിയ വാക്കും അതിന്റെ അർത്ഥവും വിപരീതവും ചോദിക്കൂ.'] },
    { goal: 'Read a long passage alone and explain the main idea and the reasons', day: ['5 min: read the title and guess', '10 min: silent reading, then a one-sentence summary', '5 min: one “why” and one “what is the lesson” question'], use: 'Newspaper children’s page; class library; textbook lessons', check: 'Reads a 200-word passage and answers 4 of 5 questions',
      home: ['Read one news item together and ask the child to say it in one sentence.', 'ഒരു വാർത്ത ഒരുമിച്ച് വായിച്ച് ഒറ്റവാക്യത്തിൽ പറയാൻ പറയൂ.'] },
    { goal: 'Explain proverbs and idioms, and write grammatically correct sentences', day: ['5 min: one proverb with a real situation', '10 min: correct five wrong sentences', '5 min: write a short paragraph using today’s idiom'], use: 'Proverb cards; error-spotting sheets', check: 'Explains 4 of 5 proverbs and corrects 4 of 5 sentences',
      home: ['Use one proverb at home this week and ask the child when it fits.', 'ഈ ആഴ്ച വീട്ടിൽ ഒരു പഴഞ്ചൊല്ല് ഉപയോഗിക്കൂ. അത് എപ്പോൾ ചേരുമെന്ന് കുട്ടിയോട് ചോദിക്കൂ.'] });
  LC.plan.en.push(
    { goal: 'Use tenses, prepositions and common word meanings correctly', day: ['5 min: yesterday, today, tomorrow sentences', '10 min: gap-fill with tenses and prepositions', '5 min: five words with meaning and opposite'], use: 'Grammar workbook; word diary', check: '10 gap-fills, 8 correct',
      home: ['Ask the child to tell you three things they did yesterday, in English.', 'ഇന്നലെ ചെയ്ത മൂന്നു കാര്യങ്ങൾ ഇംഗ്ലീഷിൽ പറയാൻ പറയൂ.'] },
    { goal: 'Read a long passage and explain the main idea, reasons and new words', day: ['5 min: predict from the title', '10 min: silent reading with a pencil to mark new words', '5 min: summary in one sentence and one “why” question'], use: 'Graded readers; English newspaper for students', check: 'Reads 250 words and answers 4 of 5 questions',
      home: ['Let the child read one English news item and tell you what it says.', 'ഒരു ഇംഗ്ലീഷ് വാർത്ത വായിച്ച് അതിൽ എന്താണെന്ന് പറഞ്ഞുതരാൻ പറയൂ.'] },
    { goal: 'Use passive voice, reported speech and idioms; correct grammar errors', day: ['5 min: one idiom with a situation', '10 min: change five sentences (active to passive, direct to reported)', '5 min: find and fix three errors'], use: 'Grammar workbook; idiom cards', check: '10 mixed sentences, 8 correct',
      home: ['Ask the child to report what you said today: “Amma said that…”.', 'ഇന്ന് നിങ്ങൾ പറഞ്ഞ ഒരു കാര്യം “Amma said that…” എന്ന് തുടങ്ങി പറയാൻ പറയൂ.'] });
  LC.plan.hi.push(
    { goal: 'Know विलोम, पर्यायवाची, लिंग and वचन of common words', day: ['5 min: five words with opposites', '10 min: word table: gender and plural', '5 min: dictation of 5 words'], use: 'Hindi textbook word lists; word cards', check: '10 mixed word questions, 8 correct',
      home: ['Ask the child to say the opposite of five Hindi words.', 'അഞ്ച് ഹിന്ദി വാക്കുകളുടെ വിപരീതം പറയാൻ പറയൂ.'] },
    { goal: 'Read a long Hindi passage and explain it', day: ['5 min: picture talk and new words', '10 min: silent reading, then retell in Malayalam or Hindi', '5 min: one क्यों and one सीख question'], use: 'Hindi readers; children’s magazines', check: 'Reads a 150-word passage and answers 4 of 5 questions',
      home: ['Let the child read a short Hindi passage to you and explain it in Malayalam.', 'ഒരു ചെറിയ ഹിന്ദി ഭാഗം വായിച്ച് മലയാളത്തിൽ വിശദീകരിക്കാൻ പറയൂ.'] },
    { goal: 'Use मुहावरे, ने with past tense, and change tenses correctly', day: ['5 min: one मुहावरा with a situation', '10 min: change five sentences into another tense', '5 min: fix three wrong sentences with ने'], use: 'मुहावरा cards; grammar workbook', check: '10 mixed sentences, 8 correct',
      home: ['Ask the child to use one Hindi मुहावरा in a sentence.', 'ഒരു ഹിന്ദി ശൈലി വാക്യത്തിൽ ഉപയോഗിക്കാൻ പറയൂ.'] });
  LC.plan.ma.push(
    { goal: 'Find fractions of amounts, compare fractions, and calculate with decimals', day: ['5 min: fraction of a number with real objects', '10 min: decimals with money and a metre scale', '5 min: order 5 fractions and decimals'], use: 'Fraction strips; play money; metre scale', check: '10 mixed questions, 8 correct',
      home: ['Ask: half of ₹80, a quarter of ₹80, three quarters of ₹80?', '80 രൂപയുടെ പകുതി, നാലിലൊന്ന്, നാലിൽ മൂന്ന് എത്ര എന്ന് ചോദിക്കൂ.'] },
    { goal: 'Use percent, ratio, area and negative numbers', day: ['5 min: 10%, 25% and 50% of a price', '10 min: area and perimeter on squared paper', '5 min: number line with negatives'], use: 'Squared paper; shop discount cards; number line', check: '10 mixed problems, 8 correct',
      home: ['Look at a discount board in a shop and ask the new price.', 'കടയിലെ കിഴിവ് ബോർഡ് നോക്കി പുതിയ വില എത്രയെന്ന് ചോദിക്കൂ.'] },
    { goal: 'Solve equations, use powers, interest and geometry rules', day: ['5 min: two quick equations with a balance picture', '10 min: one interest or discount problem, one geometry problem', '5 min: explain the method to a partner'], use: 'Balance pictures; formula chart; graph paper', check: '10 mixed problems, 8 correct, with working shown',
      home: ['Ask the child to explain how they solved one problem, step by step.', 'ഒരു കണക്ക് ചെയ്ത രീതി ഘട്ടംഘട്ടമായി വിശദീകരിക്കാൻ പറയൂ.'] });
  LC.planDone.ml = 'Ready for class 10 Malayalam. Work on essays, literary appreciation and longer compositions.';
  LC.planDone.en = 'Ready for class 10 English. Work on essays, letters, debates and literature.';
  LC.planDone.hi = 'Ready for higher-class Hindi. Work on essays, letters and literature.';
  LC.planDone.ma = 'Ready for class 10 maths. Move to quadratic equations, trigonometry and statistics.';
})();
