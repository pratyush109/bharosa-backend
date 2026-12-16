
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  IsOptional,
  IsIn,
  IsArray,
  IsInt,
  Min,
} from 'class-validator';

export class CreateUserDto {
 @IsNotEmpty()
 @IsIn(['customer', 'provider', 'admin'])
 role: string;

  @IsString()
  @IsNotEmpty()
  fullName: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @IsNotEmpty()
  mobileNumber: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  password: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  confirmPassword: string;

  @IsOptional()
  @IsString()
  profilePicture?: string;

 
  @IsOptional()
  @IsString()
  serviceCity?: string;


  @IsOptional()
  @IsString()
  serviceCategory?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  yearsOfExperience?: number;

  @IsArray()
  @IsOptional()
  @IsString({ each: true })
  skills?: string[];

  @IsOptional()
  @IsString()
  professionalDescription?: string;

  @IsOptional()
  @IsString()
  serviceLocation?: string;
}
