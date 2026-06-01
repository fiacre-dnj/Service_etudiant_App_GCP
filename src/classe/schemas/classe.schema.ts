import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ClasseDocument = HydratedDocument<Classe>;

@Schema({ timestamps: true })
export class Classe {
  @Prop({ required: true, trim: true })
  nomClasse: string;
}

export const ClasseSchema = SchemaFactory.createForClass(Classe);
