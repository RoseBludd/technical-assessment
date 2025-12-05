import { getMetrics, getStatus } from './api-client';
import { fetchMetrics, fetchStatus } from '@/api/mock-data';

jest.mock('@/api/mock-data');

describe('api-client', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.clearAllTimers();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('caches metrics data', async () => {
    const mockData = [{ timestamp: '2024-01-01T00:00:00Z', value: 100 }];
    (fetchMetrics as jest.Mock).mockResolvedValue(mockData);

    const result1 = await getMetrics('day');
    expect(result1).toEqual(mockData);
    expect(fetchMetrics).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(10000);

    const result2 = await getMetrics('day');
    expect(result2).toEqual(mockData);
    expect(fetchMetrics).toHaveBeenCalledTimes(1); // Should use cache
  });

  it('retries on failure', async () => {
    jest.useRealTimers();
    
    (fetchMetrics as jest.Mock)
      .mockRejectedValueOnce(new Error('Network error'))
      .mockResolvedValueOnce([{ timestamp: '2024-01-01T00:00:00Z', value: 100 }]);

    // Use a different timeRange to avoid cache conflicts with other tests
    const result = await getMetrics('hour');
    
    expect(result).toBeDefined();
    expect(fetchMetrics).toHaveBeenCalledTimes(2);
    
    jest.useFakeTimers();
  });

  it('caches status data', async () => {
    const mockStatus = [{ id: '1', status: 'healthy' as const, message: 'OK', timestamp: '2024-01-01T00:00:00Z' }];
    (fetchStatus as jest.Mock).mockResolvedValue(mockStatus);

    const result1 = await getStatus();
    expect(result1).toEqual(mockStatus);
    expect(fetchStatus).toHaveBeenCalledTimes(1);

    const result2 = await getStatus();
    expect(result2).toEqual(mockStatus);
    expect(fetchStatus).toHaveBeenCalledTimes(1); // Should use cache
  });
});

