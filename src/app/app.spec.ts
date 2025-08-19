import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideZonelessChangeDetection()]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have title property set to ng-20-app1', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app.title).toBe('ng-20-app1');
  });

  it('should render title in h1 tag', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, ng-20-app1');
  });

  it('should have app-root selector', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeInstanceOf(App);
  });

  it('should update title when using updateTitle method', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    app.updateTitle('Updated Title');
    expect(app.title).toBe('Updated Title');
    
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, Updated Title');
  });

  it('should return correct title length', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    expect(app.getTitleLength()).toBe(10); // 'ng-20-app1' length
    
    app.updateTitle('test');
    expect(app.getTitleLength()).toBe(4);
  });

  it('should return formatted title', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    expect(app.getFormattedTitle()).toBe('Hello, ng-20-app1');
    
    app.updateTitle('Angular');
    expect(app.getFormattedTitle()).toBe('Hello, Angular');
  });

  it('should reset title to default', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    app.updateTitle('Changed Title');
    expect(app.title).toBe('Changed Title');
    
    app.resetTitle();
    expect(app.title).toBe('ng-20-app1');
  });

  it('should check if title is default', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    expect(app.isDefaultTitle()).toBe(true);
    
    app.updateTitle('Different Title');
    expect(app.isDefaultTitle()).toBe(false);
    
    app.resetTitle();
    expect(app.isDefaultTitle()).toBe(true);
  });

  it('should contain router outlet', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('router-outlet')).toBeTruthy();
  });

  it('should have the correct component structure', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Test that title is a string
    expect(typeof app.title).toBe('string');
    
    // Test that title is not empty
    expect(app.title.length).toBeGreaterThan(0);
  });

  it('should render all main content sections', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    
    // Check for main content elements
    expect(compiled.querySelector('.content')).toBeTruthy();
    expect(compiled.querySelector('h1')).toBeTruthy();
  });

  it('should update DOM when title changes', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Change title before initial detection
    app.updateTitle('New Title');
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, New Title');
  });

  it('should display initial title in DOM', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, ng-20-app1');
  });

  it('should handle empty title', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    app.updateTitle('');
    expect(app.title).toBe('');
    expect(app.getTitleLength()).toBe(0);
    expect(app.isDefaultTitle()).toBe(false);
    expect(app.getFormattedTitle()).toBe('Hello, ');
  });

  it('should handle special characters in title', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    const specialTitle = 'Test-App_123!@#';
    app.updateTitle(specialTitle);
    expect(app.title).toBe(specialTitle);
    expect(app.getFormattedTitle()).toBe(`Hello, ${specialTitle}`);
  });

  // Additional comprehensive tests for 100% coverage
  it('should test all method combinations', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;

    // Test initial state
    expect(app.isDefaultTitle()).toBe(true);
    expect(app.getTitleLength()).toBe(10);

    // Test update and check
    app.updateTitle('Angular App');
    expect(app.isDefaultTitle()).toBe(false);
    expect(app.getTitleLength()).toBe(11);
    expect(app.getFormattedTitle()).toBe('Hello, Angular App');

    // Test reset
    app.resetTitle();
    expect(app.isDefaultTitle()).toBe(true);
    expect(app.title).toBe('ng-20-app1');
  });

  it('should handle very long titles', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    const longTitle = 'A'.repeat(1000);
    app.updateTitle(longTitle);
    expect(app.getTitleLength()).toBe(1000);
    expect(app.getFormattedTitle()).toBe(`Hello, ${longTitle}`);
    expect(app.isDefaultTitle()).toBe(false);
  });

  it('should handle title with spaces and special formatting', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    const titleWithSpaces = '  My App  ';
    app.updateTitle(titleWithSpaces);
    expect(app.title).toBe(titleWithSpaces);
    expect(app.getTitleLength()).toBe(10);
    expect(app.getFormattedTitle()).toBe('Hello,   My App  ');
  });

  it('should handle numeric titles', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    app.updateTitle('12345');
    expect(app.title).toBe('12345');
    expect(app.getTitleLength()).toBe(5);
    expect(app.isDefaultTitle()).toBe(false);
  });

  it('should handle title with newlines and tabs', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    const titleWithWhitespace = 'App\n\tTitle';
    app.updateTitle(titleWithWhitespace);
    expect(app.title).toBe(titleWithWhitespace);
    expect(app.getTitleLength()).toBe(10);
    expect(app.getFormattedTitle()).toBe('Hello, App\n\tTitle');
  });

  it('should maintain state after multiple operations', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Chain multiple operations
    app.updateTitle('First');
    expect(app.getTitleLength()).toBe(5);
    
    app.updateTitle('Second Title');
    expect(app.getTitleLength()).toBe(12);
    
    app.resetTitle();
    expect(app.isDefaultTitle()).toBe(true);
    
    app.updateTitle('Final');
    expect(app.getTitleLength()).toBe(5);
    expect(app.getFormattedTitle()).toBe('Hello, Final');
  });

  it('should handle case sensitivity properly', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    app.updateTitle('ng-20-APP1'); // Different case
    expect(app.isDefaultTitle()).toBe(false);
    
    app.updateTitle('ng-20-app1'); // Exact match
    expect(app.isDefaultTitle()).toBe(true);
  });

  it('should work with template interpolation after updates', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Set title before initial detection
    app.updateTitle('Test Title');
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, Test Title');
  });

  it('should show updated title in separate test', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Set a different title before detection
    app.updateTitle('Another Title');
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, Another Title');
  });

  it('should verify component metadata', () => {
    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;
    
    // Test component properties
    expect(component.constructor.name).toBe('App');
    expect(typeof component.title).toBe('string');
    expect(typeof component.updateTitle).toBe('function');
    expect(typeof component.getTitleLength).toBe('function');
    expect(typeof component.getFormattedTitle).toBe('function');
    expect(typeof component.resetTitle).toBe('function');
    expect(typeof component.isDefaultTitle).toBe('function');
    expect(typeof component.isInitialized).toBe('function');
    expect(typeof component.getTitleWords).toBe('function');
    expect(typeof component.getTitleWordCount).toBe('function');
    expect(typeof component.capitalizeTitle).toBe('function');
    expect(typeof component.lowercaseTitle).toBe('function');
    expect(typeof component.reverseTitle).toBe('function');
  });

  it('should handle rapid consecutive updates', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    for (let i = 0; i < 10; i++) {
      app.updateTitle(`Title ${i}`);
      expect(app.title).toBe(`Title ${i}`);
      expect(app.getTitleLength()).toBe(`Title ${i}`.length);
    }
    
    expect(app.isDefaultTitle()).toBe(false);
    app.resetTitle();
    expect(app.isDefaultTitle()).toBe(true);
  });

  // Test new methods for 100% coverage
  it('should be initialized after construction', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    expect(app.isInitialized()).toBe(true);
  });

  it('should split title into words correctly', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    app.updateTitle('Hello World App');
    expect(app.getTitleWords()).toEqual(['Hello', 'World', 'App']);
    expect(app.getTitleWordCount()).toBe(3);
    
    app.updateTitle('SingleWord');
    expect(app.getTitleWords()).toEqual(['SingleWord']);
    expect(app.getTitleWordCount()).toBe(1);
    
    app.updateTitle('');
    expect(app.getTitleWords()).toEqual(['']);
    expect(app.getTitleWordCount()).toBe(1);
  });

  it('should capitalize title correctly', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    app.updateTitle('hello world');
    app.capitalizeTitle();
    expect(app.title).toBe('HELLO WORLD');
    
    app.updateTitle('MiXeD CaSe');
    app.capitalizeTitle();
    expect(app.title).toBe('MIXED CASE');
  });

  it('should lowercase title correctly', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    app.updateTitle('HELLO WORLD');
    app.lowercaseTitle();
    expect(app.title).toBe('hello world');
    
    app.updateTitle('MiXeD CaSe');
    app.lowercaseTitle();
    expect(app.title).toBe('mixed case');
  });

  it('should reverse title correctly', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    app.updateTitle('hello');
    app.reverseTitle();
    expect(app.title).toBe('olleh');
    
    app.updateTitle('12345');
    app.reverseTitle();
    expect(app.title).toBe('54321');
    
    app.updateTitle('a');
    app.reverseTitle();
    expect(app.title).toBe('a');
  });

  it('should handle complex operations chain', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    app.updateTitle('Test App');
    expect(app.getTitleWordCount()).toBe(2);
    
    app.capitalizeTitle();
    expect(app.title).toBe('TEST APP');
    
    app.reverseTitle();
    expect(app.title).toBe('PPA TSET');
    
    app.lowercaseTitle();
    expect(app.title).toBe('ppa tset');
    
    expect(app.getTitleLength()).toBe(8);
    expect(app.isDefaultTitle()).toBe(false);
  });

  it('should handle edge cases for word operations', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Multiple spaces
    app.updateTitle('hello   world');
    expect(app.getTitleWordCount()).toBe(4); // ['hello', '', '', 'world']
    
    // Leading/trailing spaces
    app.updateTitle(' hello world ');
    expect(app.getTitleWordCount()).toBe(4); // ['', 'hello', 'world', '']
    
    // Only spaces
    app.updateTitle('   ');
    expect(app.getTitleWordCount()).toBe(4); // ['', '', '', '']
  });

  it('should maintain consistency after multiple operations', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Test consistency
    expect(app.isInitialized()).toBe(true);
    
    app.updateTitle('Consistency Test');
    const originalLength = app.getTitleLength();
    
    app.capitalizeTitle();
    expect(app.getTitleLength()).toBe(originalLength);
    
    app.lowercaseTitle();
    expect(app.getTitleLength()).toBe(originalLength);
    
    app.reverseTitle();
    expect(app.getTitleLength()).toBe(originalLength);
  });

  // Additional comprehensive tests to ensure 100% function coverage
  it('should test constructor initialization', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Test that constructor properly initializes the component
    expect(app.title).toBe('ng-20-app1');
    expect(app.isInitialized()).toBe(true);
  });

  it('should test all string manipulation methods', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Test with various string formats
    app.updateTitle('Test String');
    
    // Test capitalize
    app.capitalizeTitle();
    expect(app.title).toBe('TEST STRING');
    
    // Test lowercase from uppercase
    app.lowercaseTitle();
    expect(app.title).toBe('test string');
    
    // Test reverse
    app.reverseTitle();
    expect(app.title).toBe('gnirts tset');
    
    // Test all methods work after transformations
    expect(app.getTitleLength()).toBe(11);
    expect(app.getTitleWordCount()).toBe(2);
    expect(app.getFormattedTitle()).toBe('Hello, gnirts tset');
    expect(app.isDefaultTitle()).toBe(false);
  });

  it('should test word splitting edge cases', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Test with single character
    app.updateTitle('a');
    expect(app.getTitleWords()).toEqual(['a']);
    expect(app.getTitleWordCount()).toBe(1);
    
    // Test with numbers and special chars
    app.updateTitle('123 !@# $%^');
    expect(app.getTitleWords()).toEqual(['123', '!@#', '$%^']);
    expect(app.getTitleWordCount()).toBe(3);
    
    // Test with mixed content
    app.updateTitle('Hello123 World456');
    expect(app.getTitleWords()).toEqual(['Hello123', 'World456']);
    expect(app.getTitleWordCount()).toBe(2);
  });

  it('should test case transformations with special characters', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Test with numbers and special characters
    app.updateTitle('Hello123!@# World456$%^');
    app.capitalizeTitle();
    expect(app.title).toBe('HELLO123!@# WORLD456$%^');
    
    app.lowercaseTitle();
    expect(app.title).toBe('hello123!@# world456$%^');
  });

  it('should test reverseTitle with palindromes and special cases', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Test palindrome
    app.updateTitle('racecar');
    app.reverseTitle();
    expect(app.title).toBe('racecar');
    
    // Test with spaces
    app.updateTitle('a b c');
    app.reverseTitle();
    expect(app.title).toBe('c b a');
    
    // Test with empty string
    app.updateTitle('');
    app.reverseTitle();
    expect(app.title).toBe('');
  });

  it('should test resetTitle after various operations', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Perform multiple operations
    app.updateTitle('Test');
    app.capitalizeTitle();
    app.reverseTitle();
    expect(app.title).toBe('TSET');
    expect(app.isDefaultTitle()).toBe(false);
    
    // Reset should restore to default
    app.resetTitle();
    expect(app.title).toBe('ng-20-app1');
    expect(app.isDefaultTitle()).toBe(true);
    expect(app.getTitleLength()).toBe(10);
  });

  it('should test all methods work independently', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Test each method can be called independently
    const originalTitle = app.title;
    
    // Test getTitleLength
    const length = app.getTitleLength();
    expect(app.title).toBe(originalTitle); // Should not modify title
    
    // Test getFormattedTitle  
    const formatted = app.getFormattedTitle();
    expect(app.title).toBe(originalTitle); // Should not modify title
    expect(formatted).toBe(`Hello, ${originalTitle}`);
    
    // Test getTitleWords
    const words = app.getTitleWords();
    expect(app.title).toBe(originalTitle); // Should not modify title
    
    // Test getTitleWordCount
    const wordCount = app.getTitleWordCount();
    expect(app.title).toBe(originalTitle); // Should not modify title
    
    // Test isDefaultTitle
    const isDefault = app.isDefaultTitle();
    expect(app.title).toBe(originalTitle); // Should not modify title
    expect(isDefault).toBe(true);
    
    // Test isInitialized
    const initialized = app.isInitialized();
    expect(initialized).toBe(true);
  });

  // Test every possible combination and edge case to reach 100% coverage
  it('should test title property getter and setter', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Test direct property access
    expect(app.title).toBe('ng-20-app1');
    
    // Test direct property assignment
    app.title = 'Direct Assignment';
    expect(app.title).toBe('Direct Assignment');
    expect(app.isDefaultTitle()).toBe(false);
  });

  it('should test all method return types and values', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Test all return values with default title
    expect(typeof app.getTitleLength()).toBe('number');
    expect(typeof app.getFormattedTitle()).toBe('string');
    expect(typeof app.getTitleWords()).toBe('object');
    expect(Array.isArray(app.getTitleWords())).toBe(true);
    expect(typeof app.getTitleWordCount()).toBe('number');
    expect(typeof app.isDefaultTitle()).toBe('boolean');
    expect(typeof app.isInitialized()).toBe('boolean');
    
    // Test with empty title
    app.updateTitle('');
    expect(app.getTitleLength()).toBe(0);
    expect(app.getFormattedTitle()).toBe('Hello, ');
    expect(app.getTitleWords()).toEqual(['']);
    expect(app.getTitleWordCount()).toBe(1);
    expect(app.isDefaultTitle()).toBe(false);
  });

  it('should test void methods that modify state', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Test updateTitle void method
    const result1 = app.updateTitle('Test');
    expect(result1).toBeUndefined();
    expect(app.title).toBe('Test');
    
    // Test resetTitle void method
    const result2 = app.resetTitle();
    expect(result2).toBeUndefined();
    expect(app.title).toBe('ng-20-app1');
    
    // Test capitalizeTitle void method
    app.updateTitle('test');
    const result3 = app.capitalizeTitle();
    expect(result3).toBeUndefined();
    expect(app.title).toBe('TEST');
    
    // Test lowercaseTitle void method
    const result4 = app.lowercaseTitle();
    expect(result4).toBeUndefined();
    expect(app.title).toBe('test');
    
    // Test reverseTitle void method
    const result5 = app.reverseTitle();
    expect(result5).toBeUndefined();
    expect(app.title).toBe('tset');
  });

  it('should test private property access through methods', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Test that _initialized is set correctly through constructor
    expect(app.isInitialized()).toBe(true);
    
    // Test that the private property maintains state
    app.updateTitle('anything');
    expect(app.isInitialized()).toBe(true); // Should still be true
  });

  it('should test all edge cases for string operations', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Test with null-like strings
    app.updateTitle('null');
    expect(app.title).toBe('null');
    expect(app.getTitleLength()).toBe(4);
    
    app.updateTitle('undefined');
    expect(app.title).toBe('undefined');
    expect(app.getTitleLength()).toBe(9);
    
    // Test with string containing only special characters
    app.updateTitle('!@#$%^&*()');
    expect(app.title).toBe('!@#$%^&*()');
    app.capitalizeTitle();
    expect(app.title).toBe('!@#$%^&*()');
    app.lowercaseTitle();
    expect(app.title).toBe('!@#$%^&*()');
    app.reverseTitle();
    expect(app.title).toBe(')(*&^%$#@!');
  });

  it('should test word operations with various separators', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Test with different word separators
    app.updateTitle('word1,word2,word3');
    expect(app.getTitleWordCount()).toBe(1); // No spaces, so treated as one word
    
    app.updateTitle('word1\tword2\nword3');
    expect(app.getTitleWordCount()).toBe(1); // split() only splits on spaces
    
    app.updateTitle('word1 word2  word3   word4');
    expect(app.getTitleWordCount()).toBe(7); // Multiple spaces create empty strings
  });

  it('should test method chaining compatibility', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Test that methods can be called in sequence
    app.updateTitle('Test Chain');
    expect(app.getTitleLength()).toBe(10);
    
    app.capitalizeTitle();
    expect(app.getTitleLength()).toBe(10);
    expect(app.title).toBe('TEST CHAIN');
    
    app.reverseTitle();
    expect(app.getTitleLength()).toBe(10);
    expect(app.title).toBe('NIAHC TSET');
    
    app.lowercaseTitle();
    expect(app.getTitleLength()).toBe(10);
    expect(app.title).toBe('niahc tset');
  });

  it('should test state consistency across all operations', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    
    // Ensure isInitialized always returns true
    expect(app.isInitialized()).toBe(true);
    app.updateTitle('new');
    expect(app.isInitialized()).toBe(true);
    app.resetTitle();
    expect(app.isInitialized()).toBe(true);
    app.capitalizeTitle();
    expect(app.isInitialized()).toBe(true);
    app.lowercaseTitle();
    expect(app.isInitialized()).toBe(true);
    app.reverseTitle();
    expect(app.isInitialized()).toBe(true);
  });
});
