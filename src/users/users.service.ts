import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';
import { IUser } from './user.interface';
import { UserQuery } from './dtos/userQuery.dto';

@Injectable()
export class UsersService {
  private users = [
    {
      id: 1,
      firstName: 'giorgi',
      lastName: 'giorgidze',
      phoneNumber: 555666777,
      gender: 'male',
      age: 22,
      email: 'giorgi@mail.ru',
    },
  ];

  getUsers({ page, take, gender, email }: UserQuery): IUser[] {
    const start = (page - 1) * take;
    const stop = page * take;

    const lowercaseGender = gender?.toLowerCase();
    const lowercaseEmail = email?.toLowerCase();

    const filteredUsers = this.users.filter((user) => {
      const matchesGender =
        !lowercaseGender ||
        user.gender.toLowerCase().startsWith(lowercaseGender);
      const matchesEmail =
        !lowercaseEmail || user.email.toLowerCase().startsWith(lowercaseEmail);

      return matchesGender && matchesEmail;
    });

    const data = filteredUsers.slice(start, stop);
    return data;
  }

  createUser({
    phoneNumber,
    firstName,
    lastName,
    gender,
    email,
    age,
  }: CreateUserDto): IUser {
    const lastId = this.users[this.users.length - 1]?.id || 0;

    const newUser = {
      id: lastId + 1,
      phoneNumber,
      firstName,
      lastName,
      gender,
      email,
      age,
    };

    this.users.push(newUser);
    return newUser;
  }

  getUserById(userId: number): IUser {
    const user = this.users.find((u) => u.id === userId);
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    return user;
  }

  deteleUserById(userId: number): IUser {
    const index = this.users.findIndex((u) => u.id === userId);
    if (index === -1) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    const [deletedUser] = this.users.splice(index, 1);
    return deletedUser;
  }

  updateUserById(userId: number, updateUserDto: UpdateUserDto): IUser {
    const index = this.users.findIndex((u) => u.id === userId);
    if (index === -1) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    const updateReq = {};
    if (updateUserDto.age) {
      updateReq['age'] = updateUserDto.age as number;
    }
    if (updateUserDto.firstName) {
      updateReq['firstName'] = updateUserDto.firstName as string;
    }
    if (updateUserDto.lastName) {
      updateReq['lastName'] = updateUserDto.lastName as string;
    }
    if (updateUserDto.email) {
      updateReq['email'] = updateUserDto.email as string;
    }
    if (updateUserDto.phoneNumber) {
      updateReq['phoneNumber'] = updateUserDto.phoneNumber as number;
    }
    if (updateUserDto.gender) {
      updateReq['gender'] = updateUserDto.gender as string;
    }

    this.users[index] = {
      ...this.users[index],
      ...updateReq,
    };

    return this.users[index];
  }
}
