
import {Controller,Get,Post,Patch,Delete,Body,Param,Query,ParseIntPipe,HttpCode,UseGuards,
} from '@nestjs/common';

import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

import { DestinasiService } from './destinasi.service.js';
import { CreateDestinasiDto } from './dto/create-destinasi.dto.js';
import { UpdateDestinasiDto } from './dto/update-destinasi.dto.js';

import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { RolesGuard } from '../auth/roles.guard.js';
import { Roles } from '../auth/roles.decorator.js';

@ApiTags('Destinasi')
@Controller('destinasi')
export class DestinasiController {
  constructor(
    private readonly destinasiService: DestinasiService,
  ) {}

  // Menampilkan seluruh destinasi (Publik)
  @Get()
  @ApiOperation({
    summary: 'Menampilkan daftar destinasi wisata',
  })
  @ApiResponse({
    status: 200,
    description: 'Daftar destinasi berhasil diambil',
  })
  findAll(@Query('kategori') kategori?: string) {
    return this.destinasiService.findAll(kategori);
  }

  // Menambahkan destinasi (Khusus Admin)
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({
    summary: 'Menambahkan destinasi baru (khusus admin)',
  })
  @ApiResponse({
    status: 201,
    description: 'Destinasi berhasil dibuat',
  })
  @ApiResponse({
    status: 400,
    description: 'Data tidak valid',
  })
  @ApiResponse({
    status: 401,
    description: 'Token tidak valid atau belum login',
  })
  @ApiResponse({
    status: 403,
    description: 'Tidak memiliki hak akses admin',
  })
  create(@Body() dto: CreateDestinasiDto) {
    return this.destinasiService.create(dto);
  }

  // Menampilkan detail destinasi (Publik)
  @Get(':id')
  @ApiOperation({
    summary: 'Menampilkan detail destinasi berdasarkan ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Detail destinasi berhasil diambil',
  })
  @ApiResponse({
    status: 404,
    description: 'Destinasi tidak ditemukan',
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.destinasiService.findOne(id);
  }

  // Memperbarui destinasi (Khusus Admin)
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiOperation({
    summary: 'Memperbarui data destinasi berdasarkan ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Destinasi berhasil diperbarui',
  })
  @ApiResponse({
    status: 400,
    description: 'Data tidak valid',
  })
  @ApiResponse({
    status: 401,
    description: 'Token tidak valid atau belum login',
  })
  @ApiResponse({
    status: 403,
    description: 'Tidak memiliki hak akses admin',
  })
  @ApiResponse({
    status: 404,
    description: 'Destinasi tidak ditemukan',
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateDestinasiDto,
  ) {
    return this.destinasiService.update(id, dto);
  }

  // Menghapus destinasi (Khusus Admin)
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @HttpCode(200)
  @ApiOperation({
    summary: 'Menghapus destinasi berdasarkan ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Destinasi berhasil dihapus',
  })
  @ApiResponse({
    status: 401,
    description: 'Token tidak valid atau belum login',
  })
  @ApiResponse({
    status: 403,
    description: 'Tidak memiliki hak akses admin',
  })
  @ApiResponse({
    status: 404,
    description: 'Destinasi tidak ditemukan',
  })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.destinasiService.remove(id);
  }
}
