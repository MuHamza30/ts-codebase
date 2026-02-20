import { Controller, Get, Query } from '@nestjs/common';
import { MapsService } from './maps.service';

@Controller('maps')
export class MapsController {
  constructor(private readonly mapsService: MapsService) {}

  @Get('geocode')
  async geocode(@Query('address') address?: string) {
    if (!address) {
      return { error: 'address query param is required' };
    }

    const location = await this.mapsService.geocodeAddress(address);
    if (!location) {
      return { error: 'No results found' };
    }

    return location;
  }
}
