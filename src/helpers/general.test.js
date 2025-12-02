import { toOptimizedImage, isEmpty } from './general';

describe('general helpers', () => {
  describe('toOptimizedImage', () => {
    test('should return optimized image url', () => {
      const url = '/image.png';
      expect(toOptimizedImage(url)).toBe('/image.png?imgcdn=true');
    });

    test('should return original url if it is not relative', () => {
        const url = 'https://example.com/image.png';
        expect(toOptimizedImage(url)).toBe(url);
    });

    test('should handle undefined input gracefully', () => {
      expect(toOptimizedImage(undefined)).toBeUndefined();
    });

    test('should handle null input gracefully', () => {
        expect(toOptimizedImage(null)).toBeNull();
    });
  });

  describe('isEmpty', () => {
      test('should return true for empty string', () => {
          expect(isEmpty('')).toBe(true);
      });
      test('should return true for null', () => {
          expect(isEmpty(null)).toBe(true);
      });
      test('should return true for undefined', () => {
          expect(isEmpty(undefined)).toBe(true);
      });
  });
});
