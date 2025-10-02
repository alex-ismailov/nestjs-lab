export class UserProfile {
  id!: number;
  authUserId!: string;
  email!: string;
  firstName!: string;
  lastName!: string;
  socialAvatarUrl?: string;
  customAvatarUrl?: string;
  createdAt!: Date;
  updatedAt!: Date;
}
