import { IsInt, IsMongoId, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateEtudiantDto {
  @IsString()
  @IsNotEmpty()
  nom: string;

  @IsString()
  @IsNotEmpty()
  prenom: string;

  @IsInt()
  @Min(1)
  age: number;

  @IsMongoId()
  classeid: string;
}
