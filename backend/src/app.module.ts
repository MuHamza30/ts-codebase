import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ItemsModule } from './items/items.module';
import { MapsModule } from './maps/maps.module';

@Module({
  imports: [ItemsModule, MapsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}

