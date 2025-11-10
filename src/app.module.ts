import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MongooseModule } from '@nestjs/mongoose';
import { BookingModule } from './booking/booking.module';
import 'dotenv/config';

@Module({
  imports: [BookingModule,MongooseModule.forRoot(process.env.MONGO_URI as string)],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
