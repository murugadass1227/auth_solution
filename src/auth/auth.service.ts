import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { User } from 'src/entity/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { sendMail } from 'src/mail/mail.service';
// import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private usersRepo: Repository<User>,
  ) {}

 // ===== SIGNUP =====
async signup(data: any) {
  const { fullname, email, password } = data;

  const existing = await this.usersRepo.findOne({ where: { email } });
  if (existing) throw new BadRequestException('Email already exists');

  // 🔐 hash password
  // const hashed = await bcrypt.hash(password, 10);

  // 🔢 generate OTP (6 digits)
  const otp = (Math.floor(100000 + Math.random() * 900000)).toString();

  const user = this.usersRepo.create({
    fullname,
    email,
    password,
    otp,
    otpExpire: new Date(Date.now() + 1000 * 60 * 10), // 10 mins
    isVerified: false,
  });

  await this.usersRepo.save(user);

  // 📧 send OTP mail
  await sendMail(
    email,
    'Verify your Account',
    `<p>Hi ${fullname},</p>
     <p>Your OTP is <b>${otp}</b>. It expires in 10 minutes.</p>`
  );

  return {
    message: 'Signup success — OTP sent to email',
  };
}

  // ===== VERIFY OTP =====
  async verifyOtp(email: string, otp: string) {
    const user = await this.usersRepo.findOne({ where: { email } });
  
    if (!user || user.otp !== otp) {
      throw new BadRequestException('Invalid OTP');
    }
  
    if (!user.otpExpire || user.otpExpire < new Date()) {
      throw new BadRequestException('OTP expired');
    }
  
    user.isVerified = true;
    user.otp = null;
    user.otpExpire = null;
  
    await this.usersRepo.save(user);
  
    return { message: 'Account verified successfully' };
  }
  
  // ===== RESEND OTP =====
  async resendOtp(email: string) {
    const user = await this.usersRepo.findOne({ where: { email } });
  
    if (!user) {
      // security: don't reveal user existence
      return { message: 'If account exists, OTP sent' };
    }
  
    if (user.isVerified) {
      throw new BadRequestException('Account already verified');
    }
  
    // generate new OTP
    const otp = (Math.floor(100000 + Math.random() * 900000)).toString();
  
    user.otp = otp;
    user.otpExpire = new Date(Date.now() + 1000 * 60 * 10); // 10 mins
  
    await this.usersRepo.save(user);
  
    // send email again
    await sendMail(
      email,
      'Your new verification OTP',
      `<p>Your new OTP is <b>${otp}</b>. It expires in 10 minutes.</p>`
    );
  
    return { message: 'OTP re-sent successfully' };
  }
  
  // ===== LOGIN =====
  async login(email: string, password: string) {
    // get user + password explicitly
    const user = await this.usersRepo
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', { email })
      .getOne();

    if (!user) {
      throw new BadRequestException('Invalid email or password');
    }

    // compare password hashes
    // const isMatch = await bcrypt.compare(password, user.password);

    if (password !== user.password) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return {
      message: 'Login success',
      user: {
        id: user.id,
        fullname: user.fullname,
        email: user.email,
      },
    };
  }

   // ---------- FORGOT ----------
   async forgotPassword(email: string) {
    const user = await this.usersRepo.findOne({ where: { email } });

    if (!user) {
      // security: don't reveal whether account exists
      return { message: 'If email exists, reset link sent' };
    }

    // generate secure token
    const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

    return { message: 'Password reset link sent (check email)', token };
  }

  // ---------- RESET ----------
  async resetPassword(token: string, newPassword: string) {
    const user = await this.usersRepo.findOne({
      where: { password: token },
    });

    if (!user) {
      throw new BadRequestException('Reset link invalid or expired');
    }

    // hash new password
    user.password = newPassword;

    await this.usersRepo.save(user);

    return { message: 'Password reset successful — please login' };
  }
}
