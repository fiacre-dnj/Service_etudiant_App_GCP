import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Etudiant, EtudiantDocument } from './schemas/etudiant.schema';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';

const CLASSE_POPULATE = { path: 'classeid', select: 'nomClasse' };

@Injectable()
export class EtudiantService {
  constructor(
    @InjectModel(Etudiant.name)
    private readonly etudiantModel: Model<EtudiantDocument>,
  ) {}

  async create(dto: CreateEtudiantDto) {
    const etudiant = await this.etudiantModel.create(dto);
    return etudiant.populate(CLASSE_POPULATE);
  }

  findAll() {
    return this.etudiantModel
      .find()
      .populate(CLASSE_POPULATE)
      .sort({ nom: 1 })
      .exec();
  }

  async findOne(id: string) {
    const etudiant = await this.etudiantModel
      .findById(id)
      .populate(CLASSE_POPULATE)
      .exec();
    if (!etudiant) {
      throw new NotFoundException(`Étudiant ${id} introuvable`);
    }
    return etudiant;
  }

  async update(id: string, dto: UpdateEtudiantDto) {
    const etudiant = await this.etudiantModel
      .findByIdAndUpdate(id, dto, { new: true })
      .populate(CLASSE_POPULATE)
      .exec();
    if (!etudiant) {
      throw new NotFoundException(`Étudiant ${id} introuvable`);
    }
    return etudiant;
  }

  async remove(id: string) {
    const etudiant = await this.etudiantModel.findByIdAndDelete(id).exec();
    if (!etudiant) {
      throw new NotFoundException(`Étudiant ${id} introuvable`);
    }
    return { deleted: true, id };
  }
}
