import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app';
import { routes } from './app.routes';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      // בדיקות הרכיב זקוקות ל־Router שמפעיל את קישורי התבנית.
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'Apartment-brokerage' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Apartment-brokerage');
  });

  // התבנית מציגה קישורי ניווט, ולכן בדיקת כותרת Hello הישנה אינה תואמת לה.
  it('should render navigation links with their routes', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const links = Array.from(compiled.querySelectorAll('a'));
    expect(links.map(link => link.getAttribute('href'))).toEqual(['/rent', '/sale', '/vocation', '/subscription']);
  });
});
