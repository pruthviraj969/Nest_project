import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/registerUser.dto';
import { LoginUserDto } from './dto/loginUser.dto';
import { AuthGuard } from './auth.guard';
import { UserService } from 'src/user/user.service';

@Controller('auth')
export class AuthController {

    // authService: AuthService;

    // constructor (authService: AuthService) {
    //     this.authService = authService;
    // }

    constructor (private readonly authService: AuthService, private readonly UserService: UserService) {}

    @Post('register')
    async register(@Body() registerUserDto: RegisterDto) {
        const token = await this.authService.register(registerUserDto);
        return token
    }

    @Post("login")
    async login(@Body() loginUserDto: LoginUserDto) {
        return this.authService.login(loginUserDto);
    }

    @UseGuards(AuthGuard)
    @Get('profile')  
    async getProfile(@Request() req) {

        const userId = req.user.sub;

        const user = await this.UserService.getUserById(userId);

        console.log(user)
        return {
          id: user?._id,
          Name:user?.Fname,
          Last_Name: user?.Lname,
          email: user?.email,  
        }
    }
}
