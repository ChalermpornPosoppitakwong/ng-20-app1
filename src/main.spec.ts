import { readFileSync } from 'fs';
import { join } from 'path';

describe('main.ts bootstrap', () => {
  it('should contain bootstrapApplication call', () => {
    const mainContent = readFileSync(join(__dirname, 'main.ts'), 'utf-8');
    expect(mainContent).toContain('bootstrapApplication');
    expect(mainContent).toContain('App');
    expect(mainContent).toContain('appConfig');
  });

  it('should have error handling for bootstrap', () => {
    const mainContent = readFileSync(join(__dirname, 'main.ts'), 'utf-8');
    expect(mainContent).toContain('.catch');
    expect(mainContent).toContain('console.error');
  });
});