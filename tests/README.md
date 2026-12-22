<div dir="rtl">

# בדיקות D26 (חסימה במסך הסריקה)

הדף נבדק מקובץ `index.html` של ענף `gh-pages`. נדרשים Node ו-Playwright עם Chromium.

| קובץ | מה נבדק | תוצאה על a775f79 |
| :-- | :-- | :-- |
| `t_d26_display.js` | תצוגה בלבד, תשובת מנוע מדומה | 8/8 |
| `t_checker.js` | הדף מול המנוע (engine-api v11) שרץ מקומית | 70/70 |

הרצה: `node t_d26_display.js <נתיב ל-index.html>`

`t_checker.js` צריך תיקייה `tests/engine/` עם `engine.js` ו-`boot.js` (העתק מקומי של engine-api). **קוד המנוע לא נשמר במאגר הזה.**

</div>
