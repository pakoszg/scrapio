import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Request,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user';
import { UserService } from './user.service';
import { Public } from 'src/modules/auth/decorators/public.decorator';
import { User } from '../../../generated/prisma_client';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

const controllerName = 'users';
@ApiTags('users')
@Controller(controllerName)
export class UserController {
  constructor(private readonly usersService: UserService) {}

  @Public()
  @ApiOperation({ summary: 'Create a new user' })
  @Post()
  create(@Body() createUserDto: CreateUserDto): Promise<User> {
    return this.usersService.create(createUserDto);
  }

  @Public()
  @Get()
  findAll(): Promise<User[]> {
    return this.usersService.users({});
  }

  @Get(':id')
  findOne(@Request() req: { user: any }, @Param('id') id: string): string {
    return `This action returns a #${id} user ${req.user}`;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return `This action removes a #${id} user`;
  }
}
