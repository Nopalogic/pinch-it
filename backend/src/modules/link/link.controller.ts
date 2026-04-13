import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Redirect,
  Session,
  UseGuards,
} from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { UserSession } from '@thallesp/nestjs-better-auth';
import { CreateLinkDto } from './dto/create-link.dto';
import { UpdateLinkDto } from './dto/update-link.dto';
import { LinkService } from './link.service';

@Controller('links')
export class LinkController {
  constructor(private readonly linkService: LinkService) {}

  @Get(':slug/redirect')
  @Throttle({ default: { limit: 100, ttl: 60_000 } })
  @UseGuards(ThrottlerGuard)
  @Redirect()
  async redirect(@Param('slug') slug: string) {
    const link = await this.linkService.resolve(slug);
    return { url: link.originalUrl, statusCode: 302 };
  }

  @Post()
  @HttpCode(201)
  @UseGuards(ThrottlerGuard)
  async create(
    @Body() createLinkDto: CreateLinkDto,
    @Session() session: UserSession,
  ) {
    const data = await this.linkService.create(session.user.id, createLinkDto);
    return { status: 201, message: 'URL created successfully.', data };
  }

  @Get()
  @HttpCode(200)
  async findAll(@Session() session: UserSession) {
    const data = await this.linkService.findAll(session.user.id);
    return { status: 200, message: 'URLs retrieved successfully.', data };
  }

  @Get(':id')
  @HttpCode(200)
  async findOne(@Param('id') id: string) {
    const data = await this.linkService.findOne(id);
    return { status: 200, message: 'URL retrieved successfully.', data };
  }

  @Patch(':id')
  @HttpCode(200)
  async update(@Param('id') id: string, @Body() updateLinkDto: UpdateLinkDto) {
    await this.linkService.update(id, updateLinkDto);
    return { status: 200, message: 'URL updated successfully.' };
  }

  @Delete(':id')
  @HttpCode(200)
  async remove(@Param('id') id: string) {
    await this.linkService.remove(id);
    return { status: 200, message: 'URL deleted successfully.' };
  }
}
