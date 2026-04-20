import { Controller, Get, Post, Patch, Param, Body, Query } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lead } from '../entities/lead.entity';

@Controller('crm/leads')
export class CrmController {
  constructor(
    @InjectRepository(Lead)
    private readonly leadRepository: Repository<Lead>,
  ) {}

  @Post()
  async createLead(@Body() body: any) {
    const lead = this.leadRepository.create({
      name: body.name,
      email: body.email,
      status: body.status || 'NEW',
    });
    await this.leadRepository.save(lead);
    return lead;
  }

  @Get()
  async getLeads(@Query() query: any) {
    const leads = await this.leadRepository.find({ order: { createdAt: 'DESC' } });
    return { leads, total: leads.length };
  }

  @Patch(':id/status')
  async updateLeadStatus(@Param('id') id: string, @Body('status') status: string) {
    await this.leadRepository.update(id, { status });
    return { message: `Lead ${id} status updated to ${status}` };
  }
}
