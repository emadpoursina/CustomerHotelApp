/*
 * Guest app strings (en, fa) and helpers. Classic script, no build step.
 * Shared survey and shell keys must match limesurvey/themes/hotel-classic/views/subviews/hotel/i18n.twig.
 * Persian text is a proposal pending the Persian copy review (plan R11).
 */
(function () {
  'use strict';

  var S = {
    en: {
      'brand.en': 'Kowsar Malekshahr Complex', 'brand.fa': 'مجتمع کوثر ملکشهر', 'brand.place': 'Tourism complex · Malekshahr, Isfahan', 'tagline': 'Your experience matters',
      'demo': 'Demo build', 'soon': 'Coming soon in the full app', 'menu': 'Menu', 'notifications': 'Notifications',
      'tab.home': 'Home', 'tab.nearby': 'Nearby', 'tab.rate': 'Rate', 'tab.dash': 'Dashboard', 'tab.services': 'Services', 'tab.stories': 'Guest stories', 'tab.health': 'Health', 'nav.main': 'Main',
      'title.home': 'Welcome', 'title.nearby': 'Nearby', 'title.rate': 'Rate your stay', 'title.dash': 'Dashboard', 'title.inbox': 'Feedback inbox', 'title.stories': 'Guest stories', 'title.health': 'Health',
      'greet.m': 'Good morning', 'greet.a': 'Good afternoon', 'greet.e': 'Good evening',
      'home.rate.t': 'Rate your stay', 'home.rate.d': 'Two minutes · anonymous',
      'home.stories.t': 'Guest stories', 'home.stories.d': 'Authentic experiences and stories shared by our guests.', 'home.stories.action': 'Read stories',
      'home.health.t': 'Health', 'home.health.d': 'Today’s steps (demo counter)',
      'home.services': 'Guest services', 'home.nearby': 'Nearby highlights', 'seeAll': 'See all',
      'qa.room': 'Room service', 'qa.house': 'Housekeeping', 'qa.wifi': 'Wi-Fi', 'qa.late': 'Late checkout', 'qa.concierge': 'Concierge', 'qa.spa': 'Spa',
      'd.mystay': 'My stay', 'd.room': 'Room service', 'd.wifi': 'Wi-Fi', 'd.settings': 'Settings', 'd.lang': 'Language', 'd.langLocked': 'Locked while the survey is open', 'd.soon': 'Soon', 'd.stories': 'Guest stories',
      'lang.en': 'English', 'lang.fa': 'فارسی',
      'dept.restaurant': 'Restaurant', 'dept.reception': 'Reception', 'dept.facilities': 'Facilities', 'dept.housekeeping': 'Housekeeping',
      'inbox.title': 'Feedback inbox', 'inbox.all': 'All', 'inbox.unread': 'Unread', 'inbox.pending': 'Pending', 'inbox.published': 'Published', 'inbox.private': 'Private',
      'inbox.empty': 'No feedback received yet', 'inbox.noMatch': 'No feedback matches the selected filters',
      'inbox.publish': 'Publish', 'inbox.keepPrivate': 'Keep private',
      'inbox.praise': 'Praise', 'inbox.complaint': 'Areas to improve', 'inbox.comment': 'Comment', 'inbox.noComment': 'No comments provided',
      'inbox.score': 'Overall %1/5 · NPS %2', 'inbox.submitted': 'Submitted %1',
      'time.now': 'just now', 'time.mins': '%1 minutes ago', 'time.hours': '%1 hours ago', 'time.days': '%1 days ago',
      'stories.empty.t': 'No stories yet', 'stories.empty.d': 'Guest stories will appear here once approved.',
      'stories.error.t': 'Stories unavailable', 'stories.error.d': 'Check the connection and try again.',
      'stories.retry': 'Try again', 'stories.more': 'Read more', 'stories.less': 'Show less',
      'health.steps': 'Today’s steps', 'health.of': 'of %1', 'health.goal': 'Daily goal: %1 steps',
      'health.left': '%1 to go', 'health.done': 'Goal reached', 'health.congrats': 'Well done — daily goal reached!',
      'health.demo': 'Demo', 'health.demo.d': 'This web demo does not read your phone’s pedometer. Tap below to try the screen. A native app would count real steps.',
      'health.add': 'Add %1 demo steps', 'health.reset': 'Reset today',
      'n.search': 'Search restaurants, cafés, places…', 'n.all': 'All', 'n.restaurant': 'Restaurants', 'n.cafe': 'Cafés', 'n.poi': 'Places of interest',
      'n.open': 'Open now', 'n.sort.dist': 'Nearest', 'n.sort.rating': 'Top rated', 'n.results': '%1 places', 'n.empty.t': 'No places match', 'n.empty.d': 'Try another word or clear the filters.',
      'n.clear': 'Clear filters', 'n.isOpen': 'Open', 'n.isClosed': 'Closed', 'n.min': '%1 min walk', 'n.hours': 'Hours', 'n.dir': 'Directions', 'n.call': 'Call', 'n.save': 'Save', 'n.demo': 'Demo data',
      'n.m': '%1 m', 'n.km': '%1 km', 'n.24h': 'Open 24 hours', 'n.sheet': 'Place details',
      'n.loading': 'Finding places nearby…', 'n.error.t': 'Places are unavailable', 'n.error.d': 'Check the connection and try again.', 'n.retry': 'Try again',
      'n.reviews': '%1 reviews', 'n.address': 'Address', 'n.today': 'Today', 'n.closedToday': 'Closed today', 'n.hoursUnknown': 'Hours not listed',
      'n.within': 'Within %1 of the complex', 'n.dataBy': 'Data', 'n.stale': 'Showing the last saved list',
      's.welcome.t': 'Your experience matters', 's.welcome.d': 'We would be delighted if you could take two minutes to share your experience with us.',
      's.time': 'About 2 minutes', 's.anon': 'Anonymous', 's.q9': '10 questions', 's.langNote': 'The survey stays in English once you start.',
      's.start': 'Start survey', 's.step': 'Question %1 of %2', 's.back': 'Back', 's.next': 'Continue', 's.submit': 'Submit',
      's.req': 'Required', 's.opt': 'Optional', 's.err': 'Please choose an answer to continue.', 's.placeholder': 'Write as much or as little as you like',
      's.e15.lo': 'Very poor', 's.e15.hi': 'Excellent', 's.e010.lo': 'Not at all likely', 's.e010.hi': 'Extremely likely',
      's.done.t': 'Thank you', 's.done.d': 'Thank you for taking the time to share your experience. Your feedback helps us make every stay more special.',
      's.done.home': 'Back to home', 's.done.nearby': 'Explore nearby',
      'db.view': 'Manager view (demo)', 'db.7': '7 days', 'db.30': '30 days', 'db.all': 'All', 'db.total': 'Responses', 'db.avg': 'Overall stay', 'db.nps': 'NPS',
      'db.cats': 'Satisfaction by category', 'db.n': 'n = %1', 'db.lang': 'Survey language', 'db.low': 'Low sample (%1 responses). Treat these numbers with care.',
      'db.updated': 'Updated %1', 'db.npsHelp': 'Promoters (9–10) minus detractors (0–6)', 'db.det': 'Detractors', 'db.pas': 'Passives', 'db.pro': 'Promoters', 'db.none': 'No responses in this period.',
      'db.privacy': 'Aggregates only. Guest comments are not shown here.',
      'db.unavailable': 'Dashboard data is not available yet. Start the refresh job and wait a few seconds.',
      'db.stale': 'Not refreshed since %1. Is the refresh job running?',
      'db.cat.overall': 'Overall stay', 'db.cat.cleanliness': 'Cleanliness', 'db.cat.comfort': 'Comfort', 'db.cat.staff': 'Staff', 'db.cat.breakfast': 'Breakfast', 'db.cat.facilities': 'Facilities'
    },
    fa: {
      'brand.en': 'Kowsar Malekshahr Complex', 'brand.fa': 'مجتمع کوثر ملکشهر', 'brand.place': 'مجتمع گردشگری · ملکشهر، اصفهان', 'tagline': 'تجربهٔ شما برای ما ارزشمند است',
      'demo': 'نسخهٔ نمایشی', 'soon': 'به‌زودی در نسخهٔ کامل', 'menu': 'منو', 'notifications': 'اعلان‌ها',
      'tab.home': 'خانه', 'tab.nearby': 'اطراف', 'tab.rate': 'نظرسنجی', 'tab.dash': 'داشبورد', 'tab.services': 'خدمات', 'tab.stories': 'داستان‌ها', 'tab.health': 'سلامت', 'nav.main': 'منوی اصلی',
      'title.home': 'خوش آمدید', 'title.nearby': 'اطراف مجتمع', 'title.rate': 'نظر شما دربارهٔ اقامت', 'title.dash': 'داشبورد', 'title.inbox': 'صندوق بازخورد', 'title.stories': 'داستان‌های مهمانان', 'title.health': 'سلامت',
      'greet.m': 'صبح بخیر', 'greet.a': 'روز بخیر', 'greet.e': 'عصر بخیر',
      'home.rate.t': 'به اقامت خود امتیاز دهید', 'home.rate.d': 'دو دقیقه · بدون نام',
      'home.stories.t': 'داستان‌های مهمانان', 'home.stories.d': 'تجربه‌ها و داستان‌های واقعی مهمانان ما.', 'home.stories.action': 'مشاهدهٔ داستان‌ها',
      'home.health.t': 'سلامت', 'home.health.d': 'گام‌های امروز (شمارش نمایشی)',
      'home.services': 'خدمات مهمانان', 'home.nearby': 'پیشنهادهای اطراف', 'seeAll': 'همه',
      'qa.room': 'سرویس اتاق', 'qa.house': 'نظافت', 'qa.wifi': 'وای‌فای', 'qa.late': 'تخلیهٔ دیرتر', 'qa.concierge': 'پذیرش', 'qa.spa': 'اسپا',
      'd.mystay': 'اقامت من', 'd.room': 'سرویس اتاق', 'd.wifi': 'وای‌فای', 'd.settings': 'تنظیمات', 'd.lang': 'زبان', 'd.langLocked': 'تا پایان نظرسنجی قابل تغییر نیست', 'd.soon': 'به‌زودی', 'd.stories': 'داستان‌ها',
      'lang.en': 'English', 'lang.fa': 'فارسی',
      'dept.restaurant': 'رستوران', 'dept.reception': 'پذیرش', 'dept.facilities': 'تاسیسات', 'dept.housekeeping': 'خانه‌داری',
      'inbox.title': 'صندوق بازخورد', 'inbox.all': 'همه', 'inbox.unread': 'خوانده‌نشده', 'inbox.pending': 'در انتظار بررسی', 'inbox.published': 'منتشرشده', 'inbox.private': 'خصوصی',
      'inbox.empty': 'هنوز بازخوردی ثبت نشده است', 'inbox.noMatch': 'بازخوردی با فیلترهای انتخابی پیدا نشد',
      'inbox.publish': 'انتشار', 'inbox.keepPrivate': 'خصوصی بماند',
      'inbox.praise': 'نقاط قوت', 'inbox.complaint': 'نکات قابل بهبود', 'inbox.comment': 'نظر', 'inbox.noComment': 'نظری ثبت نشده است',
      'inbox.score': 'امتیاز کلی %1 از ۵ · NPS %2', 'inbox.submitted': 'ثبت شده در %1',
      'time.now': 'همین حالا', 'time.mins': '%1 دقیقه پیش', 'time.hours': '%1 ساعت پیش', 'time.days': '%1 روز پیش',
      'stories.empty.t': 'هنوز داستانی منتشر نشده است', 'stories.empty.d': 'پس از تایید مدیریت، تجربه‌های مهمانان اینجا نمایش داده می‌شود.',
      'stories.error.t': 'داستان‌ها در دسترس نیست', 'stories.error.d': 'اتصال را بررسی کنید و دوباره تلاش کنید.',
      'stories.retry': 'تلاش دوباره', 'stories.more': 'ادامه مطلب', 'stories.less': 'بستن',
      'health.steps': 'گام‌های امروز', 'health.of': 'از %1', 'health.goal': 'هدف روزانه: %1 گام',
      'health.left': '%1 گام مانده', 'health.done': 'هدف امروز رسیده است', 'health.congrats': 'آفرین — هدف روزانه رسیده است!',
      'health.demo': 'نمایشی', 'health.demo.d': 'این نسخهٔ وب گام واقعی گوشی را نمی‌خواند. برای آزمودن صفحه از دکمهٔ زیر استفاده کنید. شمارش واقعی در اپلیکیشن موبایل انجام می‌شود.',
      'health.add': 'افزودن %1 گام نمایشی', 'health.reset': 'صفر کردن امروز',
      'n.search': 'جست‌وجوی رستوران، کافه، دیدنی‌ها…', 'n.all': 'همه', 'n.restaurant': 'رستوران‌ها', 'n.cafe': 'کافه‌ها', 'n.poi': 'دیدنی‌ها',
      'n.open': 'اکنون باز', 'n.sort.dist': 'نزدیک‌ترین', 'n.sort.rating': 'بهترین امتیاز', 'n.results': '%1 مکان', 'n.empty.t': 'مکانی پیدا نشد', 'n.empty.d': 'واژهٔ دیگری را امتحان کنید یا فیلترها را پاک کنید.',
      'n.clear': 'پاک کردن فیلترها', 'n.isOpen': 'باز', 'n.isClosed': 'بسته', 'n.min': '%1 دقیقه پیاده', 'n.hours': 'ساعت کار', 'n.dir': 'مسیر', 'n.call': 'تماس', 'n.save': 'ذخیره', 'n.demo': 'دادهٔ نمایشی',
      'n.m': '%1 متر', 'n.km': '%1 کیلومتر', 'n.24h': 'شبانه‌روزی', 'n.sheet': 'جزئیات مکان',
      'n.loading': 'در حال یافتن مکان‌های اطراف…', 'n.error.t': 'فهرست مکان‌ها در دسترس نیست', 'n.error.d': 'اتصال را بررسی کنید و دوباره تلاش کنید.', 'n.retry': 'تلاش دوباره',
      'n.reviews': '%1 نظر', 'n.address': 'نشانی', 'n.today': 'امروز', 'n.closedToday': 'امروز تعطیل', 'n.hoursUnknown': 'ساعت کاری ثبت نشده',
      'n.within': 'تا شعاع %1 از مجتمع', 'n.dataBy': 'داده', 'n.stale': 'آخرین فهرست ذخیره‌شده',
      's.welcome.t': 'تجربهٔ شما برای ما ارزشمند است', 's.welcome.d': 'خوشحال می‌شویم اگر دو دقیقه وقت بگذارید و تجربهٔ خود را با ما در میان بگذارید.',
      's.time': 'حدود ۲ دقیقه', 's.anon': 'بدون نام', 's.q9': '۱۰ پرسش', 's.langNote': 'پس از شروع، نظرسنجی به فارسی می‌ماند.',
      's.start': 'شروع نظرسنجی', 's.step': 'پرسش %1 از %2', 's.back': 'قبلی', 's.next': 'ادامه', 's.submit': 'ارسال',
      's.req': 'الزامی', 's.opt': 'اختیاری', 's.err': 'لطفاً برای ادامه یک گزینه را انتخاب کنید.', 's.placeholder': 'هر قدر که می‌خواهید بنویسید',
      's.e15.lo': 'بسیار ضعیف', 's.e15.hi': 'عالی', 's.e010.lo': 'اصلاً احتمال ندارد', 's.e010.hi': 'به احتمال بسیار زیاد',
      's.done.t': 'سپاسگزاریم', 's.done.d': 'از اینکه وقت گذاشتید و تجربهٔ خود را با ما در میان گذاشتید سپاسگزاریم. نظر شما به ما کمک می‌کند هر اقامت را ویژه‌تر کنیم.',
      's.done.home': 'بازگشت به خانه', 's.done.nearby': 'گشتی در اطراف',
      'db.view': 'نمای مدیریت (نمایشی)', 'db.7': '۷ روز', 'db.30': '۳۰ روز', 'db.all': 'همه', 'db.total': 'پاسخ‌ها', 'db.avg': 'اقامت کلی', 'db.nps': 'NPS',
      'db.cats': 'رضایت به تفکیک بخش', 'db.n': 'n = %1', 'db.lang': 'زبان نظرسنجی', 'db.low': 'نمونه کم است (%1 پاسخ). این اعداد را با احتیاط بخوانید.',
      'db.updated': 'به‌روزرسانی %1', 'db.npsHelp': 'مروجان (۹–۱۰) منهای منتقدان (۰–۶)', 'db.det': 'منتقدان', 'db.pas': 'خنثی', 'db.pro': 'مروجان', 'db.none': 'در این بازه پاسخی ثبت نشده است.',
      'db.privacy': 'فقط آمار کلی. نظرهای نوشتاری مهمانان اینجا نمایش داده نمی‌شود.',
      'db.unavailable': 'دادهٔ داشبورد هنوز آماده نیست. فرایند به‌روزرسانی را اجرا کنید و چند لحظه صبر کنید.',
      'db.stale': 'از %1 به‌روزرسانی نشده است. آیا فرایند به‌روزرسانی در حال اجراست؟',
      'db.cat.overall': 'اقامت کلی', 'db.cat.cleanliness': 'تمیزی اتاق', 'db.cat.comfort': 'راحتی اتاق', 'db.cat.staff': 'کارکنان', 'db.cat.breakfast': 'صبحانه', 'db.cat.facilities': 'امکانات'
    }
  };

  // t(key, ...args): %1, %2 are replaced. A missing key returns the key itself (never the other language).
  function t(key) {
    var lang = (document.documentElement.lang === 'fa') ? 'fa' : 'en';
    var v = Object.prototype.hasOwnProperty.call(S[lang], key) ? S[lang][key] : key;
    for (var i = 1; i < arguments.length; i++) {
      v = v.split('%' + i).join(String(arguments[i]));
    }
    return v;
  }

  // num(x, decimals): locale digits (R-13).
  function num(x, decimals) {
    var d = decimals || 0;
    var locale = (document.documentElement.lang === 'fa') ? 'fa-IR' : 'en-US';
    return new Intl.NumberFormat(locale, { minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
  }

  // fold(s): search key (R-11). Accents removed, Arabic letter variants unified, ZWNJ and tatweel removed.
  function fold(s) {
    return String(s)
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .toLowerCase()
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/‌/g, '')
      .replace(/ـ/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  window.HotelI18n = { S: S, t: t, num: num, fold: fold };
})();
