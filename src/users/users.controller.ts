import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import { PaginationDto } from './dtos/pagination.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  getUsers(@Query() PaginationDto: PaginationDto) {
    return this.usersService.getUsers(PaginationDto);
  }

  @Post()
  // req.body
  createUser(@Body() createUserDto: CreateUserDto) {
    if (
      !createUserDto.firstName ||
      !createUserDto.lastName ||
      !createUserDto.email ||
      !createUserDto.age ||
      !createUserDto.gender
    ) {
      throw new HttpException(
        'Required fields are missing',
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.usersService.createUser({
      firstName: createUserDto.firstName,
      lastName: createUserDto.lastName,
      email: createUserDto.email,
      gender: createUserDto.gender,
      phoneNumber: createUserDto.phoneNumber,
      age: createUserDto.age,
    });
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.usersService.getUserById(Number(id));
  }

  @Delete(':id')
  deleteById(@Param('id') id: string) {
    return this.usersService.deteleUserById(Number(id));
  }

  @Patch(':id')
  updateById(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.updateUserById(Number(id), updateUserDto);
  }
}
