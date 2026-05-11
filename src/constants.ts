import { IMAGES } from './assets/images'

/** Placeholder Israeli number for demo — swap for production. */
export const PHONE_DISPLAY = '+972 (58) 500-7890'
export const PHONE_TEL = '+972585007890'

export const WHATSAPP_E164 = '972585007890'

export const ADDRESS = "רח' יעבץ 14, מאה שערים, ירושלים"

export const GALLERY_ITEMS = [
  {
    category: 'עוגות מעוצבות',
    title: 'Custom Cakes',
    blurb:
      'עוגות לאירועים — שכבות פרווה ובצק פריך שנלשים בעבודת יד, קרם וניל בורבון והתאמה צבעונית מלאה לקונספט שלך.',
    image: IMAGES.galleryCakes,
    alt: 'עוגה חגיגית רב־שכבתית עם פרחים מאכליים',
    objectPositionClass: 'object-[center_30%]',
    aspectClass: 'aspect-[3/5] w-full md:aspect-[10/13]',
  },
  {
    category: 'עוגות שמרים',
    title: 'Yeast Cakes',
    blurb:
      'שמרים איטיים, תסיסה ארוכת לילות וגלזורות קרמל בעדינות. טעימות מתקתקות ובעלות מרקם שמפתיע בכל ביס.',
    image: IMAGES.galleryYeast,
    alt: 'עוגות שמרים ובראנץ פרימום על משטח מעץ',
    objectPositionClass: 'object-[center_45%]',
    aspectClass: 'aspect-[3/5] w-full md:aspect-[10/13]',
  },
  {
    category: 'עוגיות בוטיק',
    title: 'Boutique Cookies',
    blurb:
      'גלזורות פרלינה צרפתיות, פרלינים פרוסים ובצק חמאה פריך שנאפה בקבוצות קטנות — לחווייה יומית מהודרת.',
    image: IMAGES.galleryCookies,
    alt: 'מארז עוגיות בוטיק מעוטרות פרלינים',
    objectPositionClass: 'object-[center_40%]',
    aspectClass: 'aspect-[3/5] w-full md:aspect-[10/13]',
  },
] as const

export const TESTIMONIALS = [
  {
    quote:
      'האריזה הרגישה שהגיעה לחתונה הפכה למרכז הוויזואלי בשולחן הקינוחים. הטקסטורות היו ממש כמו בספר מתכונים פרימיום.',
    name: 'נועם ושירה · חתונה בירושלים',
    tag: 'אירועים',
  },
  {
    quote:
      'שכבות מדויקות, פרגון לפירות ובצק פריך שנשבר בלי להתפורר יותר מדי. ההזמנה לשבת קבעה את הסטנדרט לשכונה.',
    name: 'מיכאל ברק · לקוח פרטי',
    tag: 'עוגות שמרים',
  },
  {
    quote:
      'אפילו ההורה שלי שנולד בשכונה אמר שהעוגיות הן “כמו בסדרה צרפתית”. יצאת צדיקה קטן.',
    name: 'לי כהן · קולקציה חוגגת',
    tag: 'קולקציה מוגבלת',
  },
  {
    quote:
      'תיאום מהיר דרך WhatsApp והגענו בתוך שעות לגרסת צמחונית מוקפדת עם קרם שקד ודבש — בלי הצהרות, רק ביצוע מוקפד.',
    name: 'עדי גורן · אירוח עסקי',
    tag: 'התאמות מאכל',
  },
] as const
