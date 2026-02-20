import { Injectable } from '@nestjs/common';
import {
  Client,
  Environment,
  GeocodingApi,
  Language,
  LogLevel,
  Region,
} from 'google-maps-platform-sdk';

@Injectable()
export class MapsService {
  private readonly geocodingApi: GeocodingApi;

  constructor() {
    const apiKey = process.env.GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      throw new Error('GOOGLE_MAPS_API_KEY is not set');
    }

    const client = new Client({
      customQueryAuthenticationCredentials: {
        key: apiKey,
      },
      timeout: 30000,
      environment: Environment.Production,
      logging: {
        logLevel: LogLevel.Info,
        logRequest: {
          logBody: true,
        },
        logResponse: {
          logHeaders: true,
        },
      },
    });

    this.geocodingApi = new GeocodingApi(client);
  }

  async geocodeAddress(address: string): Promise<{ lat: number; lng: number } | null> {
    const response = await this.geocodingApi.geocode(
      address,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      Language.En,
      Region.En,
    );

    const results = response.result?.results ?? [];
    if (!results.length) {
      return null;
    }

    const location = results[0].geometry?.location;
    if (!location) {
      return null;
    }

    return { lat: location.lat, lng: location.lng };
  }
}
