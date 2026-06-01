import { IsNotEmpty, IsString } from 'class-validator';

export class CreateClasseDto {
  @IsString()
  @IsNotEmpty()
  nomClasse: string;
}
