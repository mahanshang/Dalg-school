/*
  ====================================================================
  فایل تنظیمات دالگ اسکول (config.js)
  ====================================================================
  اینجا فقط "داده" است، نه کد پیچیده. برای اضافه کردن یک بخش جدید،
  کافیه یک آبجکت جدید مثل نمونه‌های زیر به آرایه SECTIONS اضافه کنی.
  نیازی به دست زدن به app.js یا style.css نیست.

  هر بخش این فیلدها رو داره:

  id       : یک شناسه یکتا و انگلیسی (بدون فاصله) مثل "store"
  group    : در کدام قسمت از صفحه نمایش داده بشه:
             "cards-main"   -> کارت‌های بزرگ بالای صفحه (فروشگاه، فیلم، برنامه درسی)
             "grid-main"    -> گرید آیکون‌های کوچک (حساب، رمز، دانلود و ...)
             "cards-social" -> کارت‌های پایینی (دوستان، گروه، اشتراک‌گذاری)
  icon     : مسیر آیکون. آیکون‌ها داخل پوشه‌ی icons/ هستند.
             می‌تونی فایل svg یا png خودتو با همین اسم جایگزین کنی
             یا مسیر جدیدی بدی، مثلا: "icons/store.svg"
  emoji    : (اختیاری) اگر آیکون تصویری نداشتی، این ایموجی جایگزینش میشه
  title    : عنوان بخش
  subtitle : توضیح کوتاه زیر عنوان
  link     : لینک واقعی بخش. اینجا رو با آدرس صفحه یا سایت خودت پر کن.
             مثلا: "store.html" یا "https://shop.dalg.ir"
             اگر فعلاً لینکی نداری، همین "#" رو نگه دار.
  target   : "_self" یعنی همین تب باز بشه، "_blank" یعنی تب جدید
  ====================================================================
*/

const SECTIONS = [

  // ---------- کارت‌های بزرگ اصلی ----------
  {
    id: "store",
    group: "cards-main",
    icon: "icons/store.svg",
    emoji: "🛒",
    title: "فروشگاه",
    subtitle: "مشاهده محصولات",
    link: "#",
    target: "_self"
  },
  {
    id: "video",
    group: "cards-main",
    icon: "icons/video.svg",
    emoji: "🎬",
    title: "یادگاری",
    subtitle: "یادگاری های که داشتیم",
    link: "#",
    target: "_self"
  },
  {
    id: "lesson",
    group: "cards-main",
    icon: "icons/lesson.svg",
    emoji: "📚",
    title: "برنامه درسی",
    subtitle: "برنامه هفتگی",
    link: "#",
    target: "_self"
  },

  // ---------- گرید دسترسی سریع ----------
  { id: "account",  group: "grid-main", icon: "icons/account.svg",  emoji: "👤",  title: "حساب",      link: "#" },
  { id: "password", group: "grid-main", icon: "icons/password.svg", emoji: "🔐",  title: "رمزگذاری",  link: "#" },
  { id: "download", group: "grid-main", icon: "icons/download.svg", emoji: "⬇️", title: "دانلود",     link: "#" },
  { id: "book",     group: "grid-main", icon: "icons/book.svg",     emoji: "📖",  title: "کتاب",       link: "#" },
  { id: "robot",    group: "grid-main", icon: "icons/robot.svg",    emoji: "🤖",  title: "ربات",       link: "#" },
  { id: "more",     group: "grid-main", icon: "icons/more.svg",     emoji: "➕",  title: "بیشتر",      link: "#" },
  { id: "notes",    group: "grid-main", icon: "icons/notes.svg",    emoji: "📝",  title: "یادداشت",    link: "#" },
  { id: "game",     group: "grid-main", icon: "icons/game.svg",     emoji: "🎮",  title: "بازی",       link: "#" },
  { id: "notify",   group: "grid-main", icon: "icons/notify.svg",   emoji: "🔔",  title: "اعلان",      link: "notify.html" },
  { id: "music",    group: "grid-main", icon: "icons/music.svg",    emoji: "🎵",  title: "موزیک",      link: "#" },

  // ---------- کارت‌های ارتباطی پایینی ----------
  {
    id: "friends",
    group: "cards-social",
    icon: "icons/friends.svg",
    emoji: "👥",
    title: "دوستان مدرسه‌ای",
    subtitle: "ورود",
    link: "#",
    target: "_self"
  },
  {
    id: "group",
    group: "cards-social",
    icon: "icons/group.svg",
    emoji: "👨‍🎓",
    title: "پیام‌رسان دالگ",
    subtitle: "ورود",
    link: "#",
    target: "_self"
  },
  {
    id: "share",
    group: "cards-social",
    icon: "icons/share.svg",
    emoji: "📤",
    title: "اشتراک‌گذاری",
    subtitle: "ارسال برنامه",
    link: "#",
    target: "_self"
  },

  /*
    ---------- نمونه‌ی اضافه کردن یک بخش جدید ----------
    فقط کافیه کامنت زیر رو بردار و اطلاعات رو عوض کنی:

  {
    id: "exam",
    group: "grid-main",
    icon: "icons/exam.svg",
    emoji: "📝",
    title: "امتحانات",
    link: "exam.html",
    target: "_self"
  },
  */

];