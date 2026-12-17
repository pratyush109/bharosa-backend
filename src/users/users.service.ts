import { Injectable , BadRequestException,
  ConflictException, } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './entities/user.entity.js';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {


  constructor(
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
  ){}

 async findByEmail(email: string) {
    return this.userModel.findOne({
      email: email.trim().toLowerCase(),
    });
  }


  async createUser(userData: Partial<User>) {
    return this.userModel.create(userData);
  }

  
  async register(createUserDto: CreateUserDto) {

 
    const existingUser = await this.findByEmail(createUserDto.email);

    if (existingUser) {
      throw new ConflictException('Email is already registered');
    }

    
    const hashedPassword = await bcrypt.hash(
      createUserDto.password,
      10,
    );

    const { confirmPassword, ...userData } = createUserDto;

    const newUser = await this.createUser({
      ...userData,
      email: createUserDto.email.trim().toLowerCase(),
      password: hashedPassword,
    });


    const userObject = newUser.toObject();

    const { password, ...result } = userObject;

     return newUser;
  }


  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
