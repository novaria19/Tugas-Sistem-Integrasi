import { Controller, Post, Get, Body } from '@nestjs/common';

@Controller('affiliates')
export class AffiliateController {
  
  @Post('clicks')
  async recordClick(@Body() body: any) {
    return { success: true };
  }

  @Get('payouts')
  async getPayouts() {
    return { payouts: [], totalPending: 0 };
  }
}
