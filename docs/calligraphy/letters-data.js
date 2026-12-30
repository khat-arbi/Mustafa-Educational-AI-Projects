/* بيانات الحروف العربية الـ 28 ومواضعها الأربعة وإرشادات خطي النسخ والرقعة */
const ZWJ = "\u200D";

window.CALLIGRAPHY_LETTERS = [
  {
    char: "ا", name: "الألف", connectsAfter: false, descendsNaskh: false, descendsRuqah: false,
    forms: { isolated: "ا", initial: "ا", medial: ZWJ + "ا", final: ZWJ + "ا" },
    examples: { isolated: "أسد", initial: "أرض", medial: "سماء", final: "عصا" },
    naskhTip: "قائمة مستقيمة فوق السطر تمامًا تميل قليلًا جدًا نحو اليسار في نهايتها، طولها نحو 5 نقاط.",
    ruqahTip: "أقصر من النسخ (نحو 3 نقاط) ومستقيمة تميل قليلًا نحو اليمين من الأعلى."
  },
  {
    char: "ب", name: "الباء", connectsAfter: true, descendsNaskh: false, descendsRuqah: false,
    forms: { isolated: "ب", initial: "ب" + ZWJ, medial: ZWJ + "ب" + ZWJ, final: ZWJ + "ب" },
    examples: { isolated: "باب", initial: "بدر", medial: "جبل", final: "كتب" },
    naskhTip: "تستقر على السطر بنهاية مقوّسة واضحة، والنقطة مربعة مائلة تحت الوسط.",
    ruqahTip: "أكثر استقامة واختصارًا من النسخ، وترتفع طرفيتها قليلًا، والنقطة واضحة تحت الوسط."
  },
  {
    char: "ت", name: "التاء", connectsAfter: true, descendsNaskh: false, descendsRuqah: false,
    forms: { isolated: "ت", initial: "ت" + ZWJ, medial: ZWJ + "ت" + ZWJ, final: ZWJ + "ت" },
    examples: { isolated: "توت", initial: "تمر", medial: "كتاب", final: "بيت" },
    naskhTip: "تستقر على السطر مع نقطتين منفصلتين متجاورتين داخل الحوض أو فوق السن.",
    ruqahTip: "النقطتان تُدمجان في شرطة أفقية قصيرة فوق الحرف مباشرة."
  },
  {
    char: "ث", name: "الثاء", connectsAfter: true, descendsNaskh: false, descendsRuqah: false,
    forms: { isolated: "ث", initial: "ث" + ZWJ, medial: ZWJ + "ث" + ZWJ, final: ZWJ + "ث" },
    examples: { isolated: "ثلث", initial: "ثمر", medial: "مثل", final: "بحث" },
    naskhTip: "مثل جسم الباء على السطر، وتوضع النقاط الثلاث منفصلة على شكل مثلث.",
    ruqahTip: "النقاط الثلاث تُكتب متصلة على شكل رقم (8) صغير مائل."
  },
  {
    char: "ج", name: "الجيم", connectsAfter: true, descendsNaskh: true, descendsRuqah: true,
    forms: { isolated: "ج", initial: "ج" + ZWJ, medial: ZWJ + "ج" + ZWJ, final: ZWJ + "ج" },
    examples: { isolated: "حج", initial: "جمل", medial: "شجرة", final: "ثلج" },
    naskhTip: "رأسها متموّج فوق السطر، وعند الإفراد أو آخر الكلمة ينزل بطنها المقوّس تحت السطر.",
    ruqahTip: "رأسها مائل حاد ومغلق أكثر من النسخ، ويهبط بطنها بنعومة عند الإفراد وآخر الكلمة."
  },
  {
    char: "ح", name: "الحاء", connectsAfter: true, descendsNaskh: true, descendsRuqah: true,
    forms: { isolated: "ح", initial: "ح" + ZWJ, medial: ZWJ + "ح" + ZWJ, final: ZWJ + "ح" },
    examples: { isolated: "روح", initial: "حلم", medial: "بحر", final: "فرح" },
    naskhTip: "بنفس ميزان الجيم بدون نقطة؛ حافظ على اتساع التجويف واستقرار الرأس فوق السطر.",
    ruqahTip: "خطوطها أنعم وأقرب للمثلث المقلوب في الرأس عند البداية والوسط."
  },
  {
    char: "خ", name: "الخاء", connectsAfter: true, descendsNaskh: true, descendsRuqah: true,
    forms: { isolated: "خ", initial: "خ" + ZWJ, medial: ZWJ + "خ" + ZWJ, final: ZWJ + "خ" },
    examples: { isolated: "خوخ", initial: "خط", medial: "نخلة", final: "مطبخ" },
    naskhTip: "مثل الجيم والحاء مع نقطة واضحة أعلى الرأس دون ملامسته.",
    ruqahTip: "النقطة تستقر أعلى الميل الأمامي للرأس مع اختصار طول الذيل."
  },
  {
    char: "د", name: "الدال", connectsAfter: false, descendsNaskh: false, descendsRuqah: false,
    forms: { isolated: "د", initial: "د", medial: ZWJ + "د", final: ZWJ + "د" },
    examples: { isolated: "ود", initial: "درس", medial: "مدرسة", final: "يد" },
    naskhTip: "حرف رافس يستقر فوق السطر بزاوية مائلة لطيفة، لا يتصل بما بعده أبدًا.",
    ruqahTip: "أقرب إلى زاوية قائمة صغيرة مستقرة فوق السطر ولا تهبط تحته."
  },
  {
    char: "ذ", name: "الذال", connectsAfter: false, descendsNaskh: false, descendsRuqah: false,
    forms: { isolated: "ذ", initial: "ذ", medial: ZWJ + "ذ", final: ZWJ + "ذ" },
    examples: { isolated: "لذيذ", initial: "ذهب", medial: "بذرة", final: "تلميذ" },
    naskhTip: "مطابق لحرف الدال فوق السطر مع نقطة واحدة مائلة أعلاه.",
    ruqahTip: "قصيرة ومنضبطة فوق السطر ولا تتصل بالحرف التالي."
  },
  {
    char: "ر", name: "الراء", connectsAfter: false, descendsNaskh: true, descendsRuqah: false,
    forms: { isolated: "ر", initial: "ر", medial: ZWJ + "ر", final: ZWJ + "ر" },
    examples: { isolated: "نور", initial: "رسم", medial: "قرأ", final: "قمر" },
    naskhTip: "حرف رافس ينزل ذيله المقوّس تحت السطر بانسيابية واضحة.",
    ruqahTip: "قصيرة ومستقرة فوق السطر تقريبًا بانحناءة خفيفة جدًا."
  },
  {
    char: "ز", name: "الزاي", connectsAfter: false, descendsNaskh: true, descendsRuqah: false,
    forms: { isolated: "ز", initial: "ز", medial: ZWJ + "ز", final: ZWJ + "ز" },
    examples: { isolated: "رموز", initial: "زهر", medial: "منزل", final: "كنز" },
    naskhTip: "نفس رسم الراء وتنزل تحت السطر مع نقطة فوق الرأس.",
    ruqahTip: "تستقر فوق السطر ولا تتصل بما بعدها."
  },
  {
    char: "س", name: "السين", connectsAfter: true, descendsNaskh: true, descendsRuqah: false,
    forms: { isolated: "س", initial: "س" + ZWJ, medial: ZWJ + "س" + ZWJ, final: ZWJ + "س" },
    examples: { isolated: "دروس", initial: "سماء", medial: "مسجد", final: "شمس" },
    naskhTip: "لها ثلاث أسنان واضحة متدرجة، وكأسها في الإفراد والنهاية ينزل تحت السطر.",
    ruqahTip: "تُكتب غالبًا دون أسنان (خط مائل مستقيم قصير) وتستقر فوق السطر."
  },
  {
    char: "ش", name: "الشين", connectsAfter: true, descendsNaskh: true, descendsRuqah: false,
    forms: { isolated: "ش", initial: "ش" + ZWJ, medial: ZWJ + "ش" + ZWJ, final: ZWJ + "ش" },
    examples: { isolated: "ريش", initial: "شمس", medial: "مشمش", final: "عرش" },
    naskhTip: "مثل السين بأسنان واضحة وكأس هابطة مع ثلاث نقاط منفصلة.",
    ruqahTip: "تمتد غالبًا بلا أسنان وتُوصل نقاطها الثلاث كرقم (8) مقلوب."
  },
  {
    char: "ص", name: "الصاد", connectsAfter: true, descendsNaskh: true, descendsRuqah: false,
    forms: { isolated: "ص", initial: "ص" + ZWJ, medial: ZWJ + "ص" + ZWJ, final: ZWJ + "ص" },
    examples: { isolated: "نصوص", initial: "صبر", medial: "مصحف", final: "قصص" },
    naskhTip: "رأسها بيضاوية مائلة فوق السطر، وسنّها واضحة، وكأسها تنزل تحت السطر.",
    ruqahTip: "رأسها أصغر وأكثر ميلًا، وتستقر بالكامل فوق السطر مع كأس قصيرة."
  },
  {
    char: "ض", name: "الضاد", connectsAfter: true, descendsNaskh: true, descendsRuqah: false,
    forms: { isolated: "ض", initial: "ض" + ZWJ, medial: ZWJ + "ض" + ZWJ, final: ZWJ + "ض" },
    examples: { isolated: "أرض", initial: "ضوء", medial: "أخضر", final: "رياض" },
    naskhTip: "مثل الصاد تمامًا مع نقطة واضحة فوق الرأس.",
    ruqahTip: "فوق السطر تمامًا؛ ضع النقطة بارزة أعلى الكتف."
  },
  {
    char: "ط", name: "الطاء", connectsAfter: true, descendsNaskh: false, descendsRuqah: false,
    forms: { isolated: "ط", initial: "ط" + ZWJ, medial: ZWJ + "ط" + ZWJ, final: ZWJ + "ط" },
    examples: { isolated: "خط", initial: "طريق", medial: "مطر", final: "خطط" },
    naskhTip: "حلية وألفها القائمة تلتقي عند رأس الصاد المستقرة على السطر.",
    ruqahTip: "ألفها أقصر ومستقيمة من غير حلية، والجسم مستقر فوق السطر."
  },
  {
    char: "ظ", name: "الظاء", connectsAfter: true, descendsNaskh: false, descendsRuqah: false,
    forms: { isolated: "ظ", initial: "ظ" + ZWJ, medial: ZWJ + "ظ" + ZWJ, final: ZWJ + "ظ" },
    examples: { isolated: "حظ", initial: "ظل", medial: "مظلة", final: "لفظ" },
    naskhTip: "مثل الطاء مع نقطة خارج الألف القائمة قليلًا نحو اليسار.",
    ruqahTip: "فوق السطر تمامًا مع نقطة واضحة يمين الألف أو أعلاها قليلًا."
  },
  {
    char: "ع", name: "العين", connectsAfter: true, descendsNaskh: true, descendsRuqah: true,
    forms: { isolated: "ع", initial: "ع" + ZWJ, medial: ZWJ + "ع" + ZWJ, final: ZWJ + "ع" },
    examples: { isolated: "ربيع", initial: "علم", medial: "معلم", final: "شمع" },
    naskhTip: "مفتوحة في البداية ومطموسة غالبًا في الوسط والنهاية؛ بطنها ينزل تحت السطر.",
    ruqahTip: "رأسها صغيرة ومختصرة جدًا، ومطموسة في الوسط والنهاية وتنزل ببطنها آخر الكلمة."
  },
  {
    char: "غ", name: "الغين", connectsAfter: true, descendsNaskh: true, descendsRuqah: true,
    forms: { isolated: "غ", initial: "غ" + ZWJ, medial: ZWJ + "غ" + ZWJ, final: ZWJ + "غ" },
    examples: { isolated: "بلاغ", initial: "غيم", medial: "لغة", final: "صمغ" },
    naskhTip: "بنفس شكل العين في جميع المواضع مع نقطة فوق الرأس.",
    ruqahTip: "رأس صغيرة متناسقة مع النقطة، وبنفس نزول العين في المفرد والنهاية."
  },
  {
    char: "ف", name: "الفاء", connectsAfter: true, descendsNaskh: false, descendsRuqah: false,
    forms: { isolated: "ف", initial: "ف" + ZWJ, medial: ZWJ + "ف" + ZWJ, final: ZWJ + "ف" },
    examples: { isolated: "رف", initial: "فجر", medial: "مفتاح", final: "صف" },
    naskhTip: "رقبتها قصيرة وجسمها ممدود أفقيًا على السطر تمامًا كالباء.",
    ruqahTip: "رأسها مطموسة في بداية الكلمة ووسطها ومستقرة فوق السطر."
  },
  {
    char: "ق", name: "القاف", connectsAfter: true, descendsNaskh: true, descendsRuqah: false,
    forms: { isolated: "ق", initial: "ق" + ZWJ, medial: ZWJ + "ق" + ZWJ, final: ZWJ + "ق" },
    examples: { isolated: "ورق", initial: "قلم", medial: "بقرة", final: "حق" },
    naskhTip: "تأخذ كأس النون العميقة وتنزل تحت السطر بنقطتين منفصلتين.",
    ruqahTip: "رأسها مطموسة وتستقر فوق السطر غالبًا، وتُدمج نقطتاها شرطة واحدة."
  },
  {
    char: "ك", name: "الكاف", connectsAfter: true, descendsNaskh: false, descendsRuqah: false,
    forms: { isolated: "ك", initial: "ك" + ZWJ, medial: ZWJ + "ك" + ZWJ, final: ZWJ + "ك" },
    examples: { isolated: "ملك", initial: "كتاب", medial: "مكتب", final: "سمك" },
    naskhTip: "في المفرد والنهاية تحمل شارة الكاف (كـ صغيرة)، وفي الأول والوسط تكون مائلة.",
    ruqahTip: "تستقر على السطر بإيقاع مستقيم، وشارتها تشبه الدال الصغيرة المتصلة أحيانًا."
  },
  {
    char: "ل", name: "اللام", connectsAfter: true, descendsNaskh: true, descendsRuqah: false,
    forms: { isolated: "ل", initial: "ل" + ZWJ, medial: ZWJ + "ل" + ZWJ, final: ZWJ + "ل" },
    examples: { isolated: "جمال", initial: "لغة", medial: "علم", final: "جمل" },
    naskhTip: "قائمتها طويلة وكأسها في المفرد وآخر الكلمة تنزل تحت السطر.",
    ruqahTip: "أقصر من النسخ وتستقر كأسها غالبًا فوق السطر أو تلامسه فقط."
  },
  {
    char: "م", name: "الميم", connectsAfter: true, descendsNaskh: true, descendsRuqah: true,
    forms: { isolated: "م", initial: "م" + ZWJ, medial: ZWJ + "م" + ZWJ, final: ZWJ + "م" },
    examples: { isolated: "علم", initial: "مدرسة", medial: "قمر", final: "قلم" },
    naskhTip: "رأسها صغير جميل، وذيلها في الإفراد وآخر الكلمة يهبط تحت السطر.",
    ruqahTip: "رأسها مطموسة صغيرة، ويهبط ذيلها المائل تحت السطر آخر الكلمة."
  },
  {
    char: "ن", name: "النون", connectsAfter: true, descendsNaskh: true, descendsRuqah: false,
    forms: { isolated: "ن", initial: "ن" + ZWJ, medial: ZWJ + "ن" + ZWJ, final: ZWJ + "ن" },
    examples: { isolated: "فنون", initial: "نور", medial: "بنت", final: "عين" },
    naskhTip: "كأس عميقة متزنة تنزل تحت السطر، ونقطتها في الأعلى وسط الكأس.",
    ruqahTip: "تستقر غالبًا فوق السطر وكأسها أضيق وأقصر من النسخ."
  },
  {
    char: "ه", name: "الهاء", connectsAfter: true, descendsNaskh: false, descendsRuqah: true,
    forms: { isolated: "ه", initial: "ه" + ZWJ, medial: ZWJ + "ه" + ZWJ, final: ZWJ + "ه" },
    examples: { isolated: "مياه", initial: "هلال", medial: "نهر", final: "وجه" },
    naskhTip: "يتغير رسمها كثيرًا حسب الموضع: في البداية دالية بداخلها حلقة، وفي الوسط كالفيونكة.",
    ruqahTip: "الهاء الوسطية قد تهبط قليلًا عن السطر، وتُختصر في النهاية كرقم (6) صغير مقفل."
  },
  {
    char: "و", name: "الواو", connectsAfter: false, descendsNaskh: true, descendsRuqah: false,
    forms: { isolated: "و", initial: "و", medial: ZWJ + "و", final: ZWJ + "و" },
    examples: { isolated: "دلو", initial: "ورد", medial: "نور", final: "علو" },
    naskhTip: "حرف رافس برأس الفاء وجسم الراء، ينزل ذيله المقوّس تحت السطر.",
    ruqahTip: "رأسها مطموسة وتستقر بالكامل فوق السطر ولا تتصل بما بعدها."
  },
  {
    char: "ي", name: "الياء", connectsAfter: true, descendsNaskh: true, descendsRuqah: false,
    forms: { isolated: "ي", initial: "ي" + ZWJ, medial: ZWJ + "ي" + ZWJ, final: ZWJ + "ي" },
    examples: { isolated: "رأي", initial: "يد", medial: "بيت", final: "علي" },
    naskhTip: "رأسها كعنق منحنٍ وكأسها تنزل تحت السطر مع نقطتين منفصلتين.",
    ruqahTip: "تستقر كأسها فوق السطر غالبًا، والنقطتان تُكتبان شرطة متصلة قصيرة."
  }
];

window.CALLIGRAPHY_SENTENCES = [
  "العِلمُ نُورٌ",
  "خَطُّكَ عُنوانُ ذَوقِكَ",
  "مَن جَدَّ وَجَدَ",
  "القِراءةُ غِذاءُ العَقلِ",
  "اللُّغَةُ العَرَبِيَّةُ بَحرٌ جَميلٌ",
  "بِالعَملِ والمُثابَرةِ نَتَقدَّمُ"
];
