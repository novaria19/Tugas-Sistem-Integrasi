import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CrmController } from './api/crm.controller';
import { MarketingController } from './api/marketing.controller';
import { AnalyticsController } from './api/analytics.controller';
import { BuilderController } from './api/builder.controller';
import { AffiliateController } from './api/affiliate.controller';
import { AuthController } from './api/auth.controller';
import { AuthService } from './api/auth.service';
import { User } from './entities/user.entity';
import { Lead } from './entities/lead.entity';
import { Campaign } from './entities/campaign.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL || 'postgresql://postgres:password@localhost:5432/enterprise_db',
      entities: [User, Lead, Campaign],
      synchronize: true, // Auto-create tables in development
    }),
    TypeOrmModule.forFeature([User, Lead, Campaign]),
  ],
  controllers: [
    CrmController,
    MarketingController,
    AnalyticsController,
    BuilderController,
    AffiliateController,
    AuthController
  ],
  providers: [AuthService],
})
export class AppModule {}
