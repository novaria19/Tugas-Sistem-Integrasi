import { Controller, Post, Get, Body } from '@nestjs/common';

@Controller('analytics')
export class AnalyticsController {
  
  @Post('track')
  async trackEvent(@Body() body: any) {
    // In a real scenario, this pushes to Redis stream before saving to DB
    return { success: true };
  }

  @Get('dashboard/revenue')
  async getRevenueDashboard() {
    return { revenue: 150000.50, conversions: 2450 };
  }
}
