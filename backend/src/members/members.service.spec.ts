import { BadRequestException, NotFoundException } from '@nestjs/common';
import { vi } from 'vitest';
import { PrismaService } from '../prisma/prisma.service.js';
import { MembersService } from './members.service.js';

describe('MembersService', () => {
  let membersService: MembersService;
  const prismaMock = {
    member: {
      create: vi.fn(),
      findMany: vi.fn(),
      count: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
  };

  const createMemberDto = {
    nama: 'Rafael Putra Septava',
    gender: 'Pria' as const,
    basis: 'Arch' as const,
    distro: 'Arch Linux',
    pengalaman: 'Kurang dari 1 tahun' as const,
    keterampilan: 'Ricing, SoftDev',
  };

  const member = {
    ...createMemberDto,
    id: 1,
    createdAt: new Date('2026-12-05T00:00:00.000Z'),
  };

  beforeEach(() => {
    vi.resetAllMocks();
    membersService = new MembersService(prismaMock as unknown as PrismaService);
  });

  it('creates members through Prisma', async () => {
    prismaMock.member.create.mockResolvedValue(member);

    await expect(membersService.create(createMemberDto)).resolves.toEqual(member);
    expect(prismaMock.member.create).toHaveBeenCalledWith({
      data: createMemberDto,
    });
  });

  it('counts all members or filters by distro basis', async () => {
    prismaMock.member.count.mockResolvedValue(3);

    await expect(membersService.count()).resolves.toBe(3);
    expect(prismaMock.member.count).toHaveBeenLastCalledWith({});

    prismaMock.member.count.mockResolvedValue(2);
    await expect(membersService.count('Arch')).resolves.toBe(2);
    expect(prismaMock.member.count).toHaveBeenLastCalledWith({
      where: { basis: 'Arch' },
    });
  });

  it('reads, updates, and removes members through Prisma', async () => {
    prismaMock.member.findMany.mockResolvedValue([member]);
    prismaMock.member.findUnique.mockResolvedValue(member);
    prismaMock.member.update.mockResolvedValue({ ...member, distro: 'Fedora' });
    prismaMock.member.delete.mockResolvedValue(member);

    await expect(membersService.findAll()).resolves.toEqual([member]);
    await expect(membersService.findOne(member.id)).resolves.toEqual(member);
    await expect(
      membersService.update(member.id, { distro: 'Fedora' }),
    ).resolves.toEqual({ ...member, distro: 'Fedora' });
    await expect(membersService.update(member.id, {})).rejects.toBeInstanceOf(
      BadRequestException,
    );
    await expect(membersService.remove(member.id)).resolves.toEqual(member);

    expect(prismaMock.member.update).toHaveBeenCalledWith({
      where: { id: member.id },
      data: { distro: 'Fedora' },
    });
    expect(prismaMock.member.delete).toHaveBeenCalledWith({
      where: { id: member.id },
    });
  });

  it('throws NotFoundException when a member does not exist', async () => {
    prismaMock.member.findUnique.mockResolvedValue(null);

    await expect(membersService.findOne(404)).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});