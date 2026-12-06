// מייבא את הדקורטור שמסמן מחלקה כשירות של Angular.
import { Service } from '@angular/core';

// מסמן את המחלקה כשירות שניתן להזריק לקומפוננטות.
@Service()
// מספק את הגדרות שיעור 7 ואת חישוב הימים ממועד סגירת ההרשמה.
export class Lesson7 {
    // שומר את שפת הממשק; 'En' מציין אנגלית ו-'He' מציין עברית.
    language: string = 'En';
    // שומר את תאריך היעד האחרון להגשת בקשות בפורמט שנה-חודש-יום.
    finalTest: string = '2024-12-31';

    // מחזיר כמה ימים עברו מהמועד, או null אם הוא טרם עבר.
    daysSinceApplicationDeadline(currentDate: Date): number | null {
        // דוחה תאריך נוכחי שאינו תקין במקום לחשב תוצאה שגויה.
        if (Number.isNaN(currentDate.getTime())) {
            throw new RangeError('The current date must be valid.');
        }

        // בודק שתאריך היעד כתוב בפורמט YYYY-MM-DD ומפריד את חלקיו.
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(this.finalTest);
        // עוצר עם שגיאה אם התאריך אינו בפורמט המצופה.
        if (!match) {
            throw new RangeError('The application deadline must use YYYY-MM-DD format.');
        }

        // ממיר את רכיבי התאריך מטקסט למספרים.
        const year = Number(match[1]);
        const month = Number(match[2]);
        const day = Number(match[3]);
        // יוצר אובייקט תאריך; בחודש מפחיתים 1 כי JavaScript מונה חודשים מ-0.
        const deadline = new Date(year, month - 1, day);

        // מוודא ש-JavaScript לא גלגל תאריך לא תקין לחודש או ליום אחרים.
        if (
            // משווה את השנה שחזרה מהתאריך לשנה שהוגדרה.
            deadline.getFullYear() !== year ||
            // משווה את החודש שחזר לחודש שהוגדר.
            deadline.getMonth() !== month - 1 ||
            // משווה את היום שחזר ליום שהוגדר.
            deadline.getDate() !== day
        ) {
            // מדווח על תאריך יעד שאינו קיים בלוח השנה.
            throw new RangeError('The application deadline must be a valid calendar date.');
        }

        // ממיר תאריך למספר ימים מאז תחילת Unix, בלי תלות בשעת היום.
        const dayNumber = (date: Date) =>
            Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000;
        // מחשב את ההפרש בימים בין היום לבין תאריך היעד.
        const daysPassed = dayNumber(currentDate) - dayNumber(deadline);

        // מחזיר את מספר הימים רק כשהמועד עבר; אחרת אין הודעת איחור.
        return daysPassed > 0 ? daysPassed : null;
    }

    // :הסבר השורה
    // Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000;
    /*
    זה פונקציה מקומית שממירה תאריך למספר ימי Unix:
    Date.UTC(...) מחזיר את התאריך כזמן במילישניות מאז 1 בינואר 1970
    מחלקים ב־86_400_000, שהוא מספר המילישניות ביום
    כך מתקבל מספר שלם של ימים, בלי השפעת השעה, מספרי החודשים או אזור הזמן
    */
}
