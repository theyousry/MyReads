export const shelves = ['currentlyReading', 'wantToRead', 'read']
export const copy = {
  en: {
    addBook:'Add my own book', editBook:'Edit book', bookName:'Book title', cover:'Cover image', description:'Description', note:'Personal note', rating:'My rating', unrated:'Not rated', shelf:'Shelf', save:'Save book', cancel:'Cancel', localOnly:'Personal books are saved in this browser.', imageError:'This image could not be opened. Try a JPG or PNG.', titleError:'Enter a book title.', storageError:'Could not save this book. Check your browser storage.', removeBook:'Delete this personal book and its notes?',
    name: 'MyReads', currentlyReading: 'Currently reading', wantToRead: 'Want to read', read: 'Read',
    none: 'Remove from shelves', move: 'Move to shelf', add: 'Find a book', back: 'Back to my shelves',
    search: 'Search the catalog', hint: 'Try art, programming, or travel.', loading: 'Loading…',
    noResults: 'No matching books. Try another search.', empty: 'No books on this shelf yet.',
    loadError: 'Your shelves could not be loaded.', searchError: 'The catalog could not be reached.',
    saveError: 'Your shelf change could not be saved.', retry: 'Try again', missing: 'Page not found'
  },
  ar: {
    addBook:'إضافة كتابي الخاص', editBook:'تعديل الكتاب', bookName:'اسم الكتاب', cover:'صورة الغلاف', description:'الوصف', note:'ملاحظتي الشخصية', rating:'تقييمي', unrated:'بدون تقييم', shelf:'الرف', save:'حفظ الكتاب', cancel:'إلغاء', localOnly:'تُحفظ كتبك الشخصية في هذا المتصفح.', imageError:'تعذّر فتح الصورة. جرّب صورة JPG أو PNG.', titleError:'أدخل اسم الكتاب.', storageError:'تعذّر حفظ الكتاب. تحقق من مساحة التخزين في المتصفح.', removeBook:'هل تريد حذف هذا الكتاب الشخصي وملاحظاته؟',
    name: 'مكتبتي', currentlyReading: 'أقرأ الآن', wantToRead: 'أريد قراءته', read: 'قرأته',
    none: 'إزالة من الرفوف', move: 'نقل إلى رف', add: 'ابحث عن كتاب', back: 'العودة إلى مكتبتي',
    search: 'ابحث في فهرس الكتب', hint: 'جرّب الفن أو البرمجة أو السفر.', loading: 'جارٍ التحميل…',
    noResults: 'لم نجد كتبًا مطابقة. جرّب عبارة أخرى.', empty: 'لا توجد كتب على هذا الرف بعد.',
    loadError: 'تعذّر تحميل رفوفك.', searchError: 'تعذّر الاتصال بفهرس الكتب.',
    saveError: 'تعذّر حفظ التغيير على الرف.', retry: 'حاول مرة أخرى', missing: 'الصفحة غير موجودة'
  }
}

const terms = {
  فن:'Art', الفن:'Art', برمجة:'Programming', البرمجة:'Programming', سفر:'Travel', السفر:'Travel',
  تصميم:'Design', التصميم:'Design', تعليم:'Education', التعليم:'Education', تصوير:'Photography',
  شعر:'Poetry', فلسفة:'Philosophy', دراما:'Drama', رعب:'Horror', تمويل:'Finance',
  'ذكاء اصطناعي':'Artificial Intelligence', 'الذكاء الاصطناعي':'Artificial Intelligence',
  'خيال علمي':'Science Fiction', 'تطوير الويب':'Web Development', 'تسويق رقمي':'Digital Marketing'
}
export function catalogQuery(value) {
  const query = value.trim()
  return terms[query.replace(/[\u064B-\u0652\u0640]/g, '')] || query
}
