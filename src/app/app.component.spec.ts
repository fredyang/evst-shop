import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideEvst } from '@evst/store';
import { AppComponent } from './app.component';
import { appBundle } from './app.bundle';

describe('AppComponent (EVST Shell)', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter([]),
        provideEvst({ devtools: false }),
        appBundle.provide(),
      ],
    }).compileComponents();
  });

  it('should create the application component', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });
});
