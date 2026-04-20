import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import * as crypto from 'crypto';

function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex');
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async register(data: any) {
    const { firstName, lastName, email, password } = data;
    const existing = await this.userRepository.findOne({ where: { email } });
    if (existing) {
      throw new BadRequestException('Email already registered.');
    }
    const user = this.userRepository.create({
      firstName,
      lastName,
      email,
      passwordHash: hashPassword(password),
    });
    await this.userRepository.save(user);
    return { id: user.id, email: user.email, message: 'User registered successfully!' };
  }

  async login(data: any) {
    const { email, password } = data;
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user || user.passwordHash !== hashPassword(password)) {
      throw new UnauthorizedException('Invalid email or password.');
    }
    return { userId: user.id, email: user.email, message: 'Login successful' };
  }

  async logout() {
    return { message: 'Logged out successfully' };
  }
}
