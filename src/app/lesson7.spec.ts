// מייבא את מערכת הבדיקות וההזרקה של Angular.
import { TestBed } from '@angular/core/testing';
// מייבא את השירות שאותו בודקים.
import { Lesson7 } from './lesson7';

// מרכז בדיקות עבור השירות Lesson7.
describe('Lesson7', () => {
  // שומר את מופע השירות שמשמש בבדיקות.
  let service: Lesson7;

  // יוצר סביבת בדיקה ומזריק בה את השירות לפני כל בדיקה.
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Lesson7);
  });

  // מוודא שניתן ליצור את השירות.
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // בודק שהשירות מחזיר מספר ימים אחרי המועד ו-null ביום המועד או לפניו.
  it('should return the number of days since the deadline and null before or on it', () => {
    // מגדיר מועד יעד ידוע לצורך חישוב צפוי.
    service.finalTest = '2024-01-10';

    // שלושה ימים אחרי המועד צריכים להחזיר 3.
    expect(service.daysSinceApplicationDeadline(new Date(2024, 0, 13, 12))).toBe(3);
    // ביום המועד אין ימים שעברו מאז סגירת ההרשמה.
    expect(service.daysSinceApplicationDeadline(new Date(2024, 0, 10, 12))).toBeNull();
    // לפני מועד היעד השירות מחזיר null.
    expect(service.daysSinceApplicationDeadline(new Date(2024, 0, 9, 12))).toBeNull();
  });
});
