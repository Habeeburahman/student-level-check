/* SETTINGS YOU CAN CHANGE
   Edit the text between the quotes, save, and reload the page. */
(function () {
  const LC = (window.LC = window.LC || {});
  LC.config = {
    // Shown at the top of every page and on the printed report. Leave empty to show no name at all.
    agencyName: '',            // for example: 'Bright Path Education'
    agencyPhone: '',           // for example: '+91 98765 43210' (shown on the report)

    // Paste the web address you get from google-sheet/SETUP.md to collect every result in one Google Sheet.
    // Leave it empty and results stay on the device where the check was taken.
    sheetUrl: '',

    /* Which step a child in each class is normally expected to have reached (0 to 8).
       Steps 1-5 are reading and number basics; 6-8 are grammar, long passages, idioms, fractions, percent and algebra.
       The report compares a child with this table to suggest "class ready", "some support" or "remedial".
       It also decides where older children START the check: three steps below this number.
       These are starting values for Kerala schools. Ask your teachers to adjust them. */
    expected: {
      //        class: 1  2  3  4  5  6  7  8  9 10
      ml: [0, 1, 3, 4, 5, 5, 6, 6, 7, 8, 8],
      en: [0, 1, 2, 3, 4, 5, 5, 6, 7, 7, 8],
      hi: [0, 0, 0, 0, 1, 2, 3, 4, 5, 6, 6],
      ma: [0, 1, 2, 3, 4, 5, 5, 6, 7, 8, 8]
    },

    /* Class groups. Each group gets its own look and pictures on the question screens.
       'little' children always start from step 1; the others start near their class level. */
    bands: [
      { upTo: 3, look: 'little' },   // class 1-3: big cartoon pictures, bright colours
      { upTo: 7, look: 'middle' },   // class 4-7: school-age pictures, calmer colours
      { upTo: 10, look: 'senior' }   // class 8-10: teenage pictures, clean exam-like screens
    ],
    startLanguage: 'ml'        // the language a new phone opens in: 'ml' or 'en'
  };
})();
