import { Controller, Get, Put, Param, Body } from '@nestjs/common';

@Controller('builder/pages')
export class BuilderController {
  
  @Get(':slug')
  async getPageBySlug(@Param('slug') slug: string) {
    return { title: 'Promo 2026', json_layout: { sections: [] } };
  }

  @Put(':id/layout')
  async updatePageLayout(@Param('id') id: string, @Body() layout: any) {
    return { message: 'Layout updated successfully' };
  }
}
