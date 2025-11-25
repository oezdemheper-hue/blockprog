var LernProg = window.LernProg || (window.LernProg = {});

LernProg.i18n = {
  currentLanguage: 'de',
  
  translations: {
    de: {
      appTitle: 'blogProg',
      appSubtitle: 'Baue klassische Programmierstrukturen durch Lego-artige Blöcke zusammen.',
      blocks: 'Bausteine',
      workspace: 'Programmfläche',
      resetAll: 'Alles löschen',
      runProgram: 'Programm ausführen',
      step: 'Schritt',
      fastMode: 'Schnellmodus',
      speed: 'Tempo',
      exportJSON: 'Export JSON',
      importJSON: 'Import JSON',
      codePreview: 'Generierter Code',
      output: 'Ausgabe',
      outputEmpty: '# Noch nichts ausgeführt.',
      canvas: 'Zeichenfläche',
      clearCanvas: 'Canvas leeren',
      register: 'Variablenregister',
      noSteps: 'Noch keine Schritte ausgeführt.',
      noVariables: 'Keine Variablen aktiv.',
      noBlocks: '# Noch keine Blöcke platziert.',
      ready: 'Bereit',
      previewEmpty: '# Baue einige Blöcke – die Vorschau erscheint hier.',
      buildingBlocks: 'Bausteine',
      actions: 'Aktionen',
      actionsDesc: 'Ausgaben, Variablen und Kommentare',
      conditions: 'Bedingungen',
      conditionsDesc: 'If/Else und Prüfungen',
      loops: 'Schleifen',
      loopsDesc: 'Repeat, For-Range, While',
      functions: 'Funktionen',
      functionsDesc: 'Funktionsdefinitionen und Aufrufe',
      data: 'Datenstrukturen',
      dataDesc: 'Arrays und Dictionaries',
      visual: 'Visualisierung',
      visualDesc: 'Canvas-Operationen',
      examples: 'Beispiele',
      selectExample: 'Beispiel wählen',
      uploadFile: 'Datei hochladen',
      examplesModalTitle: 'Beispiele laden',
      examplesLoadingError: 'Beispiele konnten nicht geladen werden',
      noExamples: 'Keine Beispiele verfügbar',
      uploadOwn: 'Eigene Datei hochladen',
    },
    en: {
      appTitle: 'blogProg',
      appSubtitle: 'Build classic programming structures with Lego-like blocks.',
      blocks: 'Blocks',
      workspace: 'Program Area',
      resetAll: 'Clear All',
      runProgram: 'Run Program',
      step: 'Step',
      fastMode: 'Fast Mode',
      speed: 'Speed',
      exportJSON: 'Export JSON',
      importJSON: 'Import JSON',
      codePreview: 'Generated Code',
      output: 'Output',
      outputEmpty: '# Nothing executed yet.',
      canvas: 'Canvas',
      clearCanvas: 'Clear Canvas',
      register: 'Variable Register',
      noSteps: 'No steps executed yet.',
      noVariables: 'No active variables.',
      noBlocks: '# No blocks placed yet.',
      ready: 'Ready',
      previewEmpty: '# Build some blocks – the preview will appear here.',
      buildingBlocks: 'Building Blocks',
      actions: 'Actions',
      actionsDesc: 'Output, variables and comments',
      conditions: 'Conditions',
      conditionsDesc: 'If/Else and comparisons',
      loops: 'Loops',
      loopsDesc: 'Repeat, For-Range, While',
      functions: 'Functions',
      functionsDesc: 'Function definitions and calls',
      data: 'Data Structures',
      dataDesc: 'Arrays and dictionaries',
      visual: 'Visualization',
      visualDesc: 'Canvas operations',
      examples: 'Examples',
      selectExample: 'Select Example',
      uploadFile: 'Upload File',
      examplesModalTitle: 'Load Example',
      examplesLoadingError: 'Failed to load examples',
      noExamples: 'No examples available',
      uploadOwn: 'Upload Your Own File',
    }
  },

  setLanguage(lang) {
    if (this.translations[lang]) {
      this.currentLanguage = lang;
      localStorage.setItem('blogprog-language', lang);
      document.documentElement.lang = lang;
    }
  },

  getLanguage() {
    return this.currentLanguage;
  },

  t(key) {
    const translations = this.translations[this.currentLanguage];
    return translations && translations[key] ? translations[key] : key;
  },

  initSavedLanguage() {
    const saved = localStorage.getItem('blogprog-language');
    if (saved && this.translations[saved]) {
      this.setLanguage(saved);
    }
  }
};

LernProg.i18n.initSavedLanguage();
