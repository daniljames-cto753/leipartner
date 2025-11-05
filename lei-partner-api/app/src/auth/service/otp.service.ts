import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Otp } from '../entity/otp.entity';
import { Repository } from 'typeorm';
import { User } from '../../user/entity/user.entity';
import otpConstants from '../constants/otp.constant';
import tokenExpirationConstants from '../constants/token-expiration.constant';

@Injectable()
export class OtpService {
  constructor(
    @InjectRepository(Otp) private readonly otpRepository: Repository<Otp>,
  ) {}

  async findByCode(code: number) {
    return await this.otpRepository.findOneBy({ code });
  }

  async findByCodeAndSession(code: number, sessionId: string) {
    return await this.otpRepository.findOne({
      where: {
        code,
        sessionId,
      },
    });
  }

  async generate(user: User, sessionId: string) {
    const code =
      Math.floor(Math.random() * otpConstants.maxNumber) +
      otpConstants.minNumber;

    const currentDate = new Date();
    currentDate.setSeconds(
      currentDate.getSeconds() + tokenExpirationConstants.otpExpirationInSecs,
    );

    const otp = { code, expirationTime: currentDate, user, sessionId };

    return await this.otpRepository.save(otp);
  }

  async isExpired(otp: Otp) {
    const currentDate = new Date();
    return otp.expirationTime < currentDate;
  }

  async delete(otp: Otp) {
    await this.otpRepository.delete({ id: otp.id });
  }
}
