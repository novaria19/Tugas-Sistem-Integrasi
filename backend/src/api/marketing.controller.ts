import { Controller, Post, Body, Param } from '@nestjs/common';

@Controller('marketing/campaigns')
export class MarketingController {
  
  @Post()
  async createCampaign(@Body() body: any) {
    return { message: 'Campaign created', id: 'campaign-123' };
  }

  @Post(':id/schedule')
  async scheduleCampaign(@Param('id') id: string, @Body('time') time: string) {
    return { message: `Campaign ${id} scheduled for ${time}` };
  }

}
