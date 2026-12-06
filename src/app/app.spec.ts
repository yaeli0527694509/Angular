import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  // מוודא שכותרת טופס הבקשה מופיעה במסך הראשי.
  it('should render the request form title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    // בודק שהכותרת באנגלית מוצגת כשהשירות מוגדר כברירת מחדל לאנגלית.
    expect(compiled.querySelector('h1')?.textContent).toContain('Request for assistance');
  });
});