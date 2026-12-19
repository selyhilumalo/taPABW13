import { Body, Controller, Delete, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Patch, Post, Put, Query, Req, Res, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { randomUUID } from 'crypto';
import { mkdirSync } from 'fs';
import { extname, isAbsolute, join } from 'path';
import { UnprocessableEntityException } from '@nestjs/common';
import type { Response } from 'express';
import { BooksService } from './books.service.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';

const coverStorage = diskStorage({
  destination: (_req, _file, callback) => {
    const destination = join(process.cwd(), 'storage', 'covers');
    mkdirSync(destination, { recursive: true });
    callback(null, destination);
  },
  filename: (_req, file, callback) => callback(null, `${randomUUID()}${extname(file.originalname).toLowerCase()}`),
});

function coverFilter(_req: any, file: Express.Multer.File, callback: (error: any, acceptFile: boolean) => void) {
  const allowed = ['image/jpeg', 'image/png'];
  callback(allowed.includes(file.mimetype) ? null : new UnprocessableEntityException({
    message: 'Data yang diberikan tidak valid.',
    errors: { cover: ['Sampul harus berformat jpg, jpeg, atau png.'] },
  }), allowed.includes(file.mimetype));
}

@Controller('books')
export class BooksController {
  constructor(private readonly books: BooksService) {}

  @Get()
  findAll(@Query('q') q: string | undefined, @Req() request: any) {
    return this.books.findAll(q, request);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number, @Req() request: any) {
    return this.books.findOne(id, request);
  }

  @Get(':id/cover')
  async cover(@Param('id', ParseIntPipe) id: number, @Res() response: Response) {
    const file = await this.books.cover(id);
    response.sendFile(isAbsolute(file) ? file : join(process.cwd(), file));
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('cover', { storage: coverStorage, limits: { fileSize: 2 * 1024 * 1024 }, fileFilter: coverFilter }))
  create(@Body() dto: CreateBookDto, @UploadedFile() cover: Express.Multer.File | undefined, @Req() request: any) {
    return this.books.create(dto, cover, request);
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('cover', { storage: coverStorage, limits: { fileSize: 2 * 1024 * 1024 }, fileFilter: coverFilter }))
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookDto, @UploadedFile() cover: Express.Multer.File | undefined, @Req() request: any) {
    return this.books.update(id, dto, cover, request);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('cover', { storage: coverStorage, limits: { fileSize: 2 * 1024 * 1024 }, fileFilter: coverFilter }))
  patch(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookDto, @UploadedFile() cover: Express.Multer.File | undefined, @Req() request: any) {
    return this.books.update(id, dto, cover, request);
  }

  @Post(':id')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('cover', { storage: coverStorage, limits: { fileSize: 2 * 1024 * 1024 }, fileFilter: coverFilter }))
  updateByPost(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookDto, @UploadedFile() cover: Express.Multer.File | undefined, @Req() request: any) {
    return this.books.update(id, dto, cover, request);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.books.remove(id);
  }
}
