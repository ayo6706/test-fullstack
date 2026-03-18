import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload, Staff } from '../common/interfaces/index.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'team-achieve-jwt-secret-key-2024',
    });
  }

  async validate(payload: JwtPayload): Promise<Omit<Staff, 'password'>> {
    return {
      id: payload.sub,
      name: payload.name,
      email: payload.email,
      role: payload.role as 'superAdmin' | 'admin' | 'staff',
    };
  }
}
