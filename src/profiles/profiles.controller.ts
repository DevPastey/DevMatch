import {
  Controller,
  Get,
  Query,
  Param,
  Post,
  Body,
  Put,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile-dto';
import { UpdateProfileDto } from './dto/create-profile-dto';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller('profiles')
export class ProfilesController {
  // GET /profiles
  @Get()
  @ApiResponse({ status: 200, description: 'List of profiles' })
  @ApiOperation({
    summary: 'Get all profiles',
    description: 'Returns a list of profiles, optionally filtered by location',
  })
  findAll(@Query('location') location: string) {
    return [{ location }];
  }

  // GET /profiles/:id
  @Get(':id')
  @ApiResponse({ status: 200, description: 'Profile found' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  @ApiOperation({
    summary: 'Get profile by ID',
    description: 'Returns a profile based on its ID',
  })
  findOne(@Param('id') id: string) {
    return { id };
  }

  // POST /profiles
  @Post()
  @ApiOperation({
    summary: 'Create a new profile',
    description: 'Creates a new profile with the provided name and description',
  })
  create(@Body() createProfileDto: CreateProfileDto) {
    return {
      name: createProfileDto.name,
      description: createProfileDto.description,
    };
  }

  // PUT /profiles/:id
  @Put(':id')
  @ApiOperation({
    summary: 'Update a profile',
    description:
      'Updates an existing profile with the provided name and description',
  })
  update(@Param('id') id: string, @Body() updateProfileDto: UpdateProfileDto) {
    if (id) {
      const result = {
        id,
        name: updateProfileDto.name,
        description: updateProfileDto.description,
      };

      console.log(result);
      return result;
    }
    return { message: 'Profile ID is required for update' };
  }

  // DELETE /profiles/:id
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Delete a profile',
    description: 'Deletes a profile based on its ID',
  })
  remove(@Param('id') id: string) {
    console.log({ message: `Profile with ID ${id} deleted` });
  }
}
