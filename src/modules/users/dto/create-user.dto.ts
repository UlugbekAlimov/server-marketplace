import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    example: 123456789,
    description: 'Telegram user ID',
  })
  telegramId!: number;

  @ApiProperty({
    example: 'John',
    description: 'User first name',
  })
  firstName!: string;

  @ApiPropertyOptional({
    example: 'Doe',
    description: 'User last name',
  })
  lastName?: string;

  @ApiPropertyOptional({
    example: 'johndoe',
    description: 'Telegram username',
  })
  username?: string;
}
