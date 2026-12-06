(() => {
  'use strict';

  /* -------------------------------------------------------------
   * Data: Hero Checker
   * ----------------------------------------------------------- */
  const HERO_SAMPLES = [
    {
      sender: 'Аружан, сынып чаты',
      time: '14:15',
      message: '«Ертеңгі презентацияңда даусың сәл қобалжыды, бірақ слайдтарың бәрінен мықты шықты. Келесі жолы бірге дайындалайық!»',
      isBullying: false,
      verdictTitle: 'Бұл достық қолдау, кибербуллинг емес',
      verdictDesc: 'Адамның қадір-қасиетін түсірмейді, қайталанатын қысым жоқ және көмектесу ниеті байқалады.'
    },
    {
      sender: 'Белгісіз аккаунттар тобы',
      time: '21:40',
      message: '«Бүгін де бұрышта жалғыз отырдың ба? Ертең мектепке келмей-ақ қойшы, бәрібір ешкім сенімен сөйлеспейді.»',
      isBullying: true,
      verdictTitle: 'Бұл кибербуллинг: қайталанатын мазақ және шеттету',
      verdictDesc: 'Қорлайтын сөздер жүйелі жазылып, адамды топтан оқшаулауға бағытталған. Жауап бермей, дәлел сақтау керек.'
    },
    {
      sender: 'Бөгде чат хабарламасы',
      time: '22:08',
      message: '«Сенің сәтсіз видеоң менде сақтаулы. Айтқанымды орындамасаң, ертең бүкіл мектепке таратамын.»',
      isBullying: true,
      verdictTitle: 'Бұл қауіпті кибербуллинг және бопсалау',
      verdictDesc: 'Бопсалауға ешқашан көнбеу керек. Скриншот жасап, дереу ата-анаңа және полицияның 102 желісіне хабарла.'
    }
  ];

  /* -------------------------------------------------------------
   * Data: 6 Types of Cyberbullying
   * ----------------------------------------------------------- */
  const CYBER_TYPES = [
    {
      title: 'Қорлау және мазақтау',
      platform: 'Сынып тобы',
      time: '16:40',
      author: '@anon_user77',
      quote: '«Сенің суретіңе қарауға болмайды, топтан өзің шығып кетсейші, бәрі сенен шаршады.»',
      definition: 'Жеке чаттарда, пікірлерде немесе топтық арналарда адамның сырт келбетін, сөйлеуін, отбасын не қабілетін жүйелі түрде кемсіту.',
      signs: [
        'Балағат, кекесін немесе қорлайтын эмодзилер қайталанып жіберіледі.',
        'Тұтас топ алдында ұялтатын пікірлер мен мемдер таратылады.',
        '«Тек әзіл ғой» деген сылтаумен жүйелі қысым жалғасады.'
      ],
      immediate: 'Ашумен жауап жазбай, хабарламаны скриншотқа түсіріп ал. Қолданушыны бұғаттап, чат әкімшісіне немесе сенімді ересекке хабарла.'
    },
    {
      title: 'Жеке деректі жариялау',
      platform: 'Ашық арна',
      time: '18:12',
      author: '@insider_channel',
      quote: '«Мына нөмірге хабарласыңдар: +7 701... Тұратын көшесі де осында жазылған.»',
      definition: 'Адамның келісімінсіз телефон нөмірін, үй мекенжайын, ЖСН немесе жеке хат-хабарларын көпшілікке жария ету (доксинг).',
      signs: [
        'Жеке сөйлесулердің скриншоттары ашық чаттарға шығарылады.',
        'Үй мекенжайы, телефон нөмірі немесе ата-анасының дерегі таралады.',
        'Бейтаныс адамдардан кенет қоңыраулар мен спам келе бастайды.'
      ],
      immediate: 'Жазбаның сілтемесі мен скриншотын сақта, платформа әкімшілігіне «Жеке деректі жариялау» шағымын жібер және дереу ата-анаңа айт.'
    },
    {
      title: 'Жалған парақша',
      platform: 'Әлеуметтік желі',
      time: '19:05',
      author: '@real_aigerim_fake',
      quote: '«Бұл менің жаңа парақшам, барлық сыныптастарым туралы шындықты жазамын.»',
      definition: 'Басқа адамның атымен және фотосымен жалған аккаунт ашып, оның атынан жалған ақпарат тарату немесе абыройына нұқсан келтіру.',
      signs: [
        'Сенің атыңнан және суретіңмен бейтаныс профиль пайда болады.',
        'Сол парақшадан достарыңа өрескел хабарламалар жіберіледі.',
        'Жалған пікірлер арқылы сені өзгелермен шағыстыру әрекеті байқалады.'
      ],
      immediate: 'Достарыңа ресми парақшаң арқылы ескерт, жалған профильге «Менің атымды иемдену» бабымен шағым жібер және мектеп әкімшілігіне хабарла.'
    },
    {
      title: 'Шеттету және бойкот',
      platform: 'Жоба чаты',
      time: '15:25',
      author: '@group_admin',
      quote: '«Оны жаңа топқа қоспаңдар, ойынға да кіргізбейміз, солай келістік қой.»',
      definition: 'Бір оқушыны сынып чаттарынан, ортақ онлайн ойындардан немесе топтық талқылаулардан әдейі шығарып тастау және өзгелерді де сөйлеспеуге үгіттеу.',
      signs: [
        'Сен жоқ бөлек топ ашылып, ортақ тапсырмалар әдейі жасырылады.',
        'Онлайн ойындарда топтан себепсіз шығарып жібереді.',
        'Өзге оқушыларға сені қолдамау туралы қысым жасалады.'
      ],
      immediate: 'Жалғыз қалма. Жағдайды сынып жетекшісіне немесе мектеп психологына айтып, ашық талқылау сұра.'
    },
    {
      title: 'Үздіксіз аңду',
      platform: 'Жеке хабарламалар',
      time: '23:54',
      author: '@ghost_watch',
      quote: '«Жаңа ғана дүкеннен шыққаныңды көрдім. Неге маған жауап жазбай жатырсың?»',
      definition: 'Қоқан-лоққы көрсетіп, геолокациясын бақылап, күндіз-түні тынымсыз хабарлама жазу арқылы үрей тудыру (киберсталкинг).',
      signs: [
        'Бұғаттасаң да жаңа аккаунттар ашып, қайта жаза береді.',
        'Қай жерде жүргеніңді аңдып, мекенжайыңды еске салады.',
        'Қорқытатын немесе уәде талап ететін хабарламалар түнде келеді.'
      ],
      immediate: 'Барлық парақшада геолокацияны өшір, хабарламаларды сақтап қой, ата-анаңмен бірге 102 полиция желісіне өтініш бер.'
    },
    {
      title: 'Скриншотпен бопсалау',
      platform: 'Мессенджер',
      time: '20:30',
      author: '@unknown_19',
      quote: '«Шотқа ақша аудармасаң немесе айтқанымды істемесең, жеке суреттеріңді жариялаймын.»',
      definition: 'Жеке фотосуреттерді, бейнежазбаларды немесе хаттарды таратып жіберемін деп қорқытып, ақша не басқа әрекет талап ету.',
      signs: [
        'Талабын орындамасаң, «барлығына жіберемін» деген ультиматум қояды.',
        'Тез шешім қабылдауға асықтырып, ешкімге айтпауды бұйырады.',
        'Бір рет орындаған соң жаңа талаптар қоя бастайды.'
      ],
      immediate: 'Бірде-бір талабын орындама және ақша аударма. Барлық дәлелді сақтап, дереу ата-анаңа және 102, 111 желілеріне хабарла.'
    }
  ];

  /* -------------------------------------------------------------
   * Data: 5 Realistic Scenarios
   * ----------------------------------------------------------- */
  const SCENARIOS = [
    {
      title: 'Сынып чатындағы мазақтау',
      text: 'Сынып чатында екі оқушы сенің фотоңды өңдеп, күлкілі мем жасап таратты. Басқалары күлкі эмодзиін басып жатыр.',
      options: [
        {
          label: 'Ашуланып, олардың да ескі суреттерін чатқа салу',
          isCorrect: false,
          feedback: 'Қарсы шабуыл жағдайды ушықтырады және сенің өзіңді ереже бұзушы ретінде көрсетеді.'
        },
        {
          label: 'Жауап жазбай, скриншот сақтау және сынып жетекшісі мен ата-анаға көрсету',
          isCorrect: true,
          feedback: 'Дұрыс шешім. Дәлел сақтау және ересектерді тарту қысымды заңды түрде тоқтатады.'
        },
        {
          label: 'Үнсіз шыдап, ештеңе болмағандай чаттан шығып кету',
          isCorrect: false,
          feedback: 'Дәлел сақталмаса, суреттер басқа чаттарда таралуы жалғасуы мүмкін.'
        }
      ]
    },
    {
      title: 'TikTok пікіріндегі шабуыл',
      text: 'Сен мектеп жобасы туралы видео салдың. Астына бейтаныс аккаунттар сенің даусың мен келбетіңді келемеждеп 10 пікір жазып кетті.',
      options: [
        {
          label: 'Әр пікірдің астына барып дәлелдеп ұрысу',
          isCorrect: false,
          feedback: 'Троллдармен айтысу алгоритмді күшейтіп, видео астындағы шуды көбейтеді.'
        },
        {
          label: 'Жағымсыз пікірлерді скриншоттап, авторларды бұғаттау және пікір сүзгісін қосу',
          isCorrect: true,
          feedback: 'Дұрыс. Парақша бақылауын өз қолыңда ұстап, спам мен қорлауды бірден шектедің.'
        },
        {
          label: 'Аккаунтты мүлдем өшіріп, бұдан былай ешқандай жоба жарияламау',
          isCorrect: false,
          feedback: 'Жобадан бас тартудың орнына, қауіпсіздік баптауларын қолданған дұрыс.'
        }
      ]
    },
    {
      title: 'Онлайн ойындағы қысым',
      text: 'Ойын кезінде топтағы ойыншылар қателік үшін сені дауыстық чатта балағаттап, «бүгін түнде кім екеніңді тауып аламыз» деп қорқытты.',
      options: [
        {
          label: 'Ойынды тоқтатып, чатты жазу, ойыншыларға шағымдану және ата-анаға айту',
          isCorrect: true,
          feedback: 'Дұрыс. Қорқыту сөздері байқалғанда дереу дәлел сақтап, ересекке хабарлау қауіпсіздікті сақтайды.'
        },
        {
          label: 'Кім мықты екенін дәлелдеу үшін мекенжайыңды жазып жіберу',
          isCorrect: false,
          feedback: 'Жеке мекенжайды бейтаныс ойыншыларға беру өте қауіпті.'
        },
        {
          label: 'Келесі ойында олардан да қатты балағат сөздер айту',
          isCorrect: false,
          feedback: 'Агрессияға агрессиямен жауап беру дауды өршітеді, әрі сенің аккаунтың бұғатталуы мүмкін.'
        }
      ]
    },
    {
      title: 'Рұқсатсыз түсірілген фото',
      text: 'Үзіліс кезінде досың сенің сәтсіз түскен фотоңды сынып чатына салып, бәріне таратып жіберді. Сенің көңіл-күйің түсіп қалды.',
      options: [
        {
          label: 'Оның да ұйықтап қалған суретін жариялап кек алу',
          isCorrect: false,
          feedback: 'Кек алу достықты да бұзады, кибербуллинг шеңберін де жалғастырады.'
        },
        {
          label: 'Досыңа суретті өшіруді нақты сұрау, ал бас тартса скриншот жасап мұғалімге айту',
          isCorrect: true,
          feedback: 'Дұрыс. Жеке шекараны анық білдіріп, қажет болса үлкендердің көмегіне жүгінген жөн.'
        },
        {
          label: 'Досың ренжіп қалмасын деп үндемей күле салу',
          isCorrect: false,
          feedback: 'Шекараңды қорғамасаң, мұндай әрекеттер қайталана беруі мүмкін.'
        }
      ]
    },
    {
      title: 'Бейтаныс адамның хабарламасы',
      text: 'Бейтаныс аккаунт саған сыныптасың туралы өтірік өсек жазылған сурет жіберіп, «осыны өз сторисіңе сал» деп сұрады.',
      options: [
        {
          label: 'Қызық көріп, сториске салып жіберу',
          isCorrect: false,
          feedback: 'Жалған ақпаратты бөлісу сені де қысым жасауға қатысушы етеді.'
        },
        {
          label: 'Таратпау, аккаунтты бұғаттап шағымдану және сыныптасың мен ересектерге ескерту',
          isCorrect: true,
          feedback: 'Өте дұрыс. Өсекті тоқтату арқылы басқа оқушыны қорғап қалдың.'
        },
        {
          label: 'Сыныптасыңа көрсетпей, басқа 2 досыңа ғана жіберіп қою',
          isCorrect: false,
          feedback: 'Екі адамға жіберу де суреттің ары қарай бақылаусыз таралуына жол ашады.'
        }
      ]
    }
  ];

  /* -------------------------------------------------------------
   * Data: 7-Question Quiz
   * ----------------------------------------------------------- */
  const QUIZ_QUESTIONS = [
    {
      question: 'Кибербуллингті достық әзілден қандай негізгі белгі ажыратады?',
      options: [
        'Екі жаққа да көңілді болуы',
        'Жүйелі қайталануы, зиян келтіру ниеті және күш теңсіздігі',
        'Тек кешкі уақытта жазылуы'
      ],
      correctIndex: 1,
      explanation: 'Достық әзіл ешкімді кемсітпейді, ал кибербуллинг қайталанатын қысым мен реніш әкеледі.'
    },
    {
      question: 'Қорлайтын хабарлама келгенде ең бірінші не істеу маңызды?',
      options: [
        'Дереу чатты толық өшіріп тастау',
        'Ашумен жауап жазу',
        'Жауап қайтармай, күні мен аккаунты көрінетін скриншот сақтау'
      ],
      correctIndex: 2,
      explanation: 'Чатты өшірсең дәлел жоғалады. Алдымен скриншот сақтап алу қажет.'
    },
    {
      question: 'Біреудің үй мекенжайы мен телефон нөмірін рұқсатсыз жариялау қалай аталады?',
      options: [
        'Доксинг',
        'Фейк',
        'Репост'
      ],
      correctIndex: 0,
      explanation: 'Доксинг жеке деректі жария ету арқылы адамға нақты қауіп төндіретін кибербуллинг түрі.'
    },
    {
      question: 'Скриншотпен немесе фотомен бопсалау басталса, не істеуге болмайды?',
      options: [
        'Ата-анаға айтуға',
        'Бопсалаушының талабын орындауға және ақша жіберуге',
        'Полицияға хабарласуға'
      ],
      correctIndex: 1,
      explanation: 'Талапты бір рет орындау қысымды тоқтатпайды, қайта жаңа бопсалауға жол ашады.'
    },
    {
      question: 'Қазақстанда балалар мен отбасы құқығын қорғайтын тәулік бойы жұмыс істейтін бірыңғай тегін нөмір қайсы?',
      options: [
        '111',
        '109',
        '1414'
      ],
      correctIndex: 0,
      explanation: '111 байланыс орталығы тәулік бойы тегін және құпия көмек көрсетеді.'
    },
    {
      question: 'Сынып чатында өзге оқушыны мазақтап жатқанда куәгер ретіндегі дұрыс әрекет қандай?',
      options: [
        'Қызық көріп, күліп отыру',
        'Мазақты қолдамай, зардап шегушіге қолдау білдіріп, ересекке хабарлау',
        'Ешкімге айтпай бақылап отыру'
      ],
      correctIndex: 1,
      explanation: 'Куәгердің қолдауы мен ересекке хабарлауы кибербуллингті ең жылдам тоқтататын фактор.'
    },
    {
      question: 'Аккаунтты бөгде адамдардан қорғаудың ең тиімді техникалық тәсілі қайсы?',
      options: [
        'Құпиясөзді жақын достарға жазып беру',
        'Барлық жерге туған күніңді құпиясөз етіп қою',
        'Екі факторлы қорғанысты (2FA) қосып, профильді жеке күйге ауыстыру'
      ],
      correctIndex: 2,
      explanation: 'Екі факторлы қорғаныс пен жеке профиль бөгде адамдардың аккаунтыңа кіруіне тосқауыл болады.'
    }
  ];

  /* -------------------------------------------------------------
   * Header Scroll & Mobile Menu
   * ----------------------------------------------------------- */
  const header = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  function updateHeaderScroll() {
    if (window.scrollY > 36) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  updateHeaderScroll();

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  /* -------------------------------------------------------------
   * Hero Interactive Checker
   * ----------------------------------------------------------- */
  const heroTabs = document.querySelectorAll('[data-hero-tab]');
  const heroPanel = document.getElementById('hero-panel');
  const heroSender = document.getElementById('hero-sender');
  const heroTime = document.getElementById('hero-time');
  const heroMessage = document.getElementById('hero-message');
  const heroVerdictBox = document.getElementById('hero-verdict-box');
  const heroVerdictTitle = document.getElementById('hero-verdict-title');
  const heroVerdictDesc = document.getElementById('hero-verdict-desc');

  function setHeroSample(index) {
    const item = HERO_SAMPLES[index];
    if (!item) return;

    heroTabs.forEach((tab, idx) => {
      const active = idx === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    heroPanel.setAttribute('aria-labelledby', `hero-tab-${index}`);
    heroSender.textContent = item.sender;
    heroTime.textContent = item.time;
    heroMessage.textContent = item.message;
    heroVerdictTitle.textContent = item.verdictTitle;
    heroVerdictDesc.textContent = item.verdictDesc;
    heroVerdictBox.classList.toggle('is-alert', item.isBullying);
    heroVerdictBox.classList.toggle('is-safe', !item.isBullying);
  }

  heroTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setHeroSample(Number(tab.dataset.heroTab));
    });
  });

  /* -------------------------------------------------------------
   * Section 1: Types Tablist
   * ----------------------------------------------------------- */
  const typeTabs = document.querySelectorAll('.type-tab');
  const typePlatform = document.getElementById('type-platform');
  const typeTime = document.getElementById('type-time');
  const typeAuthor = document.getElementById('type-author');
  const typeQuote = document.getElementById('type-quote');
  const typeImmediate = document.getElementById('type-immediate');
  const typeTitle = document.getElementById('type-title');
  const typeDefinition = document.getElementById('type-definition');
  const typeSigns = document.getElementById('type-signs');

  function setCyberType(index) {
    const item = CYBER_TYPES[index];
    if (!item) return;

    typeTabs.forEach((tab, idx) => {
      const active = idx === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    typePlatform.textContent = item.platform;
    typeTime.textContent = item.time;
    typeAuthor.textContent = item.author;
    typeQuote.textContent = item.quote;
    typeImmediate.textContent = item.immediate;
    typeTitle.textContent = item.title;
    typeDefinition.textContent = item.definition;

    typeSigns.innerHTML = '';
    item.signs.forEach((sign) => {
      const li = document.createElement('li');
      li.textContent = sign;
      typeSigns.appendChild(li);
    });
  }

  typeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setCyberType(Number(tab.dataset.typeIndex));
    });
  });

  /* -------------------------------------------------------------
   * Section 2: Interactive Scenarios
   * ----------------------------------------------------------- */
  const scenarioWorkbench = document.getElementById('scenario-workbench');
  const scenarioSummary = document.getElementById('scenario-summary');
  const scenarioCounter = document.getElementById('scenario-counter');
  const scenarioScoreReadout = document.getElementById('scenario-score-readout');
  const scenarioTitle = document.getElementById('scenario-title');
  const scenarioText = document.getElementById('scenario-text');
  const scenarioOptions = document.getElementById('scenario-options');
  const scenarioFeedback = document.getElementById('scenario-feedback');
  const scenarioFeedbackHeading = document.getElementById('scenario-feedback-heading');
  const scenarioFeedbackText = document.getElementById('scenario-feedback-text');
  const scenarioNext = document.getElementById('scenario-next');
  const scenarioSummaryTitle = document.getElementById('scenario-summary-title');
  const scenarioSummaryText = document.getElementById('scenario-summary-text');
  const scenarioRestart = document.getElementById('scenario-restart');

  let scenarioIdx = 0;
  let scenarioScore = 0;

  function renderScenario() {
    const current = SCENARIOS[scenarioIdx];
    scenarioWorkbench.hidden = false;
    scenarioSummary.hidden = true;

    scenarioCounter.textContent = `${scenarioIdx + 1} / ${SCENARIOS.length}`;
    scenarioScoreReadout.textContent = `Дұрыс шешім: ${scenarioScore}`;
    scenarioTitle.textContent = current.title;
    scenarioText.textContent = current.text;

    scenarioFeedback.hidden = true;
    scenarioNext.disabled = true;
    scenarioNext.textContent = scenarioIdx === SCENARIOS.length - 1 ? 'Нәтижені көру' : 'Келесі жағдай';

    scenarioOptions.innerHTML = '';
    current.options.forEach((opt, optIdx) => {
      const label = document.createElement('label');
      label.className = 'choice-option';

      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'scenario-choice';
      input.value = String(optIdx);

      const span = document.createElement('span');
      span.textContent = opt.label;

      label.appendChild(input);
      label.appendChild(span);
      scenarioOptions.appendChild(label);

      input.addEventListener('change', () => {
        const allLabels = scenarioOptions.querySelectorAll('.choice-option');
        const allInputs = scenarioOptions.querySelectorAll('input');
        allInputs.forEach((el) => {
          el.disabled = true;
        });
        allLabels.forEach((el, idx) => {
          el.classList.add('is-disabled');
          if (current.options[idx].isCorrect) {
            el.classList.add('is-correct');
          } else if (idx === optIdx) {
            el.classList.add('is-wrong');
          }
        });

        if (opt.isCorrect) {
          scenarioScore += 1;
          scenarioScoreReadout.textContent = `Дұрыс шешім: ${scenarioScore}`;
          scenarioFeedback.classList.remove('is-warning');
          scenarioFeedbackHeading.textContent = 'Қауіпсіз шешім таңдалды';
        } else {
          scenarioFeedback.classList.add('is-warning');
          scenarioFeedbackHeading.textContent = 'Бұл нұсқа қауіп төндіруі мүмкін';
        }

        scenarioFeedbackText.textContent = opt.feedback;
        scenarioFeedback.hidden = false;
        scenarioNext.disabled = false;
      });
    });
  }

  scenarioNext.addEventListener('click', () => {
    if (scenarioIdx < SCENARIOS.length - 1) {
      scenarioIdx += 1;
      renderScenario();
    } else {
      scenarioWorkbench.hidden = true;
      scenarioSummary.hidden = false;
      scenarioSummaryTitle.textContent = `Нәтиже: ${SCENARIOS.length} жағдайдың ${scenarioScore} нұсқасы дұрыс`;
      scenarioSummaryText.textContent =
        scenarioScore >= 4
          ? 'Керемет дайындық. Сен желідегі қысымға сабырмен қарап, дәлел сақтау мен көмек сұрау тәртібін жақсы білесің.'
          : 'Тәжірибеңді күшейту үшін қорғанудың 5 қадамын қайта қарап шық. Ең бастысы, агрессормен дауласпай дәлел сақтау және ересекке айту.';
    }
  });

  scenarioRestart.addEventListener('click', () => {
    scenarioIdx = 0;
    scenarioScore = 0;
    renderScenario();
  });

  renderScenario();

  /* -------------------------------------------------------------
   * Section 3: Personal Safety Audit
   * ----------------------------------------------------------- */
  const auditCheckboxes = document.querySelectorAll('.audit-checkbox');
  const auditScoreEl = document.getElementById('audit-score');
  const auditBar = document.getElementById('audit-bar');
  const auditBarFill = document.getElementById('audit-bar-fill');
  const auditFeedback = document.getElementById('audit-feedback');

  function updateAudit() {
    const total = auditCheckboxes.length;
    const checked = Array.from(auditCheckboxes).filter((box) => box.checked).length;
    const pct = Math.round((checked / total) * 100);

    auditScoreEl.textContent = `${pct}%`;
    auditBar.setAttribute('aria-valuenow', String(pct));
    auditBarFill.style.width = `${pct}%`;

    if (pct === 100) {
      auditBarFill.style.backgroundColor = 'var(--safe)';
      auditFeedback.textContent = 'Өте жақсы: сенің аккаунттарың жоғары деңгейде қорғалған.';
    } else if (pct >= 50) {
      auditBarFill.style.backgroundColor = 'var(--accent)';
      auditFeedback.textContent = 'Жақсы бастама: қалған тармақтарды бүгін үйде міндетті түрде реттеп қой.';
    } else if (pct > 0) {
      auditBarFill.style.backgroundColor = 'var(--caution)';
      auditFeedback.textContent = 'Назар аудар: аккаунт қауіпсіздігін күшейту үшін құпиялылық баптауларын жаңарту қажет.';
    } else {
      auditBarFill.style.backgroundColor = 'var(--accent)';
      auditFeedback.textContent = 'Белгіленген тармақтар санына қарай аккаунт қорғанысының деңгейі осында көрсетіледі.';
    }
  }

  auditCheckboxes.forEach((box) => {
    box.addEventListener('change', updateAudit);
  });

  /* -------------------------------------------------------------
   * Section 4: 7-Question Quiz
   * ----------------------------------------------------------- */
  const quizBox = document.getElementById('quiz-box');
  const quizResult = document.getElementById('quiz-result');
  const quizProgress = document.getElementById('quiz-progress');
  const quizScoreReadout = document.getElementById('quiz-score-readout');
  const quizQuestion = document.getElementById('quiz-question');
  const quizOptions = document.getElementById('quiz-options');
  const quizFeedback = document.getElementById('quiz-feedback');
  const quizFeedbackHeading = document.getElementById('quiz-feedback-heading');
  const quizFeedbackText = document.getElementById('quiz-feedback-text');
  const quizNext = document.getElementById('quiz-next');
  const quizResultTitle = document.getElementById('quiz-result-title');
  const quizResultText = document.getElementById('quiz-result-text');
  const quizRestart = document.getElementById('quiz-restart');

  let quizIdx = 0;
  let quizScore = 0;

  function renderQuiz() {
    const q = QUIZ_QUESTIONS[quizIdx];
    quizBox.hidden = false;
    quizResult.hidden = true;

    quizProgress.textContent = `${quizIdx + 1} / ${QUIZ_QUESTIONS.length}`;
    quizScoreReadout.textContent = `Ұпай: ${quizScore}`;
    quizQuestion.textContent = q.question;

    quizFeedback.hidden = true;
    quizNext.disabled = true;
    quizNext.textContent = quizIdx === QUIZ_QUESTIONS.length - 1 ? 'Қорытындыны көру' : 'Келесі сұрақ';

    quizOptions.innerHTML = '';
    q.options.forEach((text, idx) => {
      const label = document.createElement('label');
      label.className = 'choice-option';

      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'quiz-choice';
      input.value = String(idx);

      const span = document.createElement('span');
      span.textContent = text;

      label.appendChild(input);
      label.appendChild(span);
      quizOptions.appendChild(label);

      input.addEventListener('change', () => {
        const allLabels = quizOptions.querySelectorAll('.choice-option');
        const allInputs = quizOptions.querySelectorAll('input');
        allInputs.forEach((el) => {
          el.disabled = true;
        });
        allLabels.forEach((el, optIdx) => {
          el.classList.add('is-disabled');
          if (optIdx === q.correctIndex) {
            el.classList.add('is-correct');
          } else if (optIdx === idx) {
            el.classList.add('is-wrong');
          }
        });

        if (idx === q.correctIndex) {
          quizScore += 1;
          quizScoreReadout.textContent = `Ұпай: ${quizScore}`;
          quizFeedback.classList.remove('is-warning');
          quizFeedbackHeading.textContent = 'Дұрыс жауап';
        } else {
          quizFeedback.classList.add('is-warning');
          quizFeedbackHeading.textContent = 'Қате жауап';
        }

        quizFeedbackText.textContent = q.explanation;
        quizFeedback.hidden = false;
        quizNext.disabled = false;
      });
    });
  }

  quizNext.addEventListener('click', () => {
    if (quizIdx < QUIZ_QUESTIONS.length - 1) {
      quizIdx += 1;
      renderQuiz();
    } else {
      quizBox.hidden = true;
      quizResult.hidden = false;
      quizResultTitle.textContent = `Викторина нәтижесі: ${quizScore} / ${QUIZ_QUESTIONS.length}`;
      quizResultText.textContent =
        quizScore >= 6
          ? 'Тамаша нәтиже. Сабақтағы барлық негізгі қорғану ережелерін толық меңгердің.'
          : 'Жақсы талпыныс. Қиындық тудырған сұрақтар бойынша жоғарыдағы бөлімдерді тағы бір шолып шық.';
    }
  });

  quizRestart.addEventListener('click', () => {
    quizIdx = 0;
    quizScore = 0;
    renderQuiz();
  });

  renderQuiz();

  /* -------------------------------------------------------------
   * Section 4B: Digital Culture Pledge
   * ----------------------------------------------------------- */
  const pledgeNameInput = document.getElementById('pledge-name');
  const pledgeCheckboxes = document.querySelectorAll('.pledge-checkbox');
  const pledgeSignerPreview = document.getElementById('pledge-signer-preview');
  const pledgeListPreview = document.getElementById('pledge-list-preview');
  const pledgeDatePreview = document.getElementById('pledge-date-preview');
  const printPledgeBtn = document.getElementById('print-pledge');

  function updatePledge() {
    const rawName = pledgeNameInput.value.trim();
    pledgeSignerPreview.textContent = rawName ? `Қатысушы: ${rawName}` : 'Қатысушы: 7 «А» сынып оқушысы';

    pledgeListPreview.innerHTML = '';
    pledgeCheckboxes.forEach((box) => {
      if (box.checked) {
        const li = document.createElement('li');
        li.textContent = box.parentElement.querySelector('span').textContent;
        pledgeListPreview.appendChild(li);
      }
    });

    if (pledgeListPreview.children.length === 0) {
      const li = document.createElement('li');
      li.textContent = 'Кемінде бір міндеттемені таңда.';
      pledgeListPreview.appendChild(li);
    }
  }

  const now = new Date();
  const formattedDate = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()}`;
  pledgeDatePreview.textContent = `Күні: ${formattedDate}`;

  pledgeNameInput.addEventListener('input', updatePledge);
  pledgeCheckboxes.forEach((box) => {
    box.addEventListener('change', updatePledge);
  });

  printPledgeBtn.addEventListener('click', () => {
    window.print();
  });

  /* -------------------------------------------------------------
   * Section 5: Copy Conversation Starters
   * ----------------------------------------------------------- */
  const copyButtons = document.querySelectorAll('.copy-btn');

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.dataset.copyTarget;
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      const textToCopy = targetEl.textContent.replace(/^«|»$/g, '');
      try {
        await navigator.clipboard.writeText(textToCopy);
      } catch {
        const temp = document.createElement('textarea');
        temp.value = textToCopy;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }

      btn.textContent = 'Көшірілді';
      btn.classList.add('is-copied');
      window.setTimeout(() => {
        btn.textContent = 'Көшіру';
        btn.classList.remove('is-copied');
      }, 1800);
    });
  });

  /* -------------------------------------------------------------
   * Teacher Drawer & Lesson Timer
   * ----------------------------------------------------------- */
  const teacherDrawer = document.getElementById('teacher-drawer');
  const teacherBackdrop = document.getElementById('teacher-backdrop');
  const openTeacherBtn = document.getElementById('open-teacher-drawer');
  const mobileOpenTeacherBtn = document.getElementById('mobile-open-teacher');
  const closeTeacherBtn = document.getElementById('close-teacher-drawer');

  function openDrawer() {
    teacherDrawer.hidden = false;
    teacherBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    if (mobileNav && !mobileNav.hidden) {
      mobileNav.hidden = true;
      mobileToggle.setAttribute('aria-expanded', 'false');
    }
    closeTeacherBtn.focus();
  }

  function closeDrawer() {
    teacherDrawer.hidden = true;
    teacherBackdrop.hidden = true;
    document.body.style.overflow = '';
    openTeacherBtn.focus();
  }

  openTeacherBtn.addEventListener('click', openDrawer);
  if (mobileOpenTeacherBtn) {
    mobileOpenTeacherBtn.addEventListener('click', openDrawer);
  }
  closeTeacherBtn.addEventListener('click', closeDrawer);
  teacherBackdrop.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !teacherDrawer.hidden) {
      closeDrawer();
    }
  });

  // Countdown Timer
  const timerDisplay = document.getElementById('timer-display');
  const timerToggle = document.getElementById('timer-toggle');
  const timerReset = document.getElementById('timer-reset');
  const presetBtns = document.querySelectorAll('.preset-btn');

  let baseSeconds = 45 * 60;
  let remainingSeconds = baseSeconds;
  let timerIntervalId = null;

  function formatTimer(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function stopTimer() {
    if (timerIntervalId !== null) {
      window.clearInterval(timerIntervalId);
      timerIntervalId = null;
    }
    timerToggle.textContent = 'Бастау';
  }

  function renderTimer() {
    timerDisplay.textContent = formatTimer(remainingSeconds);
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      stopTimer();
      presetBtns.forEach((item) => item.classList.remove('is-active'));
      btn.classList.add('is-active');
      baseSeconds = Number(btn.dataset.minutes) * 60;
      remainingSeconds = baseSeconds;
      renderTimer();
    });
  });

  timerToggle.addEventListener('click', () => {
    if (timerIntervalId !== null) {
      stopTimer();
      return;
    }

    if (remainingSeconds <= 0) {
      remainingSeconds = baseSeconds;
    }

    timerToggle.textContent = 'Тоқтату';
    timerIntervalId = window.setInterval(() => {
      if (remainingSeconds > 0) {
        remainingSeconds -= 1;
        renderTimer();
      } else {
        stopTimer();
      }
    }, 1000);
  });

  timerReset.addEventListener('click', () => {
    stopTimer();
    remainingSeconds = baseSeconds;
    renderTimer();
  });

  renderTimer();
})();
