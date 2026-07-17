import { IsNotEmpty, IsString, MaxLength, IsOptional, IsIn, IsDateString } from 'class-validator';

export class CreateTodoDto {
  @IsNotEmpty({ message: 'Title is required' })
  @IsString()
  @MaxLength(100, { message: 'Title cannot exceed 100 characters' })
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsIn(['low', 'medium', 'high'], { message: 'Priority must be low, medium, or high' })
  priority: string;

  @IsDateString({}, { message: 'DueDate must be a valid ISO date string (YYYY-MM-DD)' })
  @IsOptional()
  dueDate?: string;
}
