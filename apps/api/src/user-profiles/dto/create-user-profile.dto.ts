import { z } from 'zod';
import { createZodDto } from 'nestjs-zod';

export const CreateUserProfileSchema = z.object({
  authUserId: z.string().min(1, 'Auth user ID is required'),
  email: z.string().email('Invalid email format'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  socialAvatarUrl: z.string().url('Invalid URL format').optional(),
  customAvatarUrl: z.string().url('Invalid URL format').optional(),
});

export class CreateUserProfileDto extends createZodDto(
  CreateUserProfileSchema
) {}
