import { TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        RouterModule.forRoot([])
      ],
      declarations: [
        AppComponent
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
  it(`should have as title 'WorkshopTwin'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('WorkshopTwin');
<<<<<<< HEAD
=======
=======
  it(`should have as title 'eventhub'`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('eventhub');
>>>>>>> 6630fcb221bcb674754fd7707c248d026a228a1e
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
<<<<<<< HEAD
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, WorkshopTwin');
=======
<<<<<<< HEAD
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, WorkshopTwin');
=======
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, eventhub');
>>>>>>> 6630fcb221bcb674754fd7707c248d026a228a1e
>>>>>>> f5df84cc9a07acfb410a0432e4698b6b37b554d5
  });
});
