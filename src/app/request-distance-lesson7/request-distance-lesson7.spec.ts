// מייבא כלי בדיקה ליצירה והרצה של קומפוננטת Angular.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// מייבא את הקומפוננטה שאותה בודקים.
import { RequestDistanceLesson7 } from './request-distance-lesson7';
// מייבא את השירות כדי להגדיר ולבדוק את ערכי השפה והתאריך.
import { Lesson7 } from '../lesson7';

// מרכז בדיקות התנהגות לקומפוננטת טופס הבקשה.
describe('RequestDistanceLesson7', () => {
  // מחזיק את מופע הקומפוננטה בבדיקות.
  let component: RequestDistanceLesson7;
  // מחזיק את סביבת התצוגה שבה הקומפוננטה נבדקת.
  let fixture: ComponentFixture<RequestDistanceLesson7>;
  // מחזיק את מופע השירות שבו משתמשת הקומפוננטה.
  let lesson7: Lesson7;

  // מכין לפני כל בדיקה את השירות, הקומפוננטה והתבנית שלה.
  beforeEach(async () => {
    // מגדיר את הקומפוננטה כתלות של סביבת הבדיקה.
    await TestBed.configureTestingModule({
      imports: [RequestDistanceLesson7],
    }).compileComponents();

    // מקבל את מופע השירות מתוך מערכת ההזרקה של Angular.
    lesson7 = TestBed.inject(Lesson7);
    // יוצר סביבת בדיקה לקומפוננטה.
    fixture = TestBed.createComponent(RequestDistanceLesson7);
    // שומר הפניה למופע הלוגיקה של הקומפוננטה.
    component = fixture.componentInstance;
    // מריץ זיהוי שינויים כדי לעבד את התבנית.
    fixture.detectChanges();
  });

  // מוודא שניתן ליצור את הקומפוננטה.
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // מוודא ששפת השירות קובעת את כיוון הטופס ואת הכותרת.
  it('should use the service language to set the form direction and labels', () => {
    // משנה את שפת השירות לעברית.
    lesson7.language = 'He';
    // הורס את מופע הקומפוננטה שנוצר לפני שינוי השפה.
    fixture.destroy();
    // יוצר מחדש את הקומפוננטה כדי שתיקרא השפה המעודכנת.
    fixture = TestBed.createComponent(RequestDistanceLesson7);
    // שומר את המופע החדש.
    component = fixture.componentInstance;
    // מעדכן את התצוגה לפי שפת הקומפוננטה החדשה.
    fixture.detectChanges();

    // מאתר את העוטף הראשי של הטופס בתבנית.
    const main = fixture.nativeElement.querySelector('main');
    // בודק שכיוון התצוגה בעברית הוא מימין לשמאל.
    expect(main.getAttribute('dir')).toBe('rtl');
    // בודק שהכותרת בעברית אכן מופיעה.
    expect(main.textContent).toContain('בקשת סיוע');
  });


  it('should update the full page when the language selection changes', () => {
    component.setLanguage('He');
    fixture.detectChanges();

    const main = fixture.nativeElement.querySelector('main');
    expect(main.getAttribute('dir')).toBe('rtl');
    expect(main.getAttribute('lang')).toBe('he');
    expect(main.textContent).toContain('הכנסה ממוצעת לנפש');

    component.setLanguage('En');
    fixture.detectChanges();

    expect(main.getAttribute('dir')).toBe('ltr');
    expect(main.getAttribute('lang')).toBe('en');
    expect(main.textContent).toContain('Average income per person');
  });
  

  // מוודא ששליחת הטופס מציגה הודעה הכוללת את מספר הימים שחושבו.
  it('should display the service deadline message on submit', () => {
    // מגדיר תאריך יעד בעבר כדי שהשירות יחזיר מספר ימים שעברו.
    lesson7.finalTest = '2024-01-01';
    // מחשב את מספר הימים הצפוי לפי התאריך הנוכחי של הבדיקה.
    const expectedDays = lesson7.daysSinceApplicationDeadline(new Date());

    // מפעיל את אותה פעולת שליחה שבה משתמש הטופס.
    component.onSubmit();

    // בודק שההודעה שמוצגת מכילה את מספר הימים שחושב.
    expect(component.submissionMessage()).toContain(String(expectedDays));
  });
});