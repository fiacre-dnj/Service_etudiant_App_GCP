import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { EtudiantController } from './etudiant.controller';
import { EtudiantService } from './etudiant.service';
import { Etudiant, EtudiantSchema } from './schemas/etudiant.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Etudiant.name, schema: EtudiantSchema },
    ]),
  ],
  controllers: [EtudiantController],
  providers: [EtudiantService],
})
export class EtudiantModule {}
