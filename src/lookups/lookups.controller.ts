import { Controller, Get, Query } from '@nestjs/common';
import { LookupsService } from './lookups.service';

@Controller('lookups')
export class LookupsController {
  constructor(private readonly lookups: LookupsService) {}

  @Get()
  getAll() {
    return this.lookups.getAll();
  }

  @Get('castes')
  getCastes(@Query('religionId') religionId?: string) {
    return this.lookups.getCastes(religionId ? Number(religionId) : undefined);
  }

  @Get('denominations')
  getDenominations(@Query('religionId') religionId?: string) {
    return this.lookups.getDenominations(religionId ? Number(religionId) : undefined);
  }

  @Get('states')
  getStates(@Query('countryId') countryId?: string) {
    return this.lookups.getStates(countryId ? Number(countryId) : undefined);
  }

  @Get('cities')
  getCities(@Query('stateId') stateId?: string) {
    return this.lookups.getCities(stateId ? Number(stateId) : undefined);
  }
}
