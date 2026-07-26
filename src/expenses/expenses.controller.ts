import {
  Body,
  Controller,
  Delete,
  Get,
  HttpException,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { CreateExpenseDto } from './dtos/create-expense.dto';
import { UpdateExpenseDto } from './dtos/update-expense.dto';
import { PaginationDto } from './dtos/pagination.dto';

@Controller('expenses')
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Get()
  getExpenses(@Query() PaginationDto: PaginationDto) {
    console.log(PaginationDto);
    return this.expensesService.getExpenses(PaginationDto);
  }

  @Get(':id')
  getById(@Param('id', ParseIntPipe) id: string) {
    return this.expensesService.getExpenseById(Number(id));
  }

  @Post()
  createExpense(@Body() createExpenseDto: CreateExpenseDto) {
    if (
      !createExpenseDto.category ||
      !createExpenseDto.productName ||
      !createExpenseDto.quantity ||
      !createExpenseDto.price
    ) {
      throw new HttpException(
        'Required fields are missing',
        HttpStatus.BAD_REQUEST,
      );
    }

    return this.expensesService.createExpense(createExpenseDto);
  }

  @Delete(':id')
  deleteById(@Param('id') id: string) {
    return this.expensesService.deleteExpenseById(Number(id));
  }

  @Patch(':id')
  updateById(
    @Param('id') id: string,
    @Body() updateExpenseDto: UpdateExpenseDto,
  ) {
    return this.expensesService.updateExpenseById(Number(id), updateExpenseDto);
  }
}
