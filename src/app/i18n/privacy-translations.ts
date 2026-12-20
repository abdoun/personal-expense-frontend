type Translation = { de: string; ar: string; tr: string };

/**
 * Privacy-policy strings. Kept separate from the general UI translations so the
 * legal text is easy to review and update in one place. English is the key (and
 * the fallback); the German version is the legally binding one.
 */
export const privacyTranslations: Record<string, Translation> = {
  'Data protection information in accordance with the GDPR and the TDDDG': {
    de: 'Datenschutzhinweise gemäß DSGVO und TDDDG',
    ar: 'إشعارات الخصوصية وفقًا للائحة حماية البيانات العامة (GDPR) وقانون حماية البيانات في خدمات الاتصالات الرقمية (TDDDG)',
    tr: 'GDPR ve TDDDG uyarınca veri koruma bildirimi'
  },
  'This is a private, non-commercial demo application operated by Abdullah Alaswad as a hobby. The following information explains how personal data is processed when you visit and use this application, in line with the EU General Data Protection Regulation (GDPR/DSGVO) and the German Telecommunications Digital Services Data Protection Act (TDDDG, formerly TTDSG).': {
    de: 'Dies ist eine private, nichtkommerzielle Demo-Anwendung, die von Abdullah Alaswad als Hobby betrieben wird. Die folgenden Hinweise erläutern, welche personenbezogenen Daten beim Besuch und bei der Nutzung dieser Anwendung verarbeitet werden, entsprechend der EU-Datenschutz-Grundverordnung (DSGVO) und dem deutschen Telekommunikation-Digitale-Dienste-Datenschutz-Gesetz (TDDDG, ehemals TTDSG).',
    ar: 'هذا تطبيق تجريبي خاص غير تجاري يديره عبدالله الأسود كهواية. تشرح المعلومات التالية كيفية معالجة البيانات الشخصية عند زيارة هذا التطبيق واستخدامه، وفقًا للائحة حماية البيانات العامة للاتحاد الأوروبي (GDPR/DSGVO) وقانون حماية البيانات في خدمات الاتصالات الرقمية الألماني (TDDDG، المعروف سابقًا باسم TTDSG).',
    tr: 'Bu, Abdullah Alaswad tarafından bir hobi olarak işletilen özel, ticari olmayan bir demo uygulamasıdır. Aşağıdaki bilgiler, bu uygulamayı ziyaret edip kullanırken kişisel verilerin nasıl işlendiğini AB Genel Veri Koruma Yönetmeliği (GDPR/DSGVO) ve Alman Telekomünikasyon Dijital Hizmetler Veri Koruma Yasası (TDDDG, eski adıyla TTDSG) uyarınca açıklar.'
  },
  'Demo notice: do not enter real personal or financial data — use only fictional test values. The database may be cleared at any time.': {
    de: 'Demo-Hinweis: Geben Sie keine echten personenbezogenen oder Finanzdaten ein — verwenden Sie nur fiktive Testwerte. Die Datenbank kann jederzeit gelöscht werden.',
    ar: 'إشعار تجريبي: لا تُدخل بيانات شخصية أو مالية حقيقية — استخدم قيم اختبار وهمية فقط. يمكن مسح قاعدة البيانات في أي وقت.',
    tr: 'Demo uyarısı: Gerçek kişisel veya finansal veri girmeyin — yalnızca kurgusal test değerleri kullanın. Veritabanı herhangi bir zamanda silinebilir.'
  },

  '1. Controller': {
    de: '1. Verantwortlicher',
    ar: '1. الجهة المسؤولة',
    tr: '1. Sorumlu kişi'
  },
  'The controller for data processing within the meaning of Art. 13(1)(a) GDPR is:': {
    de: 'Verantwortlicher für die Datenverarbeitung im Sinne von Art. 13 Abs. 1 lit. a DSGVO ist:',
    ar: 'الجهة المسؤولة عن معالجة البيانات بالمعنى الوارد في المادة 13/1/أ من لائحة GDPR هي:',
    tr: 'GDPR Madde 13(1)(a) anlamında veri işlemeden sorumlu kişi:'
  },
  'Abdullah Alaswad, Kammerstr. 104, 47057 Duisburg, Germany · info@abdullah-alaswad.link': {
    de: 'Abdullah Alaswad, Kammerstr. 104, 47057 Duisburg, Deutschland · info@abdullah-alaswad.link',
    ar: 'عبدالله الأسود، شارع كامر 104، 47057 دويسبورغ، ألمانيا · info@abdullah-alaswad.link',
    tr: 'Abdullah Alaswad, Kammerstr. 104, 47057 Duisburg, Almanya · info@abdullah-alaswad.link'
  },
  'No data protection officer has been appointed. For all data protection matters, please use the contact details above.': {
    de: 'Es ist kein Datenschutzbeauftragter benannt. Für alle Datenschutzangelegenheiten wenden Sie sich bitte an die oben genannten Kontaktdaten.',
    ar: 'لم يتم تعيين مسؤول حماية بيانات. يرجى إرسال جميع المسائل المتعلقة بحماية البيانات إلى بيانات الاتصال المذكورة أعلاه.',
    tr: 'Veri koruma görevlisi atanmamıştır. Veri koruma ile ilgili tüm konular için yukarıdaki iletişim bilgilerini kullanın.'
  },

  '2. Data processed when you visit the site': {
    de: '2. Datenverarbeitung beim Besuch der Webseite',
    ar: '2. البيانات التي تُعالج عند زيارة الموقع',
    tr: '2. Siteyi ziyaret edildiğinde işlenen veriler'
  },
  'When you access this site, the web server automatically records information that your browser transmits, typically the IP address, date and time of the request, the requested page, browser type and version, and the operating system. This data is needed to deliver the site and to ensure stability and security. Legal basis: Art. 6(1)(f) GDPR (legitimate interest in the secure and reliable operation of the site). The log data is deleted as soon as it is no longer needed for these purposes.': {
    de: 'Beim Aufruf dieser Seite erfasst der Webserver automatisch Informationen, die Ihr Browser übermittelt. Dazu gehören typischerweise die IP-Adresse, Datum und Uhrzeit der Anfrage, die aufgerufene Seite, Browsertyp und -version sowie das Betriebssystem. Diese Daten sind für die Auslieferung der Seite sowie für Stabilität und Sicherheit erforderlich. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am sicheren und zuverlässigen Betrieb). Die Protokolldaten werden gelöscht, sobald sie für diese Zwecke nicht mehr benötigt werden.',
    ar: 'عند الوصول إلى هذا الموقع، يسجّل خادم الويب تلقائيًا المعلومات التي يرسلها متصفحك، وعادةً ما تشمل عنوان IP وتاريخ ووقت الطلب والصفحة المطلوبة ونوع المتصفح وإصدار ونظام التشغيل. هذه البيانات لازمة لتقديم الموقع وضمان استقراره وأمنه. الأساس القانوني: المادة 6/1/و من لائحة GDPR (المصلحة المشروعة في التشغيل الآمن والموثوق للموقع). تُحذف بيانات السجلات بمجرد عدم الحاجة إليها لهذه الأغراض.',
    tr: 'Bu siteye eriştiğinizde web sunucusu tarayıcınızın ilettiği bilgileri otomatik olarak kaydeder. Bunlar genellikle IP adresi, talebin tarih ve saati, istenen sayfa, tarayıcı türü ve sürümü ile işletim sistemini içerir. Bu veriler sitenin sunulması ve kararlılığı ile güvenliği için gereklidir. Hukuki dayanak: GDPR Madde 6(1)(f) (sitenin güvenli ve güvenilir işletilmesinde meşru menfaat). Kayıt verileri, bu amaçlar için artık gerekmediğinde silinir.'
  },

  '3. Data processed when you use the application': {
    de: '3. Datenverarbeitung bei der Nutzung der Anwendung',
    ar: '3. البيانات التي تُعالج عند استخدام التطبيق',
    tr: '3. Uygulama kullanıldığında işlenen veriler'
  },
  'When you create an account and use the application, the following data is processed: account data (username, email address, password), content you create (categories, and expenses with date, amount, category and notes), and your account notes. Passwords are handled by the backend and are not stored in plain text in the frontend. This processing serves the operation of the application and the functions you request. Legal basis: Art. 6(1)(f) GDPR (legitimate interest in operating the demo and providing the requested functions).': {
    de: 'Wenn Sie ein Konto erstellen und die Anwendung nutzen, werden folgende Daten verarbeitet: Kontodaten (Benutzername, E-Mail-Adresse, Passwort), von Ihnen erstellte Inhalte (Kategorien sowie Ausgaben mit Datum, Betrag, Kategorie und Notizen) und Ihre Kontonotizen. Passwörter werden vom Backend verarbeitet und im Frontend nicht im Klartext gespeichert. Diese Verarbeitung dient dem Betrieb der Anwendung und den von Ihnen angeforderten Funktionen. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am Betrieb der Demo und an der Bereitstellung der angeforderten Funktionen).',
    ar: 'عند إنشاء حساب واستخدام التطبيق، تُعالج البيانات التالية: بيانات الحساب (اسم المستخدم وعنوان البريد الإلكتروني وكلمة المرور)، والمحتوى الذي تنشئه (الفئات والمصروفات مع التاريخ والمبلغ والفئة والملاحظات)، وملاحظات حسابك. تُعالج كلمات المرور في الخلفية ولا تُخزن كنص عادي في الواجهة الأمامية. تُجرى هذه المعالجة لتشغيل التطبيق وتوفير الوظائف التي تطلبها. الأساس القانوني: المادة 6/1/و من لائحة GDPR (المصلحة المشروعة في تشغيل التطبيق التجريبي وتوفير الوظائف المطلوبة).',
    tr: 'Bir hesap oluşturup uygulamayı kullandığınızda şu veriler işlenir: hesap verileri (kullanıcı adı, e-posta adresi, şifre), oluşturduğunuz içerikler (kategoriler ve tarih, tutar, kategori ve notlarla giderler) ve hesap notlarınız. Şifreler arka uç tarafından işlenir ve ön yüzde düz metin olarak saklanmaz. Bu işleme, uygulamanın işletilmesi ve talep ettiğiniz işlevlerin sağlanması amacıyla yapılır. Hukuki dayanak: GDPR Madde 6(1)(f) (demo uygulamasını işletme ve istenen işlevleri sağlama konusundaki meşru menfaat).'
  },
  'The data is stored until you delete your account with the delete function. In demo operation the database may be reset or cleared at any time.': {
    de: 'Die Daten werden gespeichert, bis Sie Ihr Konto über die Löschfunktion entfernen. Im Demo-Betrieb kann die Datenbank jederzeit zurückgesetzt oder geleert werden.',
    ar: 'تُخزن البيانات حتى تحذف حسابك عبر وظيفة الحذف. وفي الوضع التجريبي يمكن إعادة ضبط قاعدة البيانات أو مسحها في أي وقت.',
    tr: 'Veriler, silme işleviyle hesabınızı silene kadar saklanır. Demo modunda veritabanı herhangi bir zamanda sıfırlanabilir veya temizlenebilir.'
  },

  '4. Browser storage (§ 25 TDDDG)': {
    de: '4. Browserspeicher (§ 25 TDDDG)',
    ar: '4. تخزين المتصفح (المادة 25 من قانون TDDDG)',
    tr: '4. Tarayıcı depolaması (TDDDG Madde 25)'
  },
  'Session storage: your login token (JWT) is kept in sessionStorage so that you remain signed in during your browser session. This is strictly necessary to provide the login service you requested (§ 25(2) no. 2 TDDDG) and is removed when the session ends.': {
    de: 'Session Storage: Ihr Anmelde-Token (JWT) wird im sessionStorage gespeichert, damit Sie während der Browsersitzung angemeldet bleiben. Dies ist zur Bereitstellung des von Ihnen angeforderten Anmeldedienstes zwingend erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG) und wird mit Ende der Sitzung gelöscht.',
    ar: 'تخزين الجلسة: يُحفظ رمز تسجيل الدخول (JWT) في sessionStorage لإبقائك مسجّلًا الدخول خلال جلسة المتصفح. وهذا ضروري تمامًا لتقديم خدمة تسجيل الدخول التي طلبتها (المادة 25/2/2 من قانون TDDDG)، ويُحذف عند انتهاء الجلسة.',
    tr: 'Oturum depolaması: Giriş belirteciniz (JWT), tarayıcı oturumunuz boyunca giriş yapmış kalmanız için sessionStorage içinde tutulur. Bu, talep ettiğiniz giriş hizmetini sağlamak için kesinlikle gereklidir (TDDDG Madde 25(2) No. 2) ve oturum sona erdiğinde silinir.'
  },
  'Local storage: your selected language is saved in localStorage so the setting is retained on your next visit. This convenience feature is only used after you give consent via the banner. The value stays on your device and is not transmitted to us or to third parties. You can change or withdraw your consent at any time via Privacy settings in the footer; this also clears the stored value.': {
    de: 'Local Storage: Ihre gewählte Sprache wird im localStorage gespeichert, damit die Einstellung beim nächsten Besuch erhalten bleibt. Diese Komfortfunktion wird erst nach Ihrer Einwilligung über den Hinweis verwendet. Der Wert verbleibt auf Ihrem Gerät und wird nicht an uns oder an Dritte übertragen. Sie können Ihre Einwilligung jederzeit über „Datenschutzeinstellungen" im Footer ändern oder widerrufen; dabei wird der gespeicherte Wert gelöscht.',
    ar: 'التخزين المحلي: تُحفظ اللغة التي اخترتها في localStorage حتى تبقى الإعداد محفوظًا عند زيارتك التالية. لا تُستخدم هذه الميزة الترفيهية إلا بعد موافقتك عبر التنبيه. تظل القيمة على جهازك ولا تُنقل إلينا أو إلى أطراف ثالثة. يمكنك تغيير موافقتك أو سحبها في أي وقت عبر «إعدادات الخصوصية» في التذييل؛ ويؤدي ذلك أيضًا إلى حذف القيمة المخزنة.',
    tr: 'Yerel depolama: Seçtiğiniz dil, bir sonraki ziyaretinizde ayarın korunması için localStorage içinde saklanır. Bu kolaylık özelliği yalnızca bildirim üzerinden onay verdikten sonra kullanılır. Değer yalnızca cihazınızda kalır ve bize veya üçüncü kişilere iletilmez. Onayınızı altbilgideki «Gizlilik ayarları» üzerinden dilediğiniz zaman değiştirebilir veya geri çekebilirsiniz; bu, saklanan değeri de siler.'
  },
  'Your consent decision is stored so that this notice is not shown again.': {
    de: 'Ihre Einwilligungsentscheidung wird gespeichert, damit dieser Hinweis nicht erneut angezeigt wird.',
    ar: 'تُحفظ قرار الموافقة لديك حتى لا يظهر هذا التنبيه مرة أخرى.',
    tr: 'Onay kararınız, bu bildirimin tekrar gösterilmemesi için saklanır.'
  },
  'Apart from these, the application does not set cookies and does not use analytics, tracking or advertising services.': {
    de: 'Darüber hinaus setzt die Anwendung keine Cookies und verwendet keine Analyse-, Tracking- oder Werbedienste.',
    ar: 'بخلاف ذلك، لا يضع التطبيق ملفات تعريف ارتباط ولا يستخدم خدمات التحليلات أو التتبع أو الإعلانات.',
    tr: 'Bunların dışında uygulama çerez (cookie) ayarlamaz ve analiz, izleme veya reklam hizmetleri kullanmaz.'
  },

  '5. Recipients': {
    de: '5. Empfänger',
    ar: '5. الجهات المستلمة للبيانات',
    tr: '5. Alıcılar'
  },
  'Personal data is not sold or disclosed to third parties for their own purposes. The data is processed by the operator and the hosting and backend infrastructure used to run this application. External links (e.g. GitHub) are governed by the privacy policy of the respective provider.': {
    de: 'Personenbezogene Daten werden nicht verkauft und nicht zu eigenen Zwecken an Dritte weitergegeben. Die Daten werden vom Betreiber sowie von der für den Betrieb genutzten Hosting- und Backend-Infrastruktur verarbeitet. Für externe Links (z. B. GitHub) gilt die Datenschutzerklärung des jeweiligen Anbieters.',
    ar: 'لا تُباع البيانات الشخصية ولا تُفشى لأطراف ثالثة لأغراضها الخاصة. تُعالج البيانات من قِبل المشغّل ومن قِبل البنية التحتية للاستضافة والخلفية المستخدمة لتشغيل هذا التطبيق. تخضع الروابط الخارجية (مثل GitHub) لسياسة الخصوصية الخاصة بالمزوّد المعني.',
    tr: 'Kişisel veriler satılmaz ve kendi amaçları için üçüncü kişilere açıklanmaz. Veriler, işletmeci ve bu uygulamayı çalıştırmak için kullanılan barındırma ve arka uç altyapısı tarafından işlenir. Harici bağlantılar (örn. GitHub) ilgili sağlayıcının gizlilik politikasına tabidir.'
  },

  '6. Your rights': {
    de: '6. Ihre Rechte',
    ar: '6. حقوقك',
    tr: '6. Haklarınız'
  },
  'Under the GDPR you have the right to access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20), and objection to processing based on legitimate interests (Art. 21). You may also withdraw consent at any time with effect for the future (Art. 7(3)). Please send requests to the contact details above.': {
    de: 'Nach der DSGVO haben Sie das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) sowie Widerspruch gegen die Verarbeitung aufgrund berechtigter Interessen (Art. 21). Sie können eine Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen (Art. 7 Abs. 3). Bitte richten Sie Anfragen an die oben genannten Kontaktdaten.',
    ar: 'وفقًا للائحة GDPR، لديك الحق في الوصول (المادة 15) والتصحيح (المادة 16) والحذف (المادة 17) وتقييد المعالجة (المادة 18) وقابلية نقل البيانات (المادة 20) والاعتراض على المعالجة المستندة إلى مصالح مشروعة (المادة 21). يمكنك أيضًا سحب الموافقة في أي وقت مع سريان الأثر للمستقبل (المادة 7/3). يرجى إرسال الطلبات إلى بيانات الاتصال المذكورة أعلاه.',
    tr: 'GDPR uyarınca erişim (Madde 15), düzeltme (Madde 16), silme (Madde 17), işlemeyi kısıtlama (Madde 18), veri taşınabilirliği (Madde 20) ve meşru menfaate dayalı işlemeye itiraz (Madde 21) haklarınız vardır. Ayrıca bir onayı, geleceğe yönelik olarak dilediğiniz zaman geri çekebilirsiniz (Madde 7(3)). Taleplerinizi yukarıdaki iletişim bilgilerine gönderin.'
  },

  '7. Right to lodge a complaint': {
    de: '7. Beschwerderecht',
    ar: '7. الحق في تقديم شكوى',
    tr: '7. Şikâyet hakkı'
  },
  'You have the right to lodge a complaint with a data protection supervisory authority (Art. 77 GDPR), in particular in the EU member state of your habitual residence, your place of work, or the place of the alleged infringement. For the operator based in Duisburg, the competent authority is: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW), Kavalleriestr. 2–4, 40213 Düsseldorf, Germany.': {
    de: 'Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (Art. 77 DSGVO), insbesondere in dem EU-Mitgliedstaat Ihres gewöhnlichen Aufenthalts, Ihres Arbeitsplatzes oder des vermuteten Verstoßes. Für den in Duisburg ansässigen Betreiber ist die zuständige Aufsichtsbehörde: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW), Kavalleriestr. 2–4, 40213 Düsseldorf, Deutschland.',
    ar: 'لديك الحق في تقديم شكوى إلى سلطة الإشراف على حماية البيانات (المادة 77 من لائحة GDPR)، لا سيما في دولة الاتحاد الأوروبي التي تقيم فيها عادةً أو مكان عملك أو مكان وقوع الانتهاك المزعوم. وبالنسبة للمشغّل المقيم في دويسبورغ، تكون السلطة المختصة هي: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW)، شارع Kavalleriestraße 2–4، 40213 دوسلدورف، ألمانيا.',
    tr: 'Bir veri koruma denetim makamına şikâyet etme hakkınız vardır (GDPR Madde 77); özellikle mutad ikametgâhınızın, iş yerinizin veya iddia edilen ihlalin gerçekleştiği yerin bulunduğu AB üye devletinde. Duisburg merkezli işletmeci için yetkili makam: Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW), Kavalleriestr. 2–4, 40213 Düsseldorf, Almanya.'
  },

  '8. External links': {
    de: '8. Externe Links',
    ar: '8. الروابط الخارجية',
    tr: '8. Harici bağlantılar'
  },
  'This application links to external websites (e.g. GitHub). We have no influence over their content and cannot accept liability for it. The respective operator is responsible. Please refer to their privacy policies.': {
    de: 'Diese Anwendung enthält Links zu externen Webseiten (z. B. GitHub). Auf deren Inhalte haben wir keinen Einfluss und können dafür keine Haftung übernehmen. Der jeweilige Betreiber ist verantwortlich. Bitte beachten Sie deren Datenschutzerklärungen.',
    ar: 'يحتوي هذا التطبيق على روابط إلى مواقع خارجية (مثل GitHub). ليس لنا تأثير على محتواها ولا يمكننا تحمّل المسؤولية تجاهها. الجهة المسؤولة هي المشغّل المعني. يرجى الرجوع إلى سياسات الخصوصية الخاصة بها.',
    tr: 'Bu uygulama harici web sitelerine (örn. GitHub) bağlantılar içerir. İçerikleri üzerinde etkimiz yoktur ve sorumluluk kabul edemeyiz. Sorumluluk ilgili işletmeciye aittir. Lütfen kendi gizlilik politikalarına bakın.'
  },

  '9. Status and changes': {
    de: '9. Stand und Änderungen',
    ar: '9. التاريخ الحالي والتعديلات',
    tr: '9. Güncellik ve değişiklikler'
  },
  'These privacy notes are current as of December 2026. Changes to the application or to the legal framework may require an update.': {
    de: 'Diese Datenschutzhinweise sind Stand Dezember 2026. Änderungen der Anwendung oder der Rechtslage können eine Aktualisierung erforderlich machen.',
    ar: 'هذه الإشعارات محدّثة حتى ديسمبر 2026. قد تستلزم التعديلات على التطبيق أو على الإطار القانوني إجراء تحديث.',
    tr: 'Bu gizlilik bildirimi Aralık 2026 itibarıyla güncellidir. Uygulamadaki veya yasal çerçevedeki değişiklikler bir güncelleme gerektirebilir.'
  },
  'The German version is the legally binding one. The other languages are translations provided for convenience.': {
    de: 'Die deutsche Fassung ist die rechtlich verbindliche. Die anderen Sprachfassungen sind Übersetzungen zur besseren Verständlichkeit.',
    ar: 'النسخة الألمانية هي النسخة الملزمة قانونيًا. اللغات الأخرى هي ترجمات لتسهيل الفهم.',
    tr: 'Almanca sürüm yasal olarak bağlayıcıdır. Diğer diller, anlaşılması için sunulan çevirilerdir.'
  },

  'Read the full privacy notes': {
    de: 'Die vollständigen Datenschutzhinweise lesen',
    ar: 'اقرأ إشعارات الخصوصية الكاملة',
    tr: 'Tam gizlilik bildirimini okuyun'
  },
  'Imprint': {
    de: 'Impressum',
    ar: 'إشعار قانوني',
    tr: 'Künye'
  }
};
