import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateMemberDto } from './dto/create-member.dto.js';
import { UpdateMemberDto } from './dto/update-member.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import type { DistroBasis } from './entities/member.entity.js';

@Injectable()
export class MembersService {
  constructor(private readonly prisma: PrismaService) {}

  create(createMemberDto: CreateMemberDto) {
    return this.prisma.member.create({
      data: createMemberDto,
    });
  }

  findAll() {
    return this.prisma.member.findMany();
  }

  count(basis?: DistroBasis) {
    return this.prisma.member.count({
      ...(basis ? { where: { basis } } : {}),
    });
  }

  async findOne(id: number) {
    const member = await this.prisma.member.findUnique({ where: { id } });
    if (!member) {
      throw new NotFoundException(`Member with ID ${id} not found`);
    }

    return member;
  }

  async update(id: number, updateMemberDto: UpdateMemberDto) {
    await this.findOne(id);
    if (Object.keys(updateMemberDto).length === 0) {
      throw new BadRequestException('At least one member field must be provided');
    }

    return this.prisma.member.update({
      where: { id },
      data: updateMemberDto,
    });
  }

  async remove(id: number) {
    const member = await this.findOne(id);
    await this.prisma.member.delete({ where: { id } });
    return member;
  }
}
