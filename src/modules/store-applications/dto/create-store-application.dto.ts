import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateStoreApplicationDto {
  @ApiProperty({
    example: 123456789,
    description: 'Telegram user ID of the applicant',
  })
  telegramId!: number;

  @ApiProperty({
    example: 'Downtown Fashion',
    description: 'Store name',
  })
  storeName!: string;

  @ApiPropertyOptional({
    example: 'Multi-brand clothing and accessories store',
    description: 'Store description',
  })
  description?: string;

  @ApiProperty({
    example: 'Somoni street 12, Dushanbe',
    description: 'Store address',
  })
  address!: string;

  @ApiProperty({
    example: '+992900000000',
    description: 'Public contact phone number',
  })
  phone!: string;

  @ApiPropertyOptional({
    example: '@downtownfashion',
    description: 'Telegram contact for the store',
  })
  telegramContact?: string;

  @ApiPropertyOptional({
    example: 'Mon-Sat 10:00-20:00',
    description: 'Working hours',
  })
  workingHours?: string;

  @ApiPropertyOptional({
    example: 'https://cdn.example.com/store-logo.png',
    description: 'Store logo URL',
  })
  logoUrl?: string;

  @ApiPropertyOptional({
    example: 'fashion',
    description: 'Store category',
  })
  category?: string;
}
