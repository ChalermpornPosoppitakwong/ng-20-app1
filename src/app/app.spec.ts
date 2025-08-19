import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  let component: App;
  let fixture: any;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('should have title property set to ng-20-app1', () => {
    expect(component.title).toBe('ng-20-app1');
  });

  it('should render title in h1 tag', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, ng-20-app1');
  });

  it('should have app-root selector', () => {
    expect(component).toBeInstanceOf(App);
  });

  describe('ngOnInit', () => {
    it('should call initializeApp on ngOnInit', () => {
      const spy = jest.spyOn(component, 'initializeApp');
      component.ngOnInit();
      expect(spy).toHaveBeenCalled();
    });
  });

  describe('ngOnDestroy', () => {
    it('should call cleanupApp on ngOnDestroy', () => {
      const spy = jest.spyOn(component, 'cleanupApp');
      component.ngOnDestroy();
      expect(spy).toHaveBeenCalled();
    });
  });

  describe('initializeApp', () => {
    it('should initialize counter to 0', () => {
      component.initializeApp();
      expect(component.getCounterValue()).toBe(0);
    });
  });

  describe('cleanupApp', () => {
    it('should reset counter to 0', () => {
      component.incrementCounter();
      component.cleanupApp();
      expect(component.getCounterValue()).toBe(0);
    });
  });

  describe('incrementCounter', () => {
    it('should increment counter by 1 and return new value', () => {
      const result = component.incrementCounter();
      expect(result).toBe(1);
      expect(component.getCounterValue()).toBe(1);
    });

    it('should increment counter multiple times correctly', () => {
      component.incrementCounter();
      component.incrementCounter();
      const result = component.incrementCounter();
      expect(result).toBe(3);
    });
  });

  describe('getCounterValue', () => {
    it('should return current counter value', () => {
      expect(component.getCounterValue()).toBe(0);
    });

    it('should return updated counter value after increment', () => {
      component.incrementCounter();
      expect(component.getCounterValue()).toBe(1);
    });
  });
});
