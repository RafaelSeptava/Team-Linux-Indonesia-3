import { IsIn, IsOptional } from 'class-validator';
import type { DistroBasis } from '../entities/member.entity.js';

export class CountMembersQueryDto {
  @IsOptional()
  @IsIn(['Debian', 'Arch', 'Fedora', 'Lainnya'])
  basis?: DistroBasis;
}