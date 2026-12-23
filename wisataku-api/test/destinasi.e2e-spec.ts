import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';

describe('Destinasi API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule =
      await Test.createTestingModule({
        imports: [AppModule],
      }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  // Pengujian GET seluruh destinasi
  it('GET /destinasi - harus berhasil', () => {
    return request(app.getHttpServer())
      .get('/destinasi')
      .expect(200);
  });

  // Pengujian POST tanpa token
  it('POST /destinasi - tanpa token harus ditolak', () => {
    return request(app.getHttpServer())
      .post('/destinasi')
      .send({
        nama: 'Pantai Kuta Mandalika',
        kategori: 'Pantai',
        lokasi: 'Lombok Tengah',
        hargaTiket: 10000,
      })
      .expect(401);
  });
});