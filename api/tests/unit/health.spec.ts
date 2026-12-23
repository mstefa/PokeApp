import { expect, describe, it, vi, afterEach } from 'vitest';
import supertest from 'supertest';
import { createApp } from '../../src/app';
import { Type } from '../../src/infrastructure/persistence/sequelize';

describe('Health Check Endpoint', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should query the types table and return 200 on GET /health', async () => {
    const findOneSpy = vi.spyOn(Type, 'findOne').mockResolvedValueOnce(null);

    const app = createApp();
    const res = await supertest(app).get('/health').expect(200);

    expect(findOneSpy).toHaveBeenCalledWith({ attributes: ['id'] });
    expect(res.body).toEqual({
      status: 'ok',
      database: 'connected',
    });
  });

  it('should query the types table and return 200 on HEAD /health', async () => {
    const findOneSpy = vi.spyOn(Type, 'findOne').mockResolvedValueOnce(null);

    const app = createApp();
    await supertest(app).head('/health').expect(200);

    expect(findOneSpy).toHaveBeenCalledWith({ attributes: ['id'] });
  });

  it('should return 503 when the database query fails', async () => {
    vi.spyOn(Type, 'findOne').mockRejectedValueOnce(new Error('Connection error'));

    const app = createApp();
    const res = await supertest(app).get('/health').expect(503);

    expect(res.body).toEqual({
      status: 'unhealthy',
      message: 'Database connection failed',
      database: 'disconnected',
    });
  });

  it('should return 503 without querying the database when shutting down', async () => {
    const findOneSpy = vi.spyOn(Type, 'findOne');

    const app = createApp({ isShuttingDown: () => true });
    const res = await supertest(app).get('/health').expect(503);

    expect(findOneSpy).not.toHaveBeenCalled();
    expect(res.body).toEqual({
      status: 'unhealthy',
      message: 'Server is shutting down',
      database: 'unknown',
    });
  });
});
