import { describe, it, expect } from 'vitest';
import { App } from '../../src/components/App.js';

describe('App', () => {
  it('should mount without errors', () => {
    expect(() => App.mount()).not.toThrow();
  });
});
