# دليل الإعداد: لوحة التحكم و Supabase

هذا الدليل يشرح كيف تربط لوحة التحكم (`/admin`) بمشروع Supabase، خطوة بخطوة.

## اللي خلص

| الخطوة                                                                            | الحالة |
| --------------------------------------------------------------------------------- | ------ |
| إنشاء مشروع Supabase                                                              | ✅     |
| تشغيل ملف قاعدة البيانات `supabase/setup.sql`                                     | ✅     |
| رفع دالة النشر `publish` (Edge Function) وإيقاف **Verify JWT with legacy secret** | ✅     |
| عنوان المشروع والمفتاح العام في `app/lib/supabase-config.ts`                      | ✅     |
| حساب المدير، وإقفال التسجيل الجديد                                                | ✅     |
| مفتاح `GITHUB_TOKEN` في Supabase، وزر «نشر» يحدّث الموقع                           | ✅     |

## إذا احتجت تعيد خطوة

### 1. حساب المدير (أنت تسويه)

1. افتح Supabase ← **Authentication** ← **Users** ← **Add user** ← **Create new user**.
2. اكتب إيميلك وكلمة سر قوية **بنفسك**، وخل **Auto Confirm User** عليه صح.
   حوّل الكيبورد للإنجليزي، واكتب كلمة السر في Notepad أول عشان تشوفها، ثم انسخها والصقها.
3. في **SQL Editor** شغّل هذا السطر. يخلي كل الحسابات الموجودة مدراء، فشغله وحسابك هو الحساب الوحيد:

   ```sql
   insert into public.admins (user_id) select id from auth.users on conflict do nothing;
   ```

4. **Authentication** ← **Sign In / Providers**: طفّ **Allow new users to sign up** واحفظ.

### 2. ربط زر «نشر» مع GitHub (أنت تسويه)

1. في GitHub افتح: Settings ← Developer settings ← **Fine-grained tokens** ← **Generate new token**.
2. **Repository access**: اختر **Only select repositories** ← `saljutyli.github.io` بس.
3. **Permissions** ← **Actions**: اختر **Read and write**. لا تعطيه أي صلاحية ثانية.
4. انسخ المفتاح (token). **لا ترسله لأحد، ولا تحطه في الكود.**
   سوّ هذي الخطوة في متصفحك العادي (Chrome)، والصق المفتاح في Notepad أول وتأكد إنه يبدأ بـ `github_pat_`.
5. في Supabase: **Edge Functions** ← **Secrets** ← أضف:
   - Name: `GITHUB_TOKEN`
   - Value: المفتاح اللي نسخته
6. المفتاح له تاريخ انتهاء. إذا انتهى، سو مفتاح جديد وحدّث `GITHUB_TOKEN`.

### 3. أول دخول للوحة التحكم

1. افتح `https://saljutyli.github.io/admin` وسجل بإيميلك وكلمة السر.
2. أول مرة يطلع لك رمز QR. امسحه بتطبيق مصادقة في جوالك (مثل Google Authenticator أو Microsoft Authenticator)، واكتب الرمز اللي يطلع.
3. بعدها كل دخول يطلب كلمة السر + رمز من التطبيق.

## كيف تعدّل الموقع

1. عدّل من الأقسام في لوحة التحكم ← **حفظ المسودة**. الموقع ما يتغير.
2. **معاينة**: تشوف الموقع بالعربي والإنجليزي قبل النشر.
3. **نشر**: تنحفظ نسخة جديدة والموقع يتحدث خلال 2 إلى 3 دقائق.
4. **النسخ المنشورة**: تقدر ترجع أي نسخة قديمة للمسودة وتنشرها من جديد.

## ملاحظات أمان

- المفتاح العام (publishable key) في الكود عادي ومقصود: ما يسمح إلا باللي تسمح فيه قواعد قاعدة البيانات.
- **لا تحط** المفتاح السري (`sb_secret_...`) أو كلمة سر قاعدة البيانات أو مفتاح GitHub في الكود أبداً.
- الموقع نفسه ملفات ثابتة على GitHub Pages، فيشتغل حتى لو Supabase وقف.
- المشروع المجاني في Supabase يوقف (pause) إذا ما انستخدم أسبوع. الموقع يظل شغال، بس لوحة التحكم تحتاج تشغيله من جديد: افتح Supabase واضغط **Restore project**.
