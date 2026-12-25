# دليل ربط المستودع بموقعك (khatarbi.pages.dev)

تم تطوير هذا المستودع ليكون **محرّك الأدوات التفاعلية والمحتوى التعليمي** لموقعك [khatarbi.pages.dev](https://khatarbi.pages.dev/) عبر **GitHub Pages** وملفات بيانات `JSON` منظمة.

## 1. رابط النشر عبر GitHub Pages
بعد دمج التغييرات في فرع `main`، تُنشر المنصة تلقائيًا على:
`https://khat-arbi.github.io/Mustafa-Educational-AI-Projects/`

## 2. تضمين الأدوات داخل صفحات موقعك (Embed Mode)
جميع الأدوات تدعم المعامل `?embed=1` لإخفاء الهيدر والفوتر والاندماج بسلاسة داخل تصميم موقعك على Cloudflare Pages:

### مرسم الخط العربي التفاعلي (النسخ والرقعة)
```html
<iframe
  src="https://khat-arbi.github.io/Mustafa-Educational-AI-Projects/calligraphy/?embed=1"
  style="width:100%;min-height:820px;border:0;border-radius:14px;"
  title="مرسم الخط العربي التفاعلي"
  loading="lazy">
</iframe>
```
يمكنك أيضًا فتح حرف وخط وموضع محدد مباشرةً:
- خط النسخ — حرف النون — أول الكلمة:
  `.../calligraphy/?script=naskh&letter=ن&pos=initial&embed=1`
- خط الرقعة — حرف السين — وسط الكلمة:
  `.../calligraphy/?script=ruqah&letter=س&pos=medial&embed=1`

### السبورة التفاعلية
```html
<iframe
  src="https://khat-arbi.github.io/Mustafa-Educational-AI-Projects/whiteboard/?embed=1"
  style="width:100%;min-height:680px;border:0;border-radius:14px;"
  title="السبورة التفاعلية"
  loading="lazy">
</iframe>
```

### الألعاب التعليمية
```html
<iframe
  src="https://khat-arbi.github.io/Mustafa-Educational-AI-Projects/games/?embed=1"
  style="width:100%;min-height:560px;border:0;border-radius:14px;"
  title="الألعاب التعليمية"
  loading="lazy">
</iframe>
```

### التقييمات والاختبارات والمراجعات
```html
<iframe
  src="https://khat-arbi.github.io/Mustafa-Educational-AI-Projects/assessments/?embed=1"
  style="width:100%;min-height:700px;border:0;border-radius:14px;"
  title="التقييمات والاختبارات والمراجعات"
  loading="lazy">
</iframe>
```

### سلسلة الفيديوهات التعليمية
```html
<iframe
  src="https://khat-arbi.github.io/Mustafa-Educational-AI-Projects/videos/?embed=1"
  style="width:100%;min-height:680px;border:0;border-radius:14px;"
  title="سلسلة الفيديوهات التعليمية"
  loading="lazy">
</iframe>
```

### مساعد المعلم (مِداد)
```html
<iframe
  src="https://khat-arbi.github.io/Mustafa-Educational-AI-Projects/tools/medad/?embed=1"
  style="width:100%;min-height:760px;border:0;border-radius:14px;"
  title="مِداد - مساعد المعلم"
  loading="lazy">
</iframe>
```

## 3. قراءة البيانات برمجيًا داخل موقعك (JSON Endpoints)
يمكنك جلب البيانات مباشرة داخل موقعك `khatarbi.pages.dev` لتحديث القوائم والبطاقات تلقائيًا كلما عدّلت المستودع:

| الملف | الاستخدام |
|---|---|
| `docs/data/site-config.json` | إعدادات المنصة والأقسام والروابط |
| `docs/data/resources.json` | فهرس الأدوات والملفات التفاعلية |
| `docs/data/calligraphy-series.json` | مراحل سلسلة تحسين الخط العربي |
| `docs/data/videos.json` | قائمة الفيديوهات التعليمية لجميع المراحل (أضف روابط YouTube في `videoUrl`) |
| `docs/data/quizzes.json` | بنك الاختبارات القصيرة والمراجعات السريعة |

مثال JavaScript:
```js
const res = await fetch("https://khat-arbi.github.io/Mustafa-Educational-AI-Projects/data/resources.json");
const { resources } = await res.json();
```

## 4. كيف تضيف فيديوهاتك أو أسئلتك الجديدة؟
- لإضافة فيديو: افتح `docs/data/videos.json` وضع رابط YouTube في حقل `"videoUrl"` ثم احفظ والتزم التغيير.
- لإضافة اختبار أو مراجعة: افتح `docs/data/quizzes.json` وأضف سؤالًا جديدًا داخل المصفوفة المناسبة للمرحلة.
- يتم التحقق تلقائيًا من سلامة جميع ملفات JSON عند كل Push أو Pull Request عبر GitHub Actions.
