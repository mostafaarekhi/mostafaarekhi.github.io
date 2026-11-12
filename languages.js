const siteLanguage = (() => {
 const languages = ['fa', 'en', 'tr', 'ar'];
 const url = new URL(location.href);
 const requested = url.searchParams.get('lang');
 const language = languages.includes(requested) ? requested : 'fa';
 const column = languages.indexOf(language);
 const translations = new Map([
  ['پورتفولیوی مصطفی آرخی؛ تدوین ویدیو و موشن گرافیک', 'Explore the video editing and motion design portfolio of Mostafa Arekhi.', 'Mostafa Arekhi’nin video kurgu ve hareketli grafik portfolyosu.', 'أعمال مصطفى آرخي في مونتاج الفيديو وتصميم الموشن جرافيك.'],
  ['مصطفی آرخی | تدوین و موشن گرافیک', 'Mostafa Arekhi | Video Editing & Motion Design', 'Mostafa Arekhi | Video Kurgu ve Hareketli Grafik', 'مصطفى آرخي | مونتاج وموشن جرافيك'],
  ['رفتن به محتوای اصلی', 'Skip to content', 'İçeriğe geç', 'انتقل إلى المحتوى الرئيسي'],
  ['مصطفی آرخی، خانه', 'Mostafa Arekhi, home', 'Mostafa Arekhi, ana sayfa', 'مصطفى آرخي، الرئيسية'],
  ['باز کردن منو', 'Open menu', 'Menüyü aç', 'افتح القائمة'],
  ['بستن منو', 'Close menu', 'Menüyü kapat', 'أغلق القائمة'],
  ['منوی اصلی', 'Main navigation', 'Ana menü', 'القائمة الرئيسية'],
  ['زبان سایت', 'Site language', 'Site dili', 'لغة الموقع'],
  ['خانه', 'Home', 'Ana Sayfa', 'الرئيسية'],
  ['درباره من', 'About Me', 'Hakkımda', 'نبذة عني'],
  ['پروژه‌ها', 'Projects', 'Projeler', 'الأعمال'],
  ['خدمات', 'Services', 'Hizmetler', 'الخدمات'],
  ['تماس', 'Contact', 'İletişim', 'تواصل'],
  ['تدوینگر ویدیو و طراح موشن', 'Video Editor & Motion Designer', 'Video Kurgu ve Hareketli Grafik Tasarımı', 'مونتير فيديو ومصمم موشن جرافيك'],
  ['ایده‌ها را', 'I bring ideas', 'Fikirlere', 'أمنح الأفكار'],
  ['به حرکت درمی‌آورم', 'to life', 'hareket katıyorum', 'حياةً وحركة'],
  ['من مصطفی آرخی‌ام؛ با تدوین، ریتم و حرکت،', 'I’m Mostafa Arekhi.', 'Ben Mostafa Arekhi.', 'أنا مصطفى آرخي.'],
  ['ایده‌ها را به ویدیوهایی دیدنی تبدیل می‌کنم.', 'I use editing, rhythm and motion to turn ideas into videos worth watching.', 'Kurgu, ritim ve hareketle fikirleri izlemeye değer videolara dönüştürüyorum.', 'أحوّل الأفكار إلى فيديوهات تشدّ الانتباه بالمونتاج والإيقاع والحركة.'],
  ['از اولین کات تا آخرین فریم.', 'From the first cut to the final frame.', 'İlk kurgudan son kareye kadar.', 'من أول لقطة إلى آخر إطار.'],
  ['دیدن پروژه‌ها', 'View My Work', 'İşlerimi İncele', 'شاهد أعمالي'],
  ['نرم‌افزارهای من', 'My tools', 'Kullandığım yazılımlar', 'الأدوات التي أستخدمها'],
  ['مشاهده خدمات', 'Explore services', 'Hizmetlere göz at', 'تصفّح الخدمات'],
  ['نشان سه‌بعدی افتر افکت با مدار نئونی', '3D After Effects logo with a neon orbit', 'Neon halkalı üç boyutlu After Effects logosu', 'شعار أفتر إفكتس ثلاثي الأبعاد تحيط به حلقة نيون'],
  ['مهارت‌های من', 'My Skills', 'Becerilerim', 'مهاراتي'],
  ['پخش تایم‌لاین', 'Play timeline', 'Zaman çizelgesini oynat', 'شغّل الخط الزمني'],
  ['توقف تایم‌لاین', 'Pause timeline', 'Zaman çizelgesini duraklat', 'أوقف الخط الزمني مؤقتًا'],
  ['موقعیت تایم‌لاین', 'Timeline position', 'Zaman çizelgesindeki konum', 'الموضع على الخط الزمني'],
  ['موشن گرافیک', 'Motion Graphics', 'Hareketli Grafik', 'موشن جرافيك'],
  ['کامپوزیت', 'Compositing', 'Görüntü Birleştirme', 'تركيب المشاهد'],
  ['جلوه‌های بصری', 'Visual Effects', 'Görsel Efektler', 'المؤثرات البصرية'],
  ['تدوین ویدیو', 'Video Editing', 'Video Kurgu', 'مونتاج الفيديو'],
  ['همه پروژه‌ها', 'All Projects', 'Tüm Projeler', 'كل الأعمال'],
  ['اسلایدر نمونه‌کارها', 'Portfolio carousel', 'Portfolyo kaydırıcısı', 'معرض نماذج الأعمال'],
  ['اسلایدر', 'Carousel', 'Kaydırıcı', 'معرض قابل للتمرير'],
  ['ویدیوهای نمونه‌کار؛ حرکت با کلیدهای چپ و راست', 'Portfolio videos. Use the left and right arrow keys to browse.', 'Portfolyo videoları. Gezinmek için sağ ve sol ok tuşlarını kullanın.', 'نماذج فيديو. استخدم مفتاحَي السهم الأيمن والأيسر للتنقّل.'],
  ['نمونه‌کار {name}', 'Project {name}', '{name} projesi', 'مشروع {name}'],
  ['پخش نمونه‌کار {name}', 'Play {name}', '{name} videosunu oynat', 'شغّل فيديو {name}'],
  ['توقف نمونه‌کار {name}', 'Pause {name}', '{name} videosunu duraklat', 'أوقف فيديو {name} مؤقتًا'],
  ['نمونه‌کارهای قبلی', 'Previous projects', 'Önceki projeler', 'الأعمال السابقة'],
  ['قبلی', 'Previous', 'Önceki', 'السابق'],
  ['نمونه‌کارهای بعدی', 'Next projects', 'Sonraki projeler', 'الأعمال التالية'],
  ['بعدی', 'Next', 'Sonraki', 'التالي'],
  ['{range} از {total}', '{range} of {total}', '{total} projeden {range}', '{range} من أصل {total}'],
  ['{start} تا {end}', '{start}–{end}', '{start}–{end}', '{start} إلى {end}'],
  ['پخش ویدیو ممکن نشد. دوباره تلاش کن.', 'The video couldn’t play. Please try again.', 'Video oynatılamadı. Lütfen tekrar deneyin.', 'تعذّر تشغيل الفيديو. حاول مرة أخرى.'],
  ['دریافت یکی از ویدیوها ممکن نشد. صفحه را دوباره بارگذاری کن.', 'A video failed to load. Please refresh the page.', 'Videolardan biri yüklenemedi. Lütfen sayfayı yenileyin.', 'تعذّر تحميل أحد الفيديوهات. أعد تحميل الصفحة.'],
  ['مصطفی آرخی', 'Mostafa Arekhi', 'Mostafa Arekhi', 'مصطفى آرخي'],
  ['ریتم، رنگ، جزئیات', 'Rhythm, colour, detail', 'Ritim, renk, detay', 'الإيقاع، اللون، التفاصيل'],
  ['پشت این فریم‌ها،', 'Behind the frames', 'Bu karelerin arkasındaki isim', 'خلف هذه المشاهد'],
  ['من مصطفی‌ام.', 'I’m Mostafa.', 'Mostafa.', 'أنا مصطفى.'],
  ['تدوینگر ویدیو هستم و روی ویدیوهای تبلیغاتی، آموزشی و شبکه‌های اجتماعی کار می‌کنم. ریتم ویدیو، کات‌ها، رنگ و جزئیات تصویر برایم مهم‌اند.', 'I edit videos for advertising, education and social media. I pay close attention to pacing, cuts, colour and the little details that shape each shot.', 'Reklam, eğitim ve sosyal medya videoları kurguluyorum. Ritme, kesmelere, renge ve her kareyi şekillendiren ayrıntılara önem veriyorum.', 'أعمل في مونتاج الفيديوهات الإعلانية والتعليمية ومحتوى التواصل الاجتماعي. أهتم بإيقاع الفيديو وتوقيت القطع والألوان والتفاصيل التي تصنع الفرق في كل لقطة.'],
  ['هر پروژه را با توجه به موضوع و مخاطب خودش پیش می‌برم؛ با هدف رسیدن به نتیجه‌ای تمیز، روان و قابل‌فهم.', 'I shape each edit around its subject and audience, so the finished video feels polished, flows naturally and gets its message across.', 'Her projeyi konusuna ve hedef kitlesine göre şekillendiriyorum. Amacım temiz, akıcı ve anlaşılır bir video ortaya çıkarmak.', 'أتعامل مع كل مشروع بما يناسب موضوعه وجمهوره، ليخرج الفيديو متقنًا وسلسًا وتصل رسالته بوضوح.'],
  ['از پروژه‌ات بگو', 'Tell Me About Your Project', 'Projeni Anlat', 'حدّثني عن مشروعك'],
  ['از ایده تا خروجی', 'From Idea to Final Cut', 'Fikirden Son Teslime', 'من الفكرة إلى النسخة النهائية'],
  ['چه کاری می‌توانم برایت انجام دهم؟', 'How can I help with your project?', 'Projende sana nasıl yardımcı olabilirim?', 'كيف يمكنني مساعدتك في مشروعك؟'],
  ['تبلیغاتی، آموزشی و شبکه‌های اجتماعی؛ با تمرکز بر ریتم و روایت.', 'Editing for ads, educational videos and social media, with an ear for rhythm and an eye for story.', 'Reklam, eğitim ve sosyal medya videoları için ritmi ve anlatıyı öne çıkaran kurgu.', 'مونتاج للإعلانات والفيديوهات التعليمية ومحتوى التواصل، مع اهتمام بالإيقاع وطريقة سرد القصة.'],
  ['از ویدیوت بگو', 'Let’s Talk Video', 'Videonu Konuşalım', 'لنتحدّث عن الفيديو'],
  ['جان دادن به متن‌ها و عناصر تصویری برای انتقال روشن‌تر ایده‌ها.', 'I animate text and graphics to make ideas easier to understand.', 'Fikirleri daha anlaşılır kılmak için yazılara ve görsellere hareket katıyorum.', 'أحرّك النصوص والعناصر البصرية لتصل الأفكار بوضوح أكبر.'],
  ['ایده‌ات را به حرکت دربیار', 'Let’s Animate Your Idea', 'Fikrini Harekete Geçirelim', 'لنحرّك فكرتك'],
  ['طراحی تصویر', 'Visual Design', 'Görsel Tasarım', 'التصميم البصري'],
  ['آماده‌سازی و ویرایش عناصر گرافیکی هماهنگ با فضای ویدیو.', 'I create and refine graphic assets to fit the look and feel of your video.', 'Videonun tarzına uyum sağlayan grafik öğeleri hazırlıyor ve düzenliyorum.', 'أصمّم العناصر الجرافيكية وأعدّلها لتنسجم مع الطابع البصري للفيديو.'],
  ['درباره تصویرت صحبت کنیم', 'Let’s Talk Visuals', 'Görsel Tasarımı Konuşalım', 'لنتحدّث عن التصميم'],
  ['کامپوزیشن بعدی را با هم بسازیم', 'Let’s make something together', 'Birlikte bir şeyler üretelim', 'لنعمل معًا على مشروعك القادم'],
  ['ایده از تو،', 'Your idea,', 'Fikir senden,', 'الفكرة منك،'],
  ['حرکت از من.', 'brought to life.', 'hareket benden.', 'والحركة مني.'],
  ['برای صحبت درباره پروژه‌ات، از اینجا پیام بده.', 'Send me a message and tell me what you have in mind.', 'Aklındaki projeyi konuşmak için bana mesaj at.', 'راسلني وأخبرني بما تفكّر فيه لمشروعك.'],
  ['تلگرام', 'Telegram', 'Telegram', 'تيليجرام'],
  ['اینستاگرام', 'Instagram', 'Instagram', 'إنستغرام'],
  ['واتس‌اپ', 'WhatsApp', 'WhatsApp', 'واتساب'],
  ['ساخته‌شده با دقت، فریم به فریم', 'Made with care, frame by frame', 'Her karesinde özen var', 'بعناية، إطارًا بعد إطار'],
  ['بازگشت به بالا ↑', 'Back to top ↑', 'Başa dön ↑', 'العودة إلى الأعلى ↑'],
 ].map(row => [row[0], row[column]]));

 function translate(source, values = {}) {
  return (translations.get(source) ?? source).replace(/\{(\w+)\}/g, (token, key) => values[key] ?? token);
 }

 const direction = language === 'fa' || language === 'ar' ? 'rtl' : 'ltr';
 document.documentElement.lang = language;
 document.documentElement.dir = direction;
 const picker = document.querySelector('#site-language');
 picker.value = language;
 picker.addEventListener('change', () => {
  if (picker.value === 'fa') url.searchParams.delete('lang');
  else url.searchParams.set('lang', picker.value);
  location.assign(url);
 });

 if (language !== 'fa') {
  document.title = translate(document.title);
  const description = document.querySelector('meta[name="description"]');
  description.content = translate(description.content);
  const textNodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = textNodes.nextNode(); node; node = textNodes.nextNode()) {
   const source = node.data.trim();
   if (translations.has(source)) node.data = node.data.replace(source, translate(source));
  }
  for (const attribute of ['aria-label', 'aria-roledescription', 'alt']) {
   document.querySelectorAll(`[${attribute}]`).forEach(element => {
    const source = element.getAttribute(attribute);
    const project = /^(نمونه‌کار|پخش نمونه‌کار) (.+)$/.exec(source);
    const value = project ? translate(`${project[1]} {name}`, {name: project[2]}) : translate(source);
    element.setAttribute(attribute, value);
   });
  }
 }
 return { language, direction, translate };
})();
