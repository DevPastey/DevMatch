import {
  Controller,
  Get,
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
import { ProfilesService } from './profiles.service';

@Controller('profiles')
export class ProfilesController {
  constructor(private readonly profilesService: ProfilesService) {}
  // GET /profiles
  @Get()
  @ApiResponse({ status: 200, description: 'List of profiles' })
  @ApiOperation({
    summary: 'Get all profiles',
    description: 'Returns a list of profiles, optionally filtered by location',
  })
  findAll() {
    return this.profilesService.findAll();
  }

  // GET /profiles/:id
  @Get(':id')
  @ApiResponse({ status: 200, description: 'Profile found' })
  @ApiResponse({ status: 404, description: 'Profile not found' })
  @ApiOperation({
    summary: 'Get profile by ID',
    description: 'Returns a profile based on its ID',
  })
  findById(@Param('id') id: string) {
    return this.profilesService.findById(id);
  }

  // POST /profiles
  @Post()
  @ApiOperation({
    summary: 'Create a new profile',
    description: 'Creates a new profile with the provided name and description',
  })
  create(@Body() createProfileDto: CreateProfileDto) {
    return this.profilesService.create(createProfileDto);
  }

  // PUT /profiles/:id
  @Put(':id')
  @ApiOperation({
    summary: 'Update a profile',
    description:
      'Updates an existing profile with the provided name and description',
  })
  async update(
    @Param('id') id: string,
    @Body() updateProfileDto: UpdateProfileDto,
  ) {
    const updatedProfile = await this.profilesService.findByIdAndUpdate(
      id,
      updateProfileDto,
    );

    if (!updatedProfile) {
      return {
        statusCode: HttpStatus.NOT_FOUND,
        message: `Profile with ID ${id} not found`,
      };
    }
    return updatedProfile;
  }

  // DELETE /profiles/:id
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Delete a profile',
    description: 'Deletes a profile based on its ID',
  })
  remove(@Param('id') id: string) {
    if (!id) {
      return {
        statusCode: HttpStatus.BAD_REQUEST,
        message: 'Profile ID is required',
      };
    }
    const res = this.profilesService.findByIdAndDelete(id);
    console.log({ message: `Profile with ID ${id} deleted` });

    return res;
  }
}
