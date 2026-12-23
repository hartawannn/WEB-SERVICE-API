import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'admin@wisataku.id' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'admin1' })
  @IsString()
  @IsNotEmpty()
  password!: string;
}