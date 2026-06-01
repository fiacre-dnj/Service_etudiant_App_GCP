import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ClasseService } from './classe.service';
import { CreateClasseDto } from './dto/create-classe.dto';
import { UpdateClasseDto } from './dto/update-classe.dto';

@UseGuards(JwtAuthGuard)
@Controller('classes')
export class ClasseController {
  constructor(private readonly classeService: ClasseService) {}

  @Post()
  create(@Body() dto: CreateClasseDto) {
    return this.classeService.create(dto);
  }

  @Get()
  findAll() {
    return this.classeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.classeService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateClasseDto) {
    return this.classeService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.classeService.remove(id);
  }
}
