import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';
import { CreateUserDto } from './dto/create-user.dto';
import { UsersService } from './users.service';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Get('telegram/:telegramId')
  findByTelegramId(@Param('telegramId', ParseIntPipe) telegramId: number) {
    return this.usersService.findByTelegramId(telegramId);
  }

  @Patch('telegram/:telegramId/become-seller')
  @ApiOperation({ summary: 'Grant seller role to a user by Telegram ID' })
  @ApiParam({
    name: 'telegramId',
    type: Number,
    description: 'Telegram user ID',
    example: 123456789,
  })
  becomeSeller(@Param('telegramId', ParseIntPipe) telegramId: number) {
    return this.usersService.becomeSeller(telegramId);
  }
}
