import { getAQIColorClass, getTimeForChart } from './functions';

describe('Utility Functions', () => {
  describe('getAQIColorClass', () => {
    it('should return "text-green-600" for AQI 0-50', () => {
      expect(getAQIColorClass(25)).toBe('text-green-600');
      expect(getAQIColorClass(0)).toBe('text-green-600');
      expect(getAQIColorClass(50)).toBe('text-green-600');
    });

    it('should return "text-green-400" for AQI 51-100', () => {
      expect(getAQIColorClass(75)).toBe('text-green-400');
      expect(getAQIColorClass(51)).toBe('text-green-400');
      expect(getAQIColorClass(100)).toBe('text-green-400');
    });

    it('should return "text-yellow-500" for AQI 101-200', () => {
      expect(getAQIColorClass(150)).toBe('text-yellow-500');
      expect(getAQIColorClass(101)).toBe('text-yellow-500');
      expect(getAQIColorClass(200)).toBe('text-yellow-500');
    });

    it('should return "text-orange-500" for AQI 201-300', () => {
      expect(getAQIColorClass(250)).toBe('text-orange-500');
      expect(getAQIColorClass(201)).toBe('text-orange-500');
      expect(getAQIColorClass(300)).toBe('text-orange-500');
    });

    it('should return "text-red-500" for AQI 301-400', () => {
      expect(getAQIColorClass(350)).toBe('text-red-500');
      expect(getAQIColorClass(301)).toBe('text-red-500');
      expect(getAQIColorClass(400)).toBe('text-red-500');
    });

    it('should return "text-red-700" for AQI 401-500', () => {
      expect(getAQIColorClass(450)).toBe('text-red-700');
      expect(getAQIColorClass(401)).toBe('text-red-700');
      expect(getAQIColorClass(500)).toBe('text-red-700');
    });

    it('should return "text-gray-500" for invalid AQI values', () => {
      expect(getAQIColorClass(-10)).toBe('text-gray-500');
      expect(getAQIColorClass(600)).toBe('text-gray-500');
    });
  });

  describe('getTimeForChart', () => {
    it('should format timestamp correctly with AM', () => {
      const timestamp = new Date(2023, 0, 1, 9, 30, 45).getTime(); // 9:30:45 AM
      expect(getTimeForChart(timestamp)).toBe('9:30:45 am');
    });

    it('should format timestamp correctly with PM', () => {
      const timestamp = new Date(2023, 0, 1, 14, 5, 10).getTime(); // 2:05:10 PM
      expect(getTimeForChart(timestamp)).toBe('14:05:10 pm');
    });

    it('should pad minutes with zero when needed', () => {
      const timestamp = new Date(2023, 0, 1, 10, 8, 30).getTime(); // 10:08:30 AM
      expect(getTimeForChart(timestamp)).toBe('10:08:30 am');
    });

    it('should handle midnight correctly', () => {
      const timestamp = new Date(2023, 0, 1, 0, 0, 0).getTime(); // 12:00:00 AM
      expect(getTimeForChart(timestamp)).toBe('0:00:0 am');
    });

    it('should handle noon correctly', () => {
      const timestamp = new Date(2023, 0, 1, 12, 0, 0).getTime(); // 12:00:00 PM
      expect(getTimeForChart(timestamp)).toBe('12:00:0 pm');
    });
  });
});