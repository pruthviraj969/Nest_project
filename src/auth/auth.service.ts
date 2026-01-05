import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUser.dto';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { LoginUserDto } from './dto/loginUser.dto';

@Injectable()
export class AuthService {

    constructor(private readonly userService: UserService,
        private readonly jwtService: JwtService,
    ){};

    async register(registerUserDto: RegisterDto) {

        console.log("registerUserDto", registerUserDto)

        const saltRounds = 10;
        const hash = await bcrypt.hash(registerUserDto.password, saltRounds)

        const user = await this.userService.createUser({...registerUserDto, password: hash}) ;

        const payload = {sub: user._id}
        const token = await this.jwtService.signAsync(payload);
        console.log(token);
        return { 
            access_token: token,
            message:"User SignUp Successfully Done"       
        };
    }

    async login(loginUserDto: LoginUserDto) {
    const { email, password } = loginUserDto;


    const user = await this.userService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password,
    );

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { sub: user._id, role: user.role };
    const token = await this.jwtService.signAsync(payload);

    return {
      access_token: token,
      message: "user Login Successfully Welcome User"
    };

    }
}
