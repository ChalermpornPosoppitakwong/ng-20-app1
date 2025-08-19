describe('setup-jest', () => {
  it('should verify Jest setup configuration exists', () => {
    expect(window.CSS).toBeDefined();
  });

  it('should verify getComputedStyle is available', () => {
    expect(typeof window.getComputedStyle).toBe('function');
  });

  it('should verify document.doctype is set', () => {
    expect(document.doctype).toBeDefined();
  });

  it('should verify IntersectionObserver is mocked', () => {
    expect((globalThis as any).IntersectionObserver).toBeDefined();
    expect(typeof (globalThis as any).IntersectionObserver).toBe('function');
  });

  it('should create IntersectionObserver instance', () => {
    const observer = new (globalThis as any).IntersectionObserver(() => {});
    expect(observer).toBeDefined();
    expect(typeof observer.observe).toBe('function');
    expect(typeof observer.disconnect).toBe('function');
    expect(typeof observer.unobserve).toBe('function');
  });
});