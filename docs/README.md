# الأدلة والتوثيق

يضم هذا المجلد أدلة الاستخدام، وشروحات الإعداد، والأسئلة الشائعة، وقرارات التصميم الخاصة بالمشروعات.

اكتب التعليمات خطوة بخطوة، واذكر المتطلبات والإصدارات ذات الصلة، وحدّث الروابط عند تغيرها.

## نشر تطبيق «مِداد» عبر GitHub Pages

يستضيف هذا المجلد ملفات الواجهة الثابتة لتطبيق [«مِداد | مساعد المعلم التربوي»](../ai-in-education/teacher-assistant/web-app/README.md) (`index.html`، `styles.css`، `app.js`) مع ملف `.nojekyll` لتعطيل معالجة Jekyll.

### خطوات تفعيل النشر على GitHub
1. افتح المستودع على GitHub ثم انتقل إلى **Settings** ← **Pages**.
2. تحت **Build and deployment** اختر **Deploy from a branch**.
3. اختر الفرع **`main`** والمجلد **`/docs`** ثم اضغط **Save**.
4. بعد اكتمال البناء، سيظهر التطبيق على الرابط: `https://khat-arbi.github.io/Mustafa-Educational-AI-Projects/`.

> عند تعديل ملفات التطبيق في `ai-in-education/teacher-assistant/web-app/`، انسخ الملفات المحدّثة (`index.html`، `styles.css`، `app.js`) إلى مجلد `docs/` للحفاظ على تطابق النسخة المنشورة.
