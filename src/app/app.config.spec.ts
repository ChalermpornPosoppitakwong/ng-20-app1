import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { appConfig } from './app.config';

describe('appConfig', () => {
  it('should contain providers', () => {
    expect(appConfig.providers).toBeDefined();
    expect(Array.isArray(appConfig.providers)).toBe(true);
    expect(appConfig.providers.length).toBeGreaterThan(0);
  });

  it('should configure TestBed with appConfig providers', async () => {
    await TestBed.configureTestingModule({
      providers: appConfig.providers
    }).compileComponents();
    
    expect(TestBed).toBeDefined();
  });
});