import { getAQIColorClass, getTimeForChart } from './functions';

describe('Utility Functions', () => {
  describe('getAQIColorClass', () => {
    test('returns "green" for AQI 0-50', () => {
      expect(getAQIColorClass(0)).toBe('green');
      expect(getAQIColorClass(25)).toBe('green');
      expect(getAQIColorClass(50)).toBe('green');
    });

    test('returns "light-green" for AQI 51-100', () => {
      expect(getAQIColorClass(51)).toBe('light-green');
      expect(getAQIColorClass(75)).toBe('light-green');
      expect(getAQIColorClass(100)).toBe('light-green');
    });

    test('returns "yellow" for AQI 101-200', () => {
      expect(getAQIColorClass(101)).toBe('yellow');
      expect(getAQIColorClass(150)).toBe('yellow');
      expect(getAQIColorClass(200)).toBe('yellow');
    });

    test('returns "orange" for AQI 201-300', () => {
      expect(getAQIColorClass(201)).toBe('orange');
      expect(getAQIColorClass(250)).toBe('orange');
      expect(getAQIColorClass(300)).toBe('orange');
    });

    test('returns "red" for AQI 301-400', () => {
      expect(getAQIColorClass(301)).toBe('red');
      expect(getAQIColorClass(350)).toBe('red');
      expect(getAQIColorClass(400)).toBe('red');
    });

    test('returns "dark-red" for AQI 401-500', () => {
      expect(getAQIColorClass(401)).toBe('dark-red');
      expect(getAQIColorClass(450)).toBe('dark-red');
      expect(getAQIColorClass(500)).toBe('dark-red');
    });

    test('returns empty string for AQI above 500', () => {
      expect(getAQIColorClass(501)).toBe('');
      expect(getAQIColorClass(1000)).toBe('');
    });

    test('returns empty string for negative AQI', () => {
      expect(getAQIColorClass(-1)).toBe('');
      expect(getAQIColorClass(-100)).toBe('');
    });

    test('handles boundary values correctly', () => {
      expect(getAQIColorClass(50)).toBe('green');
      expect(getAQIColorClass(50.1)).toBe('light-green');
      expect(getAQIColorClass(100)).toBe('light-green');
      expect(getAQIColorClass(100.1)).toBe('yellow');
      expect(getAQIColorClass(200)).toBe('yellow');
      expect(getAQIColorClass(200.1)).toBe('orange');
      expect(getAQIColorClass(300)).toBe('orange');
      expect(getAQIColorClass(300.1)).toBe('red');
      expect(getAQIColorClass(400)).toBe('red');
      expect(getAQIColorClass(400.1)).toBe('dark-red');
    });

    test('handles decimal AQI values', () => {
      expect(getAQIColorClass(25.5)).toBe('green');
      expect(getAQIColorClass(75.7)).toBe('light-green');
      expect(getAQIColorClass(150.3)).toBe('yellow');
      expect(getAQIColorClass(250.9)).toBe('orange');
      expect(getAQIColorClass(350.1)).toBe('red');
      expect(getAQIColorClass(450.8)).toBe('dark-red');
    });
  });

  describe('getTimeForChart', () => {
    test('formats timestamp to HH:MM:SS AM/PM format', () => {
      // Test with specific timestamp: Oct 11, 2023 10:30:45 AM
      const timestamp = 1697030445000;
      const result = getTimeForChart(timestamp);
      
      // Check format pattern (should be like "10:30:45 am" or "10:30:45 pm")
      expect(result).toMatch(/^\d{1,2}:\d{2}:\d{2} (am|pm)$/);
    });

    test('adds leading zero to minutes when needed', () => {
      // Create timestamp with minutes < 10
      const date = new Date(2023, 9, 11, 10, 5, 30); // Oct 11, 2023 10:05:30 AM
      const timestamp = date.getTime();
      const result = getTimeForChart(timestamp);
      
      expect(result).toContain(':05:');
    });

    test('handles midnight correctly', () => {
      const date = new Date(2023, 9, 11, 0, 15, 30); // Oct 11, 2023 12:15:30 AM
      const timestamp = date.getTime();
      const result = getTimeForChart(timestamp);
      
      expect(result).toContain('0:15:30 am');
    });

    test('handles noon correctly', () => {
      const date = new Date(2023, 9, 11, 12, 15, 30); // Oct 11, 2023 12:15:30 PM
      const timestamp = date.getTime();
      const result = getTimeForChart(timestamp);
      
      expect(result).toContain('12:15:30 pm');
    });

    test('handles afternoon hours correctly', () => {
      const date = new Date(2023, 9, 11, 15, 30, 45); // Oct 11, 2023 3:30:45 PM
      const timestamp = date.getTime();
      const result = getTimeForChart(timestamp);
      
      expect(result).toContain('15:30:45 pm');
    });

    test('handles morning hours correctly', () => {
      const date = new Date(2023, 9, 11, 9, 30, 15); // Oct 11, 2023 9:30:15 AM
      const timestamp = date.getTime();
      const result = getTimeForChart(timestamp);
      
      expect(result).toContain('9:30:15 am');
    });

    test('formats seconds correctly', () => {
      const date = new Date(2023, 9, 11, 10, 30, 5); // Oct 11, 2023 10:30:05 AM
      const timestamp = date.getTime();
      const result = getTimeForChart(timestamp);
      
      expect(result).toContain(':05 ');
    });

    test('handles single digit hours', () => {
      const date = new Date(2023, 9, 11, 5, 30, 45); // Oct 11, 2023 5:30:45 AM
      const timestamp = date.getTime();
      const result = getTimeForChart(timestamp);
      
      expect(result).toContain('5:30:45 am');
    });

    test('returns string type', () => {
      const timestamp = Date.now();
      const result = getTimeForChart(timestamp);
      
      expect(typeof result).toBe('string');
    });

    test('handles different timestamps consistently', () => {
      const timestamp1 = 1697030400000; // Specific time
      const timestamp2 = 1697116800000; // 24 hours later
      
      const result1 = getTimeForChart(timestamp1);
      const result2 = getTimeForChart(timestamp2);
      
      expect(result1).toMatch(/^\d{1,2}:\d{2}:\d{2} (am|pm)$/);
      expect(result2).toMatch(/^\d{1,2}:\d{2}:\d{2} (am|pm)$/);
      expect(result1).not.toBe(result2);
    });
  });
});
