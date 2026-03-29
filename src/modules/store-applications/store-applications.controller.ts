import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreateStoreApplicationDto } from './dto/create-store-application.dto';
import { StoreApplicationsService } from './store-applications.service';

@ApiTags('store-applications')
@Controller('store-applications')
export class StoreApplicationsController {
  constructor(
    private readonly storeApplicationsService: StoreApplicationsService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a store opening application' })
  create(@Body() createStoreApplicationDto: CreateStoreApplicationDto) {
    return this.storeApplicationsService.create(createStoreApplicationDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all store applications' })
  findAll() {
    return this.storeApplicationsService.findAll();
  }

  @Get('pending')
  @ApiOperation({ summary: 'Get pending store applications' })
  findPending() {
    return this.storeApplicationsService.findPending();
  }
}
