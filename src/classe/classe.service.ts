import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Classe, ClasseDocument } from './schemas/classe.schema';
import { CreateClasseDto } from './dto/create-classe.dto';
import { UpdateClasseDto } from './dto/update-classe.dto';

@Injectable()
export class ClasseService {
  constructor(
    @InjectModel(Classe.name)
    private readonly classeModel: Model<ClasseDocument>,
  ) {}

  create(dto: CreateClasseDto) {
    return this.classeModel.create(dto);
  }

  findAll() {
    return this.classeModel.find().sort({ nomClasse: 1 }).exec();
  }

  async findOne(id: string) {
    const classe = await this.classeModel.findById(id).exec();
    if (!classe) {
      throw new NotFoundException(`Classe ${id} introuvable`);
    }
    return classe;
  }

  async update(id: string, dto: UpdateClasseDto) {
    const classe = await this.classeModel
      .findByIdAndUpdate(id, dto, { new: true })
      .exec();
    if (!classe) {
      throw new NotFoundException(`Classe ${id} introuvable`);
    }
    return classe;
  }

  async remove(id: string) {
    const classe = await this.classeModel.findByIdAndDelete(id).exec();
    if (!classe) {
      throw new NotFoundException(`Classe ${id} introuvable`);
    }
    return { deleted: true, id };
  }
}
