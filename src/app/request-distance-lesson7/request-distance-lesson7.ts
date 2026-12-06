// מייבא יצירת קומפוננטה, קומפיוטד(-?), הזרקת תלויות ואותות לריאקטיביות של ההודעה.
import { Component, computed, inject, signal } from '@angular/core';
// מייבא תמיכה בטפסים ובקישור דו-כיווני באמצעות ngModel.
import { FormsModule } from '@angular/forms';
// מייבא את השירות שמספק שפה ובודק את מועד הגשת הבקשות.
import { Lesson7 } from '../lesson7';

// מגדיר את רכיב Angular ואת הקבצים והתלויות שבהם הוא משתמש.
@Component({
  // קובע את שם תג ה-HTML שבעזרתו ניתן להציג את הקומפוננטה.
  selector: 'app-request-distance-lesson7',
  // מאפשר להשתמש בטפסי Angular בתבנית.
  imports: [FormsModule],
  // מצביע על קובץ התבנית של טופס הבקשה.
  templateUrl: './request-distance-lesson7.html',
  // מצביע על קובץ העיצוב של טופס הבקשה.
  styleUrl: './request-distance-lesson7.css',
})
// מגדיר את הלוגיקה ואת מצב הטופס של בקשת הסיוע.
export class RequestDistanceLesson7 {
  // מקבל את שירות השיעור כדי להשתמש בשפה ובבדיקת התאריך שלו.
  private readonly lesson7 = inject(Lesson7);


  // בהתאם לשפה language בודק אם השפה שבשירות היא עברית או אנגלית ומאתחל את
  readonly language = signal<'He' | 'En'>(this.lesson7.language === 'He' ? 'He' : 'En');  
  // מזהה אם השפה היא עברית כדי לבחור תוויות והודעות בעברית.
  readonly isHebrew = computed(() => this.language() === 'He');
  // קובע את כיוון הכתיבה בהתאם לשפה.
  readonly direction = computed(() => this.isHebrew() ? 'rtl' : 'ltr');

  // שומר הודעת שליחה ומעדכן את התבנית כשהערך משתנה.
  readonly submissionMessage = signal('');

  setLanguage(language: 'He' | 'En'): void {
    this.language.set(language);
    this.lesson7.language = language;
  }

  // שומר את הערך שהמשתמש מזין בשדה השם.
  name = '';
  // שומר את הערך שהמשתמש מזין בשדה הטלפון.
  phone = '';
  // שומר את הערך שהמשתמש מזין בשדה הכתובת.
  address = '';
  // שומר את מספר הילדים או null אם עדיין לא הוזן ערך.
  numberOfChildren: number | null = null;
  // שומר את ההכנסה הממוצעת לנפש או null אם לא הוזן ערך.
  averageIncome: number | null = null;
  // שומר את הטקסט שהמשתמש מזין בשדה ההערות.
  comments = '';

  // מטפל בשליחת הטופס ובודק אם חלף מועד הגשת הבקשות.
  onSubmit(): void {
    // שולח לשירות את התאריך הנוכחי ומקבל מספר ימים אם המועד עבר.
    const daysPassed = this.lesson7.daysSinceApplicationDeadline(new Date());

    // אם המועד עדיין לא עבר, מנקה הודעה קודמת ומסיים.
    if (daysPassed === null) {
      this.submissionMessage.set('');
      return;
    }

    // בוחר הודעה בשפה הנוכחית ומשלב בה את מספר הימים שעברו.
    this.submissionMessage.set(
      // מציג הודעה בעברית אם שפת הטופס עברית.
      this.isHebrew()
        // מנסח את מספר הימים שעברו בעברית.
        ? `אנו מצטערים, עברו כבר ${daysPassed} ימים מזמן הגשת הבקשות`
        // מנסח את מספר הימים שעברו באנגלית.
        : `We’re sorry, ${daysPassed} days have passed since applications closed.`,
    );
  }
}