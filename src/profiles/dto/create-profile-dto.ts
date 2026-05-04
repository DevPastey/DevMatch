import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length } from 'class-validator';
export class CreateProfileDto {
  @ApiProperty({
    example: 'John Doe',
    minLength: 2,
    maxLength: 50,
  })
  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  name!: string;

  @ApiProperty({
    example: 'Devpastey_007',
    minLength: 2,
    maxLength: 50,
  })
  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  username!: string;

  @ApiProperty({ example: 'A software developer' })
  @IsString()
  description!: string;
}

export class UpdateProfileDto {
  @ApiProperty({
    example: 'John Doe',
    minLength: 2,
    maxLength: 50,
  })
  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  name!: string;

  @ApiProperty({ example: 'A software developer' })
  @IsString()
  description!: string;
}
