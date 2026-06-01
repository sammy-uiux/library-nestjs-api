import { Body, Controller, Delete, Get, Param, Post, Put, Query, UploadedFiles, UseGuards, UseInterceptors } from '@nestjs/common';
import { BookService } from './book.service';
import { Book } from './schemas/book.schema';
import { CreateBookDto} from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

import type { Query as ExpressQuery } from 'express-serve-static-core';
import { AuthGuard } from '@nestjs/passport';
// import { FilesInterceptor } from '@nestjs/platform-express';
import { ApiTags } from '@nestjs/swagger';
import { SkipThrottle, Throttle } from '@nestjs/throttler';

@ApiTags("Book Section")
@Controller('books')
export class BookController {
 constructor(private bookService: BookService)  {}

 // @SkipThrottle()   // To skip Throttle
 @Throttle({ default: { limit: 3, ttl: 2000}})
 @Get()
 async getAllBooks(@Query() query: ExpressQuery): Promise<Book[]> {
  return this.bookService.findAll(query);
 }

 @Post()
 @UseGuards(AuthGuard())
 async createBook(
  @Body()
  book: CreateBookDto
 ): Promise<Book> {
  return this.bookService.create(book)
 }

 @Get(":id")
 async getBook(
  @Param("id")
  id: string
 ): Promise<Book> {
  return this.bookService.findById(id);
 }

 @Put(":id")
 async UpdateBook(
  @Param("id")
  id: string,
  @Body()
  book: UpdateBookDto,
 ): Promise<Book> {
  return this.bookService.updateById(id, book);
 }

 @Delete(":id")
 async deleteBook(
  @Param("id")
  id: string
 ): Promise<Book> {
  return this.bookService.deleteById(id);
 }

 // @Put("upload/:id")
 // @UseGuards(AuthGuard())
 // @UseInterceptors(FilesInterceptor("files"))
 // async uploadImages(
 //  @Param("id") id: string,
 //  @UploadedFiles() files: Array<Express.Multer.File>,
 // ) {
 //  console.log(id);
 //  console.log(files);

 //  return;
 // }
}
