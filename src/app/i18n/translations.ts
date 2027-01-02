import { privacyTranslations } from './privacy-translations';

export type Language = 'de' | 'en' | 'ar' | 'tr';

type Translation = { de: string; ar: string; tr: string };

/**
 * Keyed by the English source string so templates can simply wrap their text
 * in the `translate` pipe. English needs no entry — the key is the default.
 */
export const translations: Record<string, Translation> = {
  // Shell / navigation
  'Demo version': { de: 'Demo-Version', ar: 'نسخة تجريبية', tr: 'Demo sürümü' },
  'Demo version.': { de: 'Demo-Version.', ar: 'نسخة تجريبية.', tr: 'Demo sürümü.' },
  'Home': { de: 'Startseite', ar: 'الرئيسية', tr: 'Ana sayfa' },
  'Categories': { de: 'Kategorien', ar: 'الفئات', tr: 'Kategoriler' },
  'Expenses': { de: 'Ausgaben', ar: 'المصروفات', tr: 'Giderler' },
  'Reports': { de: 'Berichte', ar: 'التقارير', tr: 'Raporlar' },
  'My account': { de: 'Mein Konto', ar: 'حسابي', tr: 'Hesabım' },
  'Login': { de: 'Anmelden', ar: 'تسجيل الدخول', tr: 'Giriş yap' },
  'Sign in': { de: 'Anmelden', ar: 'تسجيل الدخول', tr: 'Giriş yap' },
  'Sign up': { de: 'Registrieren', ar: 'إنشاء حساب', tr: 'Kayıt ol' },
  'Contact': { de: 'Kontakt', ar: 'اتصل بنا', tr: 'İletişim' },
  'Do not enter personal or real data — use fictional test values only.': {
    de: 'Geben Sie keine persönlichen oder echten Daten ein — verwenden Sie nur fiktive Testwerte.',
    ar: 'لا تُدخل بيانات شخصية أو حقيقية — استخدم قيم اختبار وهمية فقط.',
    tr: 'Kişisel veya gerçek veriler girmeyin — yalnızca kurgusal test değerleri kullanın.'
  },
  'See the': { de: 'Siehe', ar: 'راجع', tr: 'Bkz.' },
  'privacy notes': { de: 'Datenschutzhinweise', ar: 'ملاحظات الخصوصية', tr: 'gizlilik notları' },
  'for details.': { de: 'für Details.', ar: 'للتفاصيل.', tr: 'için.' },
  'demo application': { de: 'Demo-Anwendung', ar: 'تطبيق تجريبي', tr: 'demo uygulaması' },
  'Abdullah Alaswad': { de: 'Abdullah Alaswad', ar: 'عبدالله الأسود', tr: 'Abdullah Alaswad' },
  'Germany': { de: 'Deutschland', ar: 'ألمانيا', tr: 'Almanya' },

  // Consent banner / footer settings
  'We use browser storage': {
    de: 'Wir verwenden Browserspeicher',
    ar: 'نحن نستخدم تخزين المتصفح',
    tr: 'Tarayıcı depolaması kullanıyoruz'
  },
  'This app uses sessionStorage to keep you signed in (strictly necessary). With your consent, it also stores your language preference in localStorage so it is remembered on your next visit. You can change or withdraw your decision at any time via Privacy settings in the footer.': {
    de: 'Diese App verwendet sessionStorage, damit Sie angemeldet bleiben (zwingend erforderlich). Mit Ihrer Einwilligung speichert sie außerdem Ihre Spracheinstellung im localStorage, damit sie beim nächsten Besuch erhalten bleibt. Sie können Ihre Entscheidung jederzeit über „Datenschutzeinstellungen" im Footer ändern oder widerrufen.',
    ar: 'تستخدم هذه التطبيق sessionStorage لإبقائك مسجّلًا الدخول (أمر ضروري تمامًا). وبموافقتك، تُخزّن أيضًا تفضيل اللغة لديك في localStorage ليتذكره عند زيارتك التالية. يمكنك تغيير قرارك أو سحبه في أي وقت عبر «إعدادات الخصوصية» في التذييل.',
    tr: 'Bu uygulama, giriş yapmış kalmanız için sessionStorage kullanır (kesinlikle gereklidir). Onayınızla, dil tercihinizi bir sonraki ziyaretinizde hatırlanması için localStorage içinde de saklar. Kararınızı dilediğiniz zaman altbilgideki «Gizlilik ayarları» üzerinden değiştirebilir veya geri çekebilirsiniz.'
  },
  'Accept': { de: 'Akzeptieren', ar: 'قبول', tr: 'Kabul et' },
  'Decline': { de: 'Ablehnen', ar: 'رفض', tr: 'Reddet' },
  'Privacy settings': {
    de: 'Datenschutzeinstellungen',
    ar: 'إعدادات الخصوصية',
    tr: 'Gizlilik ayarları'
  },

  // Home
  'A small demo app for recording everyday income and expenses, organizing them into categories, and reviewing where your money goes.': {
    de: 'Eine kleine Demo-App zum Erfassen von täglichen Einnahmen und Ausgaben, zum Organisieren in Kategorien und zum Nachverfolgen, wohin Ihr Geld fließt.',
    ar: 'تطبيق تجريبي صغير لتسجيل الدخل والمصروفات اليومية، وتنظيمها في فئات، ومتابعة أين تذهب أموالك.',
    tr: 'Günlük gelir ve giderleri kaydetmek, kategorilere düzenlemek ve paranızın nereye gittiğini görmek için küçük bir demo uygulaması.'
  },
  'This project is just an exercise in Angular and Symfony, running on a local home server as a hobby.': {
    de: 'Dieses Projekt ist nur eine Übung in Angular und Symfony und läuft als Hobby auf einem lokalen Heimserver.',
    ar: 'هذا المشروع مجرد تمرين على Angular و Symfony، يعمل على خادم منزلي محلي كهواية.',
    tr: 'Bu proje sadece Angular ve Symfony için bir alıştırmadır ve bir hobi olarak yerel bir ev sunucusunda çalışır.'
  },
  'Create a demo account': { de: 'Demo-Konto erstellen', ar: 'إنشاء حساب تجريبي', tr: 'Demo hesabı oluştur' },
  'Open source': { de: 'Open Source', ar: 'مفتوح المصدر', tr: 'Açık kaynak' },
  'Create categories such as food, transport or salary, then use them when recording entries.': {
    de: 'Erstellen Sie Kategorien wie Essen, Transport oder Gehalt und verwenden Sie diese beim Erfassen von Einträgen.',
    ar: 'أنشئ فئات مثل الطعام أو المواصلات أو الراتب، ثم استخدمها عند تسجيل الإدخالات.',
    tr: 'Yemek, ulaşım veya maaş gibi kategoriler oluşturun ve kayıtları girerken bunları kullanın.'
  },
  'Add amounts with a date and a category, browse your entries page by page, and edit or delete them.': {
    de: 'Erfassen Sie Beträge mit Datum und Kategorie, blättern Sie Seite für Seite durch Ihre Einträge und bearbeiten oder löschen Sie diese.',
    ar: 'أضف مبالغ مع تاريخ وفئة، وتصفح إدخالاتك صفحة بصفحة، وعدّلها أو احذفها.',
    tr: 'Tutarları bir tarih ve kategoriyle ekleyin, kayıtlarınızda sayfa sayfa gezinin ve düzenleyin veya silin.'
  },
  'Both the frontend and the backend source code are available on GitHub.': {
    de: 'Sowohl der Frontend- als auch der Backend-Quellcode ist auf GitHub verfügbar.',
    ar: 'كل من شيفرة الواجهة الأمامية والخلفية متاحة على GitHub.',
    tr: 'Hem ön yüz hem de arka yüz kaynak kodu GitHub üzerinde mevcut.'
  },
  'Frontend repository': { de: 'Frontend-Repository', ar: 'مستودع الواجهة الأمامية', tr: 'Ön yüz deposu' },
  'This application is for demonstration only.': {
    de: 'Diese Anwendung dient nur zur Demonstration.',
    ar: 'هذا التطبيق للعرض فقط.',
    tr: 'Bu uygulama yalnızca gösterim amaçlıdır.'
  },
  'Please do not enter personal or real financial data — the database may be reset at any time.': {
    de: 'Bitte geben Sie keine persönlichen oder echten Finanzdaten ein — die Datenbank kann jederzeit zurückgesetzt werden.',
    ar: 'يرجى عدم إدخال بيانات مالية شخصية أو حقيقية — قد تتم إعادة ضبط قاعدة البيانات في أي وقت.',
    tr: 'Lütfen kişisel veya gerçek finansal veriler girmeyin — veritabanı herhangi bir zamanda sıfırlanabilir.'
  },

  // Contact
  'This is an open-source demo project. For questions, bug reports or feature requests, please open an issue in the repository on GitHub.': {
    de: 'Dies ist ein Open-Source-Demoprojekt. Für Fragen, Fehlerberichte oder Funktionswünsche öffnen Sie bitte ein Issue im Repository auf GitHub.',
    ar: 'هذا مشروع تجريبي مفتوح المصدر. للأسئلة أو الإبلاغ عن الأخطاء أو طلب ميزات، يرجى فتح مشكلة في المستودع على GitHub.',
    tr: 'Bu açık kaynaklı bir demo projesidir. Sorular, hata bildirimleri veya özellik istekleri için GitHub deposunda bir sorun açın.'
  },
  'Email:': { de: 'E-Mail:', ar: 'البريد الإلكتروني:', tr: 'E-posta:' },
  'Website:': { de: 'Webseite:', ar: 'الموقع:', tr: 'Web sitesi:' },
  'Frontend:': { de: 'Frontend:', ar: 'الواجهة الأمامية:', tr: 'Ön yüz:' },
  'Backend:': { de: 'Backend:', ar: 'الواجهة الخلفية:', tr: 'Arka yüz:' },
  'Issues:': { de: 'Issues:', ar: 'المشكلات:', tr: 'Sorunlar:' },
  'Open an issue': { de: 'Issue öffnen', ar: 'فتح مشكلة', tr: 'Sorun aç' },
  'Privacy notes': { de: 'Datenschutzhinweise', ar: 'ملاحظات الخصوصية', tr: 'Gizlilik notları' },
  'This is a demo version. Do not use real names, email addresses, passwords, or financial data. Use only fictional test values. The database can be cleared at any time and the data is not intended to be private or permanent.': {
    de: 'Dies ist eine Demo-Version. Verwenden Sie keine echten Namen, E-Mail-Adressen, Passwörter oder Finanzdaten. Nutzen Sie nur fiktive Testwerte. Die Datenbank kann jederzeit geleert werden; die Daten sind nicht für Privatsphäre oder Dauerhaftigkeit gedacht.',
    ar: 'هذه نسخة تجريبية. لا تستخدم أسماء أو عناوين بريد إلكتروني أو كلمات مرور أو بيانات مالية حقيقية. استخدم قيم اختبار وهمية فقط. يمكن مسح قاعدة البيانات في أي وقت، والبيانات غير مخصصة للخصوصية أو الديمومة.',
    tr: 'Bu bir demo sürümüdür. Gerçek ad, e-posta adresi, şifre veya finansal veri kullanmayın. Yalnızca kurgusal test değerleri kullanın. Veritabanı herhangi bir zamanda temizlenebilir ve veriler özel veya kalıcı olmak için tasarlanmamıştır.'
  },

  // Shared labels / buttons
  'Name': { de: 'Name', ar: 'الاسم', tr: 'Ad' },
  'Notes': { de: 'Notizen', ar: 'ملاحظات', tr: 'Notlar' },
  'Notes:': { de: 'Notizen:', ar: 'ملاحظات:', tr: 'Notlar:' },
  'User': { de: 'Benutzer', ar: 'المستخدم', tr: 'Kullanıcı' },
  'Edit': { de: 'Bearbeiten', ar: 'تعديل', tr: 'Düzenle' },
  'Delete': { de: 'Löschen', ar: 'حذف', tr: 'Sil' },
  'Close': { de: 'Schließen', ar: 'إغلاق', tr: 'Kapat' },
  'Close and Refresh': { de: 'Schließen und aktualisieren', ar: 'إغلاق وتحديث', tr: 'Kapat ve yenile' },
  'Update': { de: 'Aktualisieren', ar: 'تحديث', tr: 'Güncelle' },
  'Count': { de: 'Anzahl', ar: 'العدد', tr: 'Sayı' },
  'Total': { de: 'Gesamt', ar: 'الإجمالي', tr: 'Toplam' },
  'Loading...': { de: 'Lädt...', ar: 'جار التحميل...', tr: 'Yükleniyor...' },
  'Previous': { de: 'Zurück', ar: 'السابق', tr: 'Önceki' },
  'Next': { de: 'Weiter', ar: 'التالي', tr: 'Sonraki' },
  'it is updated': { de: 'Es wurde aktualisiert.', ar: 'تم التحديث.', tr: 'Güncellendi.' },
  'sorry, the update was not successful!': {
    de: 'Entschuldigung, die Aktualisierung war nicht erfolgreich!',
    ar: 'عذراً، لم تكن العملية ناجحة!',
    tr: 'Üzgünüm, güncelleme başarılı olmadı!'
  },

  // Categories
  'Browse categories': { de: 'Kategorien durchsuchen', ar: 'تصفح الفئات', tr: 'Kategorilere göz at' },
  'title': { de: 'Titel', ar: 'العنوان', tr: 'Başlık' },
  'Edit/Add Category': { de: 'Kategorie bearbeiten/hinzufügen', ar: 'تعديل/إضافة فئة', tr: 'Kategori düzenle/ekle' },
  'name:': { de: 'Name:', ar: 'الاسم:', tr: 'Ad:' },
  'Category name': { de: 'Kategoriename', ar: 'اسم الفئة', tr: 'Kategori adı' },
  'User Detail': { de: 'Benutzerdetails', ar: 'تفاصيل المستخدم', tr: 'Kullanıcı detayları' },

  // Expenses
  'Browse Expenses': { de: 'Ausgaben durchsuchen', ar: 'تصفح المصروفات', tr: 'Giderlere göz at' },
  'All categories': { de: 'Alle Kategorien', ar: 'كل الفئات', tr: 'Tüm kategoriler' },
  'Notes contains': { de: 'Notizen enthalten', ar: 'ملاحظات تحتوي على', tr: 'Notlar içeriyor' },
  'Search notes': { de: 'Notizen suchen', ar: 'ابحث في الملاحظات', tr: 'Notlarda ara' },
  'Min quantity': { de: 'Mindestmenge', ar: 'أقل كمية', tr: 'Minimum miktar' },
  'Min': { de: 'Min', ar: 'الأدنى', tr: 'Min' },
  'Max quantity': { de: 'Höchstmenge', ar: 'أقصى كمية', tr: 'Maksimum miktar' },
  'Max': { de: 'Max', ar: 'الأقصى', tr: 'Maks' },
  'Date from': { de: 'Datum von', ar: 'تاريخ من', tr: 'Başlangıç tarihi' },
  'Date to': { de: 'Datum bis', ar: 'تاريخ إلى', tr: 'Bitiş tarihi' },
  'Sort by': { de: 'Sortieren nach', ar: 'ترتيب حسب', tr: 'Sıralama ölçütü' },
  'Default': { de: 'Standard', ar: 'الافتراضي', tr: 'Varsayılan' },
  'Date and time': { de: 'Datum und Uhrzeit', ar: 'التاريخ والوقت', tr: 'Tarih ve saat' },
  'Date and Time': { de: 'Datum und Uhrzeit', ar: 'التاريخ والوقت', tr: 'Tarih ve saat' },
  'Quantity': { de: 'Menge', ar: 'الكمية', tr: 'Miktar' },
  'Quantity:': { de: 'Menge:', ar: 'الكمية:', tr: 'Miktar:' },
  'Category': { de: 'Kategorie', ar: 'الفئة', tr: 'Kategori' },
  'Type': { de: 'Typ', ar: 'النوع', tr: 'Tür' },
  'All types': { de: 'Alle Typen', ar: 'كل الأنواع', tr: 'Tüm türler' },
  'Income': { de: 'Einnahme', ar: 'الدخل', tr: 'Gelir' },
  'Outcome': { de: 'Ausgabe', ar: 'المصروف', tr: 'Gider' },
  'Category:': { de: 'Kategorie:', ar: 'الفئة:', tr: 'Kategori:' },
  'Order': { de: 'Reihenfolge', ar: 'الترتيب', tr: 'Sıra' },
  'Asc': { de: 'Aufsteigend', ar: 'تصاعدي', tr: 'Artan' },
  'Desc': { de: 'Absteigend', ar: 'تنازلي', tr: 'Azalan' },
  'Apply': { de: 'Anwenden', ar: 'تطبيق', tr: 'Uygula' },
  'Clear': { de: 'Zurücksetzen', ar: 'مسح', tr: 'Temizle' },
  'Import data': { de: 'Daten importieren', ar: 'استيراد البيانات', tr: 'Verileri içe aktar' },
  'Import': { de: 'Importieren', ar: 'استيراد', tr: 'İçe aktar' },
  'Import expenses': { de: 'Ausgaben importieren', ar: 'استيراد المصروفات', tr: 'Giderleri içe aktar' },
  'Importing...': { de: 'Importiere...', ar: 'جارٍ الاستيراد...', tr: 'İçe aktarılıyor...' },
  'Importing batch': { de: 'Importiere Stapel', ar: 'جارٍ استيراد الدفعة', tr: 'Toplu içe aktarılıyor' },
  'Import complete.': { de: 'Import abgeschlossen.', ar: 'اكتمل الاستيراد.', tr: 'İçe aktarma tamamlandı.' },
  'Import failed.': { de: 'Import fehlgeschlagen.', ar: 'فشل الاستيراد.', tr: 'İçe aktarma başarısız.' },
  'Imported:': { de: 'Importiert:', ar: 'تم الاستيراد:', tr: 'İçe aktarılan:' },
  'Only .csv or .txt files are allowed.': {
    de: 'Nur Dateien mit der Endung .csv oder .txt sind erlaubt.',
    ar: 'الملفات بامتداد .csv أو .txt فقط مسموح بها.',
    tr: 'Yalnızca .csv veya .txt uzantılı dosyalara izin verilir.'
  },
  'Could not read the file.': {
    de: 'Die Datei konnte nicht gelesen werden.',
    ar: 'تعذر قراءة الملف.',
    tr: 'Dosya okunamadı.'
  },
  'Choose a CSV or TXT file': {
    de: 'CSV- oder TXT-Datei auswählen',
    ar: 'اختر ملف CSV أو TXT',
    tr: 'CSV veya TXT dosyası seçin'
  },
  'Selected file:': { de: 'Ausgewählte Datei:', ar: 'الملف المختار:', tr: 'Seçilen dosya:' },
  'Total rows': { de: 'Zeilen insgesamt', ar: 'إجمالي الصفوف', tr: 'Toplam satır' },
  'Valid rows': { de: 'Gültige Zeilen', ar: 'الصفوف الصالحة', tr: 'Geçerli satırlar' },
  'Invalid rows': { de: 'Ungültige Zeilen', ar: 'الصفوف غير الصالحة', tr: 'Geçersiz satırlar' },
  'New categories': { de: 'Neue Kategorien', ar: 'فئات جديدة', tr: 'Yeni kategoriler' },
  'Important: invalid rows were not imported.': {
    de: 'Wichtig: ungültige Zeilen wurden nicht importiert.',
    ar: 'مهم: لم تُستورد الصفوف غير الصالحة.',
    tr: 'Önemli: geçersiz satırlar içe aktarılmadı.'
  },
  'Row': { de: 'Zeile', ar: 'الصف', tr: 'Satır' },
  'Reason': { de: 'Grund', ar: 'السبب', tr: 'Neden' },
  'Import CSV help': {
    de: 'CSV- oder TXT-Datei mit den Spalten date_time, category, qty und notes (Komma oder Semikolon, Kopfzeile erforderlich). Datum als YYYY-MM-DD [HH:MM:SS] oder TT.MM.JJJJ, qty als ganze Zahl. Der category-Wert ist Text: unbekannte Namen werden automatisch als neue Kategorien angelegt. Ungültige Zeilen werden vor dem Import gemeldet und übersprungen.',
    ar: 'ملف CSV أو TXT بالأعمدة date_time و category و qty و notes (بفاصلة أو فاصلة منقوطة مع سطر عناوين). التاريخ بصيغة YYYY-MM-DD [HH:MM:SS] أو TT.MM.JJJJ و qty عددًا صحيحًا. عمود category نصي: تُضاف الأسماء غير الموجودة تلقائيًا كفئات جديدة. تُعرض الصفوف غير الصالحة قبل الاستيراد وتُتخطى.',
    tr: 'date_time, category, qty ve notes sütunlarını içeren CSV veya TXT dosyası (virgül veya noktalı virgül, başlık satırı gerekli). Tarih YYYY-MM-DD [HH:MM:SS] veya GG.AA.YYYY, qty tam sayı olmalıdır. category sütunu metindir: bulunmayan adlar otomatik olarak yeni kategori eklenir. Geçersiz satırlar içe aktarmadan önce raporlanır ve atlanır.'
  },
  'Invalid date_time (use YYYY-MM-DD HH:MM:SS or YYYY-MM-DD)': {
    de: 'Ungültiges date_time (YYYY-MM-DD HH:MM:SS oder YYYY-MM-DD)',
    ar: 'تاريخ/وقت غير صالح (YYYY-MM-DD HH:MM:SS أو YYYY-MM-DD)',
    tr: 'Geçersiz date_time (YYYY-MM-DD HH:MM:SS veya YYYY-MM-DD)'
  },
  'Invalid category (1-100 characters)': {
    de: 'Ungültige Kategorie (1-100 Zeichen)',
    ar: 'فئة غير صالحة (1-100 حرف)',
    tr: 'Geçersiz kategori (1-100 karakter)'
  },
  'Invalid qty (must be a whole number)': {
    de: 'Ungültige Menge (ganze Zahl erforderlich)',
    ar: 'كمية غير صالحة (يجب أن تكون عددًا صحيحًا)',
    tr: 'Geçersiz miktar (tam sayı olmalıdır)'
  },
  'Notes too long (max 255 characters)': {
    de: 'Notizen zu lang (max. 255 Zeichen)',
    ar: 'الملاحظات طويلة جدًا (بحد أقصى 255 حرفًا)',
    tr: 'Notlar çok uzun (en fazla 255 karakter)'
  },
  'Add': { de: 'Hinzufügen', ar: 'إضافة', tr: 'Ekle' },
  'Edit/Add Expense': { de: 'Ausgabe bearbeiten/hinzufügen', ar: 'تعديل/إضافة مصروف', tr: 'Gider düzenle/ekle' },
  'Date:': { de: 'Datum:', ar: 'التاريخ:', tr: 'Tarih:' },
  'Verification:': { de: 'Überprüfung:', ar: 'التحقق:', tr: 'Doğrulama:' },

  // User area
  'Userarea': { de: 'Benutzerbereich', ar: 'منطقة المستخدم', tr: 'Kullanıcı alanı' },
  'Logout': { de: 'Abmelden', ar: 'تسجيل الخروج', tr: 'Çıkış yap' },
  'Account settings': { de: 'Kontoeinstellungen', ar: 'إعدادات الحساب', tr: 'Hesap ayarları' },
  'Change password': { de: 'Passwort ändern', ar: 'تغيير كلمة المرور', tr: 'Şifre değiştir' },
  'Current password:': { de: 'Aktuelles Passwort:', ar: 'كلمة المرور الحالية:', tr: 'Mevcut şifre:' },
  'New password:': { de: 'Neues Passwort:', ar: 'كلمة مرور جديدة:', tr: 'Yeni şifre:' },
  'Confirm new password:': { de: 'Neues Passwort bestätigen:', ar: 'تأكيد كلمة المرور الجديدة:', tr: 'Yeni şifreyi onayla:' },
  'Repeat new password': { de: 'Neues Passwort wiederholen', ar: 'أعد إدخال كلمة المرور الجديدة', tr: 'Yeni şifreyi tekrarla' },
  'Update password': { de: 'Passwort aktualisieren', ar: 'تحديث كلمة المرور', tr: 'Şifreyi güncelle' },
  'Delete account': { de: 'Konto löschen', ar: 'حذف الحساب', tr: 'Hesabı sil' },
  'This removes your account, categories and expenses. This cannot be undone.': {
    de: 'Dies entfernt Ihr Konto, Ihre Kategorien und Ausgaben. Dies kann nicht rückgängig gemacht werden.',
    ar: 'سيؤدي هذا إلى حذف حسابك وفئاتك ومصروفاتك. لا يمكن التراجع عن ذلك.',
    tr: 'Bu işlem hesabınızı, kategorilerinizi ve giderlerinizi siler. Bu geri alınamaz.'
  },
  'Confirm password:': { de: 'Passwort bestätigen:', ar: 'تأكيد كلمة المرور:', tr: 'Şifreyi onayla:' },
  'Your password': { de: 'Ihr Passwort', ar: 'كلمة المرور الخاصة بك', tr: 'Şifreniz' },
  'Delete my account': { de: 'Mein Konto löschen', ar: 'حذف حسابي', tr: 'Hesabımı sil' },
  'Username:': { de: 'Benutzername:', ar: 'اسم المستخدم:', tr: 'Kullanıcı adı:' },
  'Password:': { de: 'Passwort:', ar: 'كلمة المرور:', tr: 'Şifre:' },
  'Create an account': { de: 'Konto erstellen', ar: 'إنشاء حساب', tr: 'Hesap oluştur' },
  'Notes (optional)': { de: 'Notizen (optional)', ar: 'ملاحظات (اختياري)', tr: 'Notlar (isteğe bağlı)' },
  'Back to login': { de: 'Zurück zur Anmeldung', ar: 'العودة لتسجيل الدخول', tr: 'Girişe dön' },
  'sorry, username or password is not right!': {
    de: 'Entschuldigung, Benutzername oder Passwort ist nicht richtig!',
    ar: 'عذراً، اسم المستخدم أو كلمة المرور غير صحيحة!',
    tr: 'Üzgünüm, kullanıcı adı veya şifre yanlış!'
  },
  'Account created. Please log in.': {
    de: 'Konto erstellt. Bitte melden Sie sich an.',
    ar: 'تم إنشاء الحساب. يرجى تسجيل الدخول.',
    tr: 'Hesap oluşturuldu. Lütfen giriş yapın.'
  },
  'Username or email is already registered.': {
    de: 'Benutzername oder E-Mail ist bereits registriert.',
    ar: 'اسم المستخدم أو البريد الإلكتروني مسجل بالفعل.',
    tr: 'Kullanıcı adı veya e-posta zaten kayıtlı.'
  },
  'Username, password and email are required.': {
    de: 'Benutzername, Passwort und E-Mail sind erforderlich.',
    ar: 'اسم المستخدم وكلمة المرور والبريد الإلكتروني مطلوبة.',
    tr: 'Kullanıcı adı, şifre ve e-posta zorunludur.'
  },
  'Could not create the account. Please try again.': {
    de: 'Das Konto konnte nicht erstellt werden. Bitte versuchen Sie es erneut.',
    ar: 'تعذر إنشاء الحساب. يرجى المحاولة مرة أخرى.',
    tr: 'Hesap oluşturulamadı. Lütfen tekrar deneyin.'
  },
  'Password updated.': { de: 'Passwort aktualisiert.', ar: 'تم تحديث كلمة المرور.', tr: 'Şifre güncellendi.' },
  'Current and new password are required.': {
    de: 'Aktuelles und neues Passwort sind erforderlich.',
    ar: 'كلمة المرور الحالية والجديدة مطلوبة.',
    tr: 'Mevcut ve yeni şifre zorunludur.'
  },
  'Current password is not correct.': {
    de: 'Das aktuelle Passwort ist nicht richtig.',
    ar: 'كلمة المرور الحالية غير صحيحة.',
    tr: 'Mevcut şifre yanlış.'
  },
  'Could not update the password. Please try again.': {
    de: 'Das Passwort konnte nicht aktualisiert werden. Bitte versuchen Sie es erneut.',
    ar: 'تعذر تحديث كلمة المرور. يرجى المحاولة مرة أخرى.',
    tr: 'Şifre güncellenemedi. Lütfen tekrar deneyin.'
  },
  'New passwords do not match.': {
    de: 'Die neuen Passwörter stimmen nicht überein.',
    ar: 'كلمتا المرور الجديدتان غير متطابقتين.',
    tr: 'Yeni şifreler eşleşmiyor.'
  },
  'Password is required.': { de: 'Passwort ist erforderlich.', ar: 'كلمة المرور مطلوبة.', tr: 'Şifre zorunludur.' },
  'Password is not correct, or you can only delete your own account.': {
    de: 'Das Passwort ist nicht richtig, oder Sie können nur Ihr eigenes Konto löschen.',
    ar: 'كلمة المرور غير صحيحة، أو يمكنك حذف حسابك فقط.',
    tr: 'Şifre yanlış veya yalnızca kendi hesabınızı silebilirsiniz.'
  },
  'Could not delete the account. Please try again.': {
    de: 'Das Konto konnte nicht gelöscht werden. Bitte versuchen Sie es erneut.',
    ar: 'تعذر حذف الحساب. يرجى المحاولة مرة أخرى.',
    tr: 'Hesap silinemedi. Lütfen tekrar deneyin.'
  },
  'Account deleted.': { de: 'Konto gelöscht.', ar: 'تم حذف الحساب.', tr: 'Hesap silindi.' },

  // User detail
  'Active:': { de: 'Aktiv:', ar: 'نشط:', tr: 'Aktif:' },
  'on': { de: 'an', ar: 'تشغيل', tr: 'açık' },
  'off': { de: 'aus', ar: 'إيقاف', tr: 'kapalı' },

  // Reports
  'Expense Reports': { de: 'Ausgabenberichte', ar: 'تقارير المصروفات', tr: 'Gider raporları' },
  'Simple summary of your expenses by category, day, month and year.': {
    de: 'Einfache Zusammenfassung Ihrer Ausgaben nach Kategorie, Tag, Monat und Jahr.',
    ar: 'ملخص بسيط لمصروفاتك حسب الفئة واليوم والشهر والسنة.',
    tr: 'Giderlerinizin kategori, gün, ay ve yıla göre basit özeti.'
  },
  'Loading report data...': { de: 'Berichtsdaten werden geladen...', ar: 'جار تحميل بيانات التقرير...', tr: 'Rapor verileri yükleniyor...' },
  'Could not load report data.': {
    de: 'Die Berichtsdaten konnten nicht geladen werden.',
    ar: 'تعذر تحميل بيانات التقرير.',
    tr: 'Rapor verileri yüklenemedi.'
  },
  'Total expenses': { de: 'Ausgaben insgesamt', ar: 'إجمالي المصروفات', tr: 'Toplam gider' },
  'Total amount': { de: 'Gesamtbetrag', ar: 'المبلغ الإجمالي', tr: 'Toplam tutar' },
  'By category (chart)': { de: 'Nach Kategorie (Diagramm)', ar: 'حسب الفئة (مخطط)', tr: 'Kategoriye göre (grafik)' },
  'By year (chart)': { de: 'Nach Jahr (Diagramm)', ar: 'حسب السنة (مخطط)', tr: 'Yıla göre (grafik)' },
  'By month (chart)': { de: 'Nach Monat (Diagramm)', ar: 'حسب الشهر (مخطط)', tr: 'Aya göre (grafik)' },
  'No data.': { de: 'Keine Daten.', ar: 'لا توجد بيانات.', tr: 'Veri yok.' },
  'By category': { de: 'Nach Kategorie', ar: 'حسب الفئة', tr: 'Kategoriye göre' },
  'By year': { de: 'Nach Jahr', ar: 'حسب السنة', tr: 'Yıla göre' },
  'By month': { de: 'Nach Monat', ar: 'حسب الشهر', tr: 'Aya göre' },
  'By day': { de: 'Nach Tag', ar: 'حسب اليوم', tr: 'Güne göre' },
  'Year': { de: 'Jahr', ar: 'السنة', tr: 'Yıl' },
  'Month': { de: 'Monat', ar: 'الشهر', tr: 'Ay' },
  'Day': { de: 'Tag', ar: 'اليوم', tr: 'Gün' },
  'Unknown': { de: 'Unbekannt', ar: 'غير معروف', tr: 'Bilinmiyor' },
  'Total by category': { de: 'Gesamt nach Kategorie', ar: 'الإجمالي حسب الفئة', tr: 'Kategoriye göre toplam' },
  'Total by month': { de: 'Gesamt nach Monat', ar: 'الإجمالي حسب الشهر', tr: 'Aya göre toplam' },
  'Total by year': { de: 'Gesamt nach Jahr', ar: 'الإجمالي حسب السنة', tr: 'Yıla göre toplam' },

  // Reports additions
  'Select month': { de: 'Monat auswählen', ar: 'اختر الشهر', tr: 'Ay seçin' },
  'All months': { de: 'Alle Monate', ar: 'كل الأشهر', tr: 'Tüm aylar' },
  'Calendar': { de: 'Kalender', ar: 'التقويم', tr: 'Takvim' },
  'Sheet': { de: 'Tabelle', ar: 'جدول', tr: 'Tablo' },
  'Sheet expenses': { de: 'Ausgaben-Tabelle', ar: 'جدول المصروفات', tr: 'Gider tablosu' },
  'Weekday': { de: 'Wochentag', ar: 'اليوم', tr: 'Gün' },
  'No expenses for this month.': { de: 'Keine Ausgaben für diesen Monat.', ar: 'لا توجد مصروفات لهذا الشهر.', tr: 'Bu ay için gider yok.' },
  'Total (all time)': { de: 'Gesamt (gesamt)', ar: 'الإجمالي (الكل)', tr: 'Toplam (tümü)' },
  'Selected month': { de: 'Ausgewählter Monat', ar: 'الشهر المحدد', tr: 'Seçilen ay' },
  'Year filter': { de: 'Jahresfilter', ar: 'تصفية حسب السنة', tr: 'Yıl filtresi' },
  'All years': { de: 'Alle Jahre', ar: 'كل السنوات', tr: 'Tüm yıllar' },
  'Month filter': { de: 'Monatsfilter', ar: 'تصفية حسب الشهر', tr: 'Ay filtresi' },
  'All time': { de: 'Gesamte Zeit', ar: 'كل الوقت', tr: 'Tüm zamanlar' },
  'Sheet (Excel view)': { de: 'Tabelle (Excel-Ansicht)', ar: 'جدول (عرض إكسل)', tr: 'Tablo (Excel görünümü)' },
  'Day total': { de: 'Tagessumme', ar: 'مجموع اليوم', tr: 'Gün toplamı' },
  'last 30 days': { de: 'letzte 30 Tage', ar: 'آخر 30 يومًا', tr: 'son 30 gün' },
  'Export data': { de: 'Daten exportieren', ar: 'تصدير البيانات', tr: 'Verileri dışa aktar' },
  'Exporting...': { de: 'Exportieren...', ar: 'جارٍ التصدير...', tr: 'Dışa aktarılıyor...' },
  'Show filters': { de: 'Filter anzeigen', ar: 'إظهار عوامل التصفية', tr: 'Filtreleri göster' },
  'Hide filters': { de: 'Filter ausblenden', ar: 'إخفاء عوامل التصفية', tr: 'Filtreleri gizle' },
  'By month / by category': { de: 'Nach Monat / Kategorie', ar: 'حسب الشهر / الفئة', tr: 'Aya / kategoriye göre' },
  'By month (total)': { de: 'Nach Monat (Gesamt)', ar: 'حسب الشهر (الإجمالي)', tr: 'Aya göre (toplam)' },
  'Average': { de: 'Durchschnitt', ar: 'المتوسط', tr: 'Ortalama' },
  'Average / day': { de: 'Durchschnitt / Tag', ar: 'المتوسط / يوم', tr: 'Ortalama / gün' },
  'Average / month': { de: 'Durchschnitt / Monat', ar: 'المتوسط / شهر', tr: 'Ortalama / ay' },
  'active days': { de: 'aktive Tage', ar: 'أيام نشطة', tr: 'aktif günler' },
  'Security check:': { de: 'Sicherheitsprüfung:', ar: 'التحقق الأمني:', tr: 'Güvenlik kontrolü:' },
  'Refresh': { de: 'Aktualisieren', ar: 'تحديث', tr: 'Yenile' },
  'Type the characters': { de: 'Zeichen eingeben', ar: 'اكتب الأحرف', tr: 'Karakterleri yazın' },
  'Security check failed. Please try again.': { de: 'Sicherheitsprüfung fehlgeschlagen. Bitte versuchen Sie es erneut.', ar: 'فشل التحقق الأمني. يرجى المحاولة مرة أخرى.', tr: 'Güvenlik kontrolü başarısız. Lütfen tekrar deneyin.' },
  'Mon': { de: 'Mo', ar: 'الاثنين', tr: 'Pzt' },
  'Tue': { de: 'Di', ar: 'الثلاثاء', tr: 'Sal' },
  'Wed': { de: 'Mi', ar: 'الأربعاء', tr: 'Çar' },
  'Thu': { de: 'Do', ar: 'الخميس', tr: 'Per' },
  'Fri': { de: 'Fr', ar: 'الجمعة', tr: 'Cum' },
  'Sat': { de: 'Sa', ar: 'السبت', tr: 'Cmt' },
  'Sun': { de: 'So', ar: 'الأحد', tr: 'Paz' },

  // Privacy policy / legal notices (see privacy-translations.ts)
  ...privacyTranslations
};
