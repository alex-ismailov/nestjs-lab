import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';
import { CreateUserProfileSchema } from './create-user-profile.dto';

const UpdateUserProfileSchema = CreateUserProfileSchema.partial();

export class UpdateUserProfileDto extends createZodDto(
  UpdateUserProfileSchema
) {}
