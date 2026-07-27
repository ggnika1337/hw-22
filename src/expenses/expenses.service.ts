import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { IExpense } from './expense.interface';
import { CreateExpenseDto } from './dtos/create-expense.dto';
import { UpdateExpenseDto } from './dtos/update-expense.dto';
import { ExpenseQueries } from './dtos/expenseQuery.dto';

@Injectable()
export class ExpensesService {
  private expenses: IExpense[] = [
    {
      id: 1,
      category: 'shopping',
      productName: 'shirt',
      quantity: 2,
      price: 50,
      totalPrice: 100,
    },
    {
      id: 2,
      category: 'food',
      productName: 'pizza',
      quantity: 1,
      price: 20,
      totalPrice: 20,
    },
  ];

  getExpenses({
    category,
    priceFrom,
    priceTo,
    page,
    take,
  }: ExpenseQueries): IExpense[] {
    let data = this.expenses;

    if (category) {
      data = data.filter((expense) => expense.category === category);
    }

    if (priceFrom !== undefined) {
      data = data.filter((expense) => expense.price >= priceFrom);
    }

    if (priceTo !== undefined) {
      data = data.filter((expense) => expense.price <= priceTo);
    }

    const start = (page - 1) * take;
    const end = page * take;

    return data.slice(start, end);
  }

  createExpense(dto: CreateExpenseDto): IExpense {
    const lastId = this.expenses[this.expenses.length - 1]?.id || 0;

    const newExpense: IExpense = {
      id: lastId + 1,
      category: dto.category,
      productName: dto.productName,
      quantity: dto.quantity,
      price: dto.price,
      totalPrice: dto.quantity * dto.price,
    };

    this.expenses.push(newExpense);

    return newExpense;
  }

  getExpenseById(expenseId: number): IExpense {
    const expense = this.expenses.find((e) => e.id === expenseId);

    if (!expense) {
      throw new HttpException('Expense not found', HttpStatus.NOT_FOUND);
    }

    return expense;
  }

  deleteExpenseById(expenseId: number): IExpense {
    const index = this.expenses.findIndex((e) => e.id === expenseId);

    if (index === -1) {
      throw new HttpException('Expense not found', HttpStatus.NOT_FOUND);
    }

    const [deletedExpense] = this.expenses.splice(index, 1);

    return deletedExpense;
  }

  updateExpenseById(expenseId: number, dto: UpdateExpenseDto): IExpense {
    const index = this.expenses.findIndex((e) => e.id === expenseId);

    if (index === -1) {
      throw new HttpException('Expense not found', HttpStatus.NOT_FOUND);
    }

    this.expenses[index] = {
      ...this.expenses[index],
      ...dto,
      totalPrice:
        (dto.quantity ?? this.expenses[index].quantity) *
        (dto.price ?? this.expenses[index].price),
    };

    return this.expenses[index];
  }
}
