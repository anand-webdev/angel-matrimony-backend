import {
  Body,
  Controller,
  Delete,
  Get,
  Post,
  Put,
  Request,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PreferencesService } from './preferences.service';
import { CreatePreferenceDto, UpdatePreferenceDto } from './dto/preference.dto';

@UseGuards(JwtAuthGuard)
@Controller('preferences')
export class PreferencesController {
  constructor(private readonly preferencesService: PreferencesService) {}

  @Post()
  create(@Request() req: any, @Body() dto: CreatePreferenceDto) {
    return this.preferencesService.create(req.user.id, dto);
  }

  @Get('me')
  findMine(@Request() req: any) {
    return this.preferencesService.findByUser(req.user.id);
  }

  @Put('me')
  update(@Request() req: any, @Body() dto: UpdatePreferenceDto) {
    return this.preferencesService.update(req.user.id, dto);
  }

  @Delete('me')
  remove(@Request() req: any) {
    return this.preferencesService.remove(req.user.id);
  }
}
