// Search landing pages (French + Arabic). Each topic exists in both languages; `key` pairs them.
export interface Guide {
  key: string;
  lang: 'fr' | 'ar';
  path: string;
  title: string;
  description: string;
  label: string;
  h1: string;
  intro: string;
  sections: { h: string; p?: string; list?: string[] }[];
  faq: { q: string; a: string }[];
}

export const guides: Guide[] = [
  {
    key: 'automation',
    lang: 'fr',
    path: '/fr/automatisation-agence-immobiliere-maroc',
    title: 'Automatisation pour agence immobilière au Maroc | MEHANS',
    description: 'Réponse immédiate, qualification, relances et prise de visites : ce qu’une agence immobilière au Maroc peut automatiser, et dans quel ordre commencer.',
    label: 'Automatisation immobilière au Maroc',
    h1: 'Automatiser une agence immobilière au Maroc',
    intro: 'Un prospect écrit souvent à plusieurs agences en même temps. Celle qui répond vite et propose une visite prend l’avantage. L’automatisation s’occupe de ces premières étapes, pour que vos agents se concentrent sur les visites et la négociation.',
    sections: [
      {
        h: 'Ce que vous pouvez automatiser',
        list: [
          'La réception des demandes : site web, WhatsApp, Instagram, Facebook et publicités arrivent au même endroit.',
          'La première réponse, de jour comme de nuit.',
          'La qualification : budget, ville, type de bien et délai d’achat.',
          'La réservation des visites, avec confirmation et rappel.',
          'Les relances des prospects qui n’ont pas encore décidé.',
        ],
      },
      {
        h: 'Par où commencer',
        p: 'Commencez par l’étape où vous perdez le plus de demandes. Pour beaucoup d’agences, c’est le temps de réponse le soir et le week-end. Une fois ce point réglé, on ajoute la qualification, puis les visites et les relances.',
      },
      {
        h: 'Ce qui reste entre vos mains',
        p: 'La visite, la négociation et la relation de confiance restent le travail de vos agents. Le système leur transmet un prospect déjà renseigné, avec l’historique de la conversation.',
      },
      {
        h: 'Comment MEHANS travaille',
        p: 'Nous analysons d’abord votre parcours client, puis nous construisons un système adapté à votre agence, à vos outils et à vos langues de travail. MEHANS est basé à Rabat et accompagne les agences partout au Maroc.',
      },
    ],
    faq: [
      { q: 'Faut-il changer nos outils actuels ?', a: 'Pas forcément. Nous partons de vos outils existants et nous les relions quand c’est possible.' },
      { q: 'Est-ce adapté à une petite agence ?', a: 'Oui. Une petite équipe commence souvent par un seul système, par exemple la réponse WhatsApp, puis avance étape par étape.' },
      { q: 'Combien de temps faut-il ?', a: 'La plupart des projets sont mis en service en trois à quatre semaines. Le délai exact est fixé après l’analyse.' },
    ],
  },
  {
    key: 'automation',
    lang: 'ar',
    path: '/ar/real-estate-automation-morocco',
    title: 'أتمتة الوكالات العقارية في المغرب | MEHANS ميهانس',
    description: 'رد فوري وتأهيل ومتابعة وحجز للزيارات: ما الذي يمكن للوكالة العقارية في المغرب أتمتته، ومن أين تبدأ.',
    label: 'أتمتة الوكالات العقارية في المغرب',
    h1: 'أتمتة الوكالات العقارية في المغرب',
    intro: 'كثيراً ما يراسل العميل أكثر من وكالة في الوقت نفسه، والوكالة التي ترد بسرعة وتقترح زيارة تكسب الأفضلية. تتولى الأتمتة هذه الخطوات الأولى ليتفرغ فريقك للزيارات والتفاوض.',
    sections: [
      {
        h: 'ما الذي يمكن أتمتته؟',
        list: [
          'استقبال الطلبات من الموقع وواتساب وإنستغرام وفيسبوك والإعلانات في مكان واحد.',
          'الرد الأول على العميل ليلاً ونهاراً.',
          'تأهيل العميل: الميزانية والمدينة ونوع العقار وموعد الشراء.',
          'حجز الزيارات مع التأكيد والتذكير.',
          'متابعة العملاء الذين لم يتخذوا قرارهم بعد.',
        ],
      },
      {
        h: 'من أين تبدأ؟',
        p: 'ابدأ بالمرحلة التي تضيع فيها أكثر الطلبات. لدى كثير من الوكالات يكون ذلك في سرعة الرد مساءً وفي نهاية الأسبوع. بعد ذلك نضيف التأهيل، ثم الزيارات والمتابعة.',
      },
      {
        h: 'ما الذي يبقى في يد فريقك؟',
        p: 'الزيارة والتفاوض وبناء الثقة تبقى من عمل فريقك. يسلّمهم النظام عميلاً واضح المعلومات مع سجل المحادثة كاملاً.',
      },
      {
        h: 'كيف تعمل MEHANS؟',
        p: 'نحلل رحلة العميل لديك أولاً، ثم نبني نظاماً يناسب وكالتك وأدواتك ولغات عملك. مقر MEHANS (ميهانس) في الرباط، ونعمل مع الوكالات في جميع مدن المغرب.',
      },
    ],
    faq: [
      { q: 'هل يجب تغيير أدواتنا الحالية؟', a: 'ليس بالضرورة. ننطلق من أدواتك الحالية ونربطها ببعضها كلما كان ذلك ممكناً.' },
      { q: 'هل يناسب هذا وكالة صغيرة؟', a: 'نعم. غالباً ما يبدأ الفريق الصغير بنظام واحد، مثل الرد عبر واتساب، ثم يتقدم خطوة بخطوة.' },
      { q: 'كم يستغرق الأمر؟', a: 'تنطلق معظم المشاريع خلال ثلاثة إلى أربعة أسابيع، ونحدد المدة الدقيقة بعد التحليل.' },
    ],
  },
  {
    key: 'crm',
    lang: 'fr',
    path: '/fr/crm-immobilier-maroc',
    title: 'CRM immobilier au Maroc : bien choisir pour votre agence | MEHANS',
    description: 'À quoi sert un CRM immobilier, quels critères vérifier au Maroc et comment le relier à WhatsApp, aux visites et aux relances de votre agence.',
    label: 'CRM immobilier au Maroc',
    h1: 'CRM immobilier au Maroc : comment bien choisir',
    intro: 'Un CRM immobilier réunit vos prospects, vos biens, vos visites et vos relances. Il évite que les informations restent dispersées entre les téléphones, les carnets et les fichiers Excel de l’équipe.',
    sections: [
      {
        h: 'Les critères à vérifier',
        list: [
          'WhatsApp : les conversations sont-elles rattachées à la fiche du prospect ?',
          'Suivi : voit-on qui doit être relancé aujourd’hui ?',
          'Visites : l’agenda et les rappels sont-ils intégrés ?',
          'Langues : l’équipe peut-elle travailler en français et en arabe ?',
          'Accès : chaque agent voit-il seulement ce qui le concerne ?',
        ],
      },
      {
        h: 'CRM prêt à l’emploi ou système sur mesure ?',
        p: 'Un logiciel standard suffit si votre façon de travailler est simple. Un système sur mesure devient utile quand vous recevez des demandes de plusieurs canaux, que l’équipe grandit ou que vos étapes de vente sont particulières.',
      },
      {
        h: 'Pourquoi un CRM reste parfois vide',
        p: 'Quand tout doit être saisi à la main, l’équipe finit par abandonner l’outil. C’est pourquoi nous automatisons la saisie : la demande arrive, la fiche est créée et la relance est planifiée.',
      },
      {
        h: 'Données personnelles',
        p: 'Au Maroc, le traitement des données de vos clients relève de la loi 09-08 et de la CNDP. Pensez-y dès le choix de l’outil, en particulier pour les accès et le consentement.',
      },
    ],
    faq: [
      { q: 'Peut-on garder notre CRM actuel ?', a: 'Oui, dans la plupart des cas. Nous travaillons notamment avec HubSpot, Salesforce et Zoho.' },
      { q: 'Peut-on importer nos contacts existants ?', a: 'Oui. Vos contacts sont repris et organisés lors de la mise en place.' },
      { q: 'MEHANS propose-t-il un CRM ?', a: 'Oui. Nous mettons en place un CRM adapté à votre agence, relié à WhatsApp, aux visites et aux relances.' },
    ],
  },
  {
    key: 'crm',
    lang: 'ar',
    path: '/ar/real-estate-crm-morocco',
    title: 'نظام CRM للوكالات العقارية في المغرب | MEHANS ميهانس',
    description: 'ما فائدة نظام CRM العقاري، وما المعايير التي يجب التحقق منها في المغرب، وكيف تربطه بواتساب والزيارات والمتابعة.',
    label: 'نظام CRM العقاري في المغرب',
    h1: 'نظام CRM العقاري في المغرب: كيف تختار؟',
    intro: 'يجمع نظام إدارة العملاء العقاري عملاءك وعقاراتك وزياراتك ومتابعاتك في مكان واحد، بدل أن تبقى المعلومات متفرقة بين الهواتف والدفاتر وملفات Excel.',
    sections: [
      {
        h: 'معايير الاختيار',
        list: [
          'واتساب: هل ترتبط المحادثات بملف العميل؟',
          'المتابعة: هل يظهر من يجب التواصل معه اليوم؟',
          'الزيارات: هل التقويم والتذكيرات مدمجة؟',
          'اللغات: هل يستطيع الفريق العمل بالعربية والفرنسية؟',
          'الصلاحيات: هل يرى كل وكيل ما يخصه فقط؟',
        ],
      },
      {
        h: 'نظام جاهز أم نظام مخصص؟',
        p: 'يكفي البرنامج الجاهز إذا كانت طريقة عملك بسيطة. ويصبح النظام المخصص مفيداً عندما تصلك الطلبات من قنوات متعددة، أو يكبر الفريق، أو تكون مراحل البيع لديك خاصة.',
      },
      {
        h: 'لماذا يبقى النظام فارغاً أحياناً؟',
        p: 'عندما يكون الإدخال يدوياً بالكامل يتخلى الفريق عن الأداة مع الوقت. لذلك نؤتمت الإدخال: يصل الطلب، فيُنشأ ملف العميل وتُجدول المتابعة.',
      },
      {
        h: 'حماية المعطيات الشخصية',
        p: 'تخضع معالجة بيانات عملائك في المغرب للقانون 09-08 وللجنة الوطنية لمراقبة حماية المعطيات ذات الطابع الشخصي (CNDP). فكّر في ذلك منذ اختيار الأداة، خصوصاً في الصلاحيات والموافقة.',
      },
    ],
    faq: [
      { q: 'هل يمكن الاحتفاظ بنظامنا الحالي؟', a: 'نعم في معظم الحالات. نعمل مثلاً مع HubSpot وSalesforce وZoho.' },
      { q: 'هل يمكن نقل جهات الاتصال الحالية؟', a: 'نعم. ننقل جهات الاتصال وننظمها أثناء الإعداد.' },
      { q: 'هل توفر MEHANS نظام CRM؟', a: 'نعم. نُعدّ نظاماً يناسب وكالتك ومرتبطاً بواتساب والزيارات والمتابعة.' },
    ],
  },
  {
    key: 'whatsapp',
    lang: 'fr',
    path: '/fr/whatsapp-agence-immobiliere',
    title: 'WhatsApp pour agence immobilière : répondre et relancer | MEHANS',
    description: 'Comment une agence immobilière peut répondre plus vite sur WhatsApp, qualifier ses prospects, réserver les visites et relancer sans rien oublier.',
    label: 'WhatsApp pour agences immobilières',
    h1: 'WhatsApp pour votre agence immobilière',
    intro: 'Au Maroc, une grande partie des échanges avec les acheteurs et les locataires passe par WhatsApp. Bien organisé, il devient votre meilleur canal de vente. Mal suivi, il fait perdre des demandes chaque semaine.',
    sections: [
      {
        h: 'Les problèmes les plus fréquents',
        list: [
          'Les messages reçus le soir restent sans réponse jusqu’au lendemain.',
          'Chaque agent garde ses conversations sur son propre téléphone.',
          'Personne ne sait quels prospects ont été relancés.',
          'Les mêmes questions reviennent toute la journée : prix, surface, quartier, disponibilité.',
        ],
      },
      {
        h: 'À quoi ressemble un bon parcours',
        p: 'Le prospect écrit et reçoit une réponse tout de suite. Il précise son budget, la ville et le type de bien. Le système propose un créneau de visite, le confirme et prévient l’agent concerné.',
      },
      {
        h: 'Relancer sans déranger',
        p: 'Une relance utile est courte et liée à la demande : un rappel de visite, un bien similaire ou une question simple. Demandez l’accord du client avant d’envoyer des messages commerciaux, et laissez-lui la possibilité d’arrêter.',
      },
      {
        h: 'Relié à votre CRM',
        p: 'Chaque conversation est enregistrée dans la fiche du prospect. Si un agent est absent, un collègue reprend l’échange sans repartir de zéro.',
      },
    ],
    faq: [
      { q: 'Peut-on garder notre numéro actuel ?', a: 'Cela dépend de votre compte WhatsApp. Nous vérifions ce point avec vous avant de commencer.' },
      { q: 'Un agent peut-il reprendre la conversation ?', a: 'Oui. Votre équipe peut intervenir à tout moment et répondre elle-même.' },
      { q: 'Dans quelles langues le système répond-il ?', a: 'Les réponses sont préparées selon vos clients, par exemple en arabe et en français.' },
    ],
  },
  {
    key: 'whatsapp',
    lang: 'ar',
    path: '/ar/whatsapp-real-estate',
    title: 'واتساب للوكالات العقارية: الرد والمتابعة | MEHANS ميهانس',
    description: 'كيف ترد الوكالة العقارية بسرعة عبر واتساب، وتؤهل العملاء، وتحجز الزيارات، وتتابع الجميع دون نسيان.',
    label: 'واتساب للوكالات العقارية',
    h1: 'واتساب لوكالتك العقارية',
    intro: 'يمر جزء كبير من التواصل مع المشترين والمستأجرين في المغرب عبر واتساب. إذا كان منظماً أصبح أفضل قناة للبيع، وإذا غابت المتابعة ضاعت طلبات كل أسبوع.',
    sections: [
      {
        h: 'المشاكل الأكثر شيوعاً',
        list: [
          'تبقى رسائل المساء دون رد حتى اليوم التالي.',
          'يحتفظ كل وكيل بمحادثاته في هاتفه الخاص.',
          'لا أحد يعرف من هم العملاء الذين تمت متابعتهم.',
          'تتكرر الأسئلة نفسها طوال اليوم: السعر والمساحة والحي والتوفر.',
        ],
      },
      {
        h: 'كيف تبدو التجربة الجيدة؟',
        p: 'يكتب العميل فيصله الرد فوراً، ثم يحدد ميزانيته والمدينة ونوع العقار. يقترح النظام موعداً للزيارة ويؤكده ويُشعر الوكيل المعني.',
      },
      {
        h: 'متابعة دون إزعاج',
        p: 'المتابعة المفيدة قصيرة ومرتبطة بالطلب: تذكير بالزيارة أو عقار مشابه أو سؤال بسيط. اطلب موافقة العميل قبل إرسال الرسائل التجارية، واترك له إمكانية إيقافها.',
      },
      {
        h: 'مرتبط بنظام CRM',
        p: 'تُحفظ كل محادثة في ملف العميل. وإذا غاب أحد الوكلاء يكمل زميله الحديث دون البدء من جديد.',
      },
    ],
    faq: [
      { q: 'هل يمكن الاحتفاظ برقمنا الحالي؟', a: 'يعتمد ذلك على حساب واتساب لديك، ونتحقق منه معك قبل البدء.' },
      { q: 'هل يستطيع الوكيل متابعة المحادثة بنفسه؟', a: 'نعم. يمكن لفريقك التدخل في أي وقت والرد مباشرة.' },
      { q: 'بأي لغات يرد النظام؟', a: 'تُعدّ الردود حسب عملائك، مثلاً بالعربية والفرنسية.' },
    ],
  },
  {
    key: 'website',
    lang: 'fr',
    path: '/fr/site-web-seo-agence-immobiliere',
    title: 'Site web et SEO pour agence immobilière au Maroc | MEHANS',
    description: 'Création de site web immobilier et référencement Google au Maroc : fiches de biens, bouton WhatsApp, CRM, pages par ville et fiche Google Business.',
    label: 'Site web et SEO immobilier au Maroc',
    h1: 'Site web et SEO pour votre agence immobilière',
    intro: 'Avant d’appeler, un acheteur regarde souvent vos biens, vos photos et votre présence sur Google. Un site clair le rassure. Un site bien référencé l’aide à vous trouver. Et un site relié à votre CRM évite que sa demande se perde.',
    sections: [
      {
        h: 'Ce que contient le site',
        list: [
          'Une fiche par bien : photos, prix, surface, quartier et disponibilité.',
          'Un bouton WhatsApp et un formulaire sur chaque fiche.',
          'Une présentation de l’agence, de l’équipe et des zones couvertes.',
          'Un affichage pensé d’abord pour le téléphone.',
          'Une version en arabe, en français ou en anglais selon vos clients.',
        ],
      },
      {
        h: 'Ce que nous faisons pour Google',
        list: [
          'Des pages pour les villes, quartiers et types de biens que vos clients recherchent.',
          'Des titres, des descriptions et une structure que Google comprend.',
          'La vitesse, le plan du site et l’indexation dans Search Console.',
          'La fiche Google Business : adresse, horaires, photos et réponses aux avis.',
        ],
      },
      {
        h: 'Chaque demande arrive au bon endroit',
        p: 'Un formulaire qui part vers une boîte mail peu consultée fait perdre des clients. Nous relions le site à WhatsApp et à votre CRM : la demande est enregistrée, le prospect reçoit une réponse et votre agent est prévenu.',
      },
      {
        h: 'Ce que nous ne promettons pas',
        p: 'Personne ne peut garantir la première place sur Google. Le référencement se construit avec le temps et dépend aussi de la concurrence dans votre ville. Nous vous montrons les progrès dans Search Console.',
      },
    ],
    faq: [
      { q: 'Nous avons déjà un site. Faut-il le refaire ?', a: 'Pas forcément. Nous l’analysons d’abord. S’il est sain, nous l’améliorons et nous le relions à WhatsApp et à votre CRM.' },
      { q: 'Quand verra-t-on des résultats sur Google ?', a: 'Cela dépend de votre ville, de la concurrence et de l’état du site. Le référencement se mesure en mois, pas en jours.' },
      { q: 'Pouvons-nous ajouter nos biens nous-mêmes ?', a: 'Oui. Nous prévoyons avec vous une façon simple d’ajouter et de retirer un bien.' },
    ],
  },
  {
    key: 'website',
    lang: 'ar',
    path: '/ar/real-estate-website-seo',
    title: 'موقع إلكتروني وSEO للوكالات العقارية في المغرب | MEHANS ميهانس',
    description: 'إنشاء موقع عقاري وتحسين ظهوره في Google بالمغرب: صفحات العقارات، زر واتساب، الربط مع CRM، صفحات المدن وملف Google Business.',
    label: 'موقع وSEO للوكالات العقارية',
    h1: 'موقع إلكتروني وSEO لوكالتك العقارية',
    intro: 'قبل أن يتصل بك، غالباً ما ينظر المشتري إلى عقاراتك وصورك وحضورك في Google. الموقع الواضح يمنحه الثقة، والموقع المهيأ للبحث يساعده على إيجادك، والموقع المرتبط بنظام CRM يمنع ضياع طلبه.',
    sections: [
      {
        h: 'ماذا يتضمن الموقع؟',
        list: [
          'صفحة لكل عقار: الصور والسعر والمساحة والحي والتوفر.',
          'زر واتساب ونموذج طلب في كل صفحة عقار.',
          'تعريف بالوكالة والفريق والمناطق التي تعملون فيها.',
          'تصميم مخصص للهاتف أولاً.',
          'نسخة بالعربية أو الفرنسية أو الإنجليزية حسب عملائك.',
        ],
      },
      {
        h: 'ماذا نفعل من أجل Google؟',
        list: [
          'صفحات للمدن والأحياء وأنواع العقارات التي يبحث عنها عملاؤك.',
          'عناوين وأوصاف وبنية يفهمها Google.',
          'السرعة وخريطة الموقع والفهرسة في Search Console.',
          'ملف Google Business: العنوان وأوقات العمل والصور والرد على التقييمات.',
        ],
      },
      {
        h: 'كل طلب يصل إلى المكان الصحيح',
        p: 'النموذج الذي يُرسل إلى بريد لا يراجعه أحد يضيّع العملاء. نربط الموقع بواتساب ونظام CRM: يُسجَّل الطلب، ويصل الرد إلى العميل، ويُشعَر الوكيل المعني.',
      },
      {
        h: 'ما الذي لا نعد به؟',
        p: 'لا أحد يستطيع ضمان المرتبة الأولى في Google. يُبنى الظهور مع الوقت ويتأثر أيضاً بالمنافسة في مدينتك. ونعرض لك التقدم في Search Console.',
      },
    ],
    faq: [
      { q: 'لدينا موقع بالفعل. هل يجب إعادة بنائه؟', a: 'ليس بالضرورة. نحلله أولاً، وإذا كان سليماً نحسّنه ونربطه بواتساب ونظام CRM.' },
      { q: 'متى تظهر النتائج في Google؟', a: 'يعتمد ذلك على مدينتك والمنافسة وحالة الموقع. يُقاس تحسين الظهور بالأشهر لا بالأيام.' },
      { q: 'هل يمكننا إضافة العقارات بأنفسنا؟', a: 'نعم. نتفق معك على طريقة بسيطة لإضافة العقارات وحذفها.' },
    ],
  },
];
