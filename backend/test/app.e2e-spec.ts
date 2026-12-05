import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  async function createApp(): Promise<INestApplication<App>> {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    const testApp = moduleFixture.createNestApplication();
    await testApp.init();
    return testApp;
  }

  beforeEach(async () => {
    app = await createApp();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('counts members with an optional distro basis filter', async () => {
    const allBefore = (await request(app.getHttpServer())
      .get('/members/stats/count')
      .expect(200)).body.count as number;
    const archBefore = (await request(app.getHttpServer())
      .get('/members/stats/count?basis=Arch')
      .expect(200)).body.count as number;
    const debianBefore = (await request(app.getHttpServer())
      .get('/members/stats/count?basis=Debian')
      .expect(200)).body.count as number;
    const createResponse = await request(app.getHttpServer())
      .post('/members')
      .send({
        nama: `Count test ${Date.now()}`,
        gender: 'Pria',
        basis: 'Arch',
        distro: 'Arch Linux',
        pengalaman: 'Kurang dari 1 tahun',
        keterampilan: 'Count endpoint test',
      })
      .expect(201);
    const memberId = createResponse.body.id as number;

    try {
      await request(app.getHttpServer())
        .get('/members/stats/count')
        .expect(200)
        .expect(({ body }) => expect(body.count).toBe(allBefore + 1));
      await request(app.getHttpServer())
        .get('/members/stats/count?basis=Arch')
        .expect(200)
        .expect(({ body }) => expect(body.count).toBe(archBefore + 1));
      await request(app.getHttpServer())
        .get('/members/stats/count?basis=Debian')
        .expect(200)
        .expect(({ body }) => expect(body.count).toBe(debianBefore));
    } finally {
      await app
        .get(PrismaService)
        .member.deleteMany({ where: { id: memberId } })
        .catch(() => undefined);
    }
  });

  it('keeps member CRUD data after the Nest application restarts', async () => {
    let memberId: number | undefined;

    try {
      const createResponse = await request(app.getHttpServer())
        .post('/members')
        .send({
          nama: `Persistence test ${Date.now()}`,
          gender: 'Pria',
          basis: 'Arch',
          distro: 'Arch Linux',
          pengalaman: 'Kurang dari 1 tahun',
          keterampilan: 'Integration test',
        })
        .expect(201);
      memberId = createResponse.body.id;

      await request(app.getHttpServer())
        .get(`/members/${memberId}`)
        .expect(200)
        .expect(({ body }) => expect(body.id).toBe(memberId));

      await request(app.getHttpServer())
        .patch(`/members/${memberId}`)
        .send({ distro: 'Fedora' })
        .expect(200)
        .expect(({ body }) => expect(body.distro).toBe('Fedora'));

      await app.close();
      app = await createApp();

      await request(app.getHttpServer())
        .get(`/members/${memberId}`)
        .expect(200)
        .expect(({ body }) => expect(body.distro).toBe('Fedora'));

      await request(app.getHttpServer())
        .delete(`/members/${memberId}`)
        .expect(200);
      memberId = undefined;
    } finally {
      if (memberId !== undefined) {
        await app
          .get(PrismaService)
          .member.deleteMany({ where: { id: memberId } })
          .catch(() => undefined);
      }
    }
  });

  afterEach(async () => {
    await app.close();
  });
});
