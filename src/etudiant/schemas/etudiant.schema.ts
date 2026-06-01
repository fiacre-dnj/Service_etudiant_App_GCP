import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
import { Classe } from '../../classe/schemas/classe.schema';

export type EtudiantDocument = HydratedDocument<Etudiant>;

@Schema({ timestamps: true })
export class Etudiant {
  @Prop({ required: true, trim: true })
  nom: string;

  @Prop({ required: true, trim: true })
  prenom: string;

  @Prop({ required: true, min: 1 })
  age: number;

  @Prop({ type: Types.ObjectId, ref: Classe.name, required: true })
  classeid: Types.ObjectId;
}

export const EtudiantSchema = SchemaFactory.createForClass(Etudiant);
