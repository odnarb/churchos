import { IsString, MinLength } from 'class-validator';

export class SetCurrentChurchDto {
  @IsString()
  @MinLength(3)
  churchId!: string;
}