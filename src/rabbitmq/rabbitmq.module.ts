import { Module } from "@nestjs/common";
import { ClientsModule, Transport } from "@nestjs/microservices";
import 'dotenv/config';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'PAYMENT_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: [process.env.RABBITMQ_URL as string],
          queue: process.env.PAYMENT_QUEUE as string,
          queueOptions: { durable: true },
        },
      },
    ]),
  ],
  exports: [ClientsModule],
})
export class RabbitMQModule {}