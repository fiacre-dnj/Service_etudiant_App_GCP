import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdateClasseDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  nomClasse?: string;
}
