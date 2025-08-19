import { routes } from './app.routes';

describe('routes', () => {
  it('should be defined as an array', () => {
    expect(routes).toBeDefined();
    expect(Array.isArray(routes)).toBe(true);
  });

  it('should initially be empty', () => {
    expect(routes.length).toBe(0);
  });

  it('should be of type Routes', () => {
    expect(routes).toEqual([]);
  });
});