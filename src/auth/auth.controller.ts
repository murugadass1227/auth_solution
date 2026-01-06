import { Controller } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Body, HttpCode, Post } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { ForgotPasswordDto } from './dto/forgot.dto';
import { ResetPasswordDto } from './dto/reset.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { ResendOtpDto } from './dto/resend-otp.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('signup')
    signup(@Body() signupDto: any) {
        return this.authService.signup(signupDto);
    }
    @Post('verify-otp')
    verify(@Body() body: VerifyOtpDto) {
      return this.authService.verifyOtp(body.email, body.otp);
    }
    
    @Post('resend-otp')
    @HttpCode(200)
    resendOtp(@Body() body: ResendOtpDto) {
      return this.authService.resendOtp(body.email);
    }

    @Post('login')
    login(@Body() loginDto: LoginDto) {
      return this.authService.login(loginDto.email, loginDto.password);
    }

    @Post('refresh')
    refresh(@Body() body: RefreshTokenDto) {
      return this.authService.refreshTokens(body.refreshToken);
    }

    @Post('forgot-password')
    forgotPassword(@Body() forgotPasswordDto: ForgotPasswordDto) {
      return this.authService.forgotPassword(forgotPasswordDto.email);
    }

    @Post('reset-password')
    resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
      return this.authService.resetPassword(resetPasswordDto.token, resetPasswordDto.password);
    }       
}
