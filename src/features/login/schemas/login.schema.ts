import zod from 'zod';

export const loginSchema = zod.object({
  username: zod.string({ required_error: 'Username is required' }),
  password: zod.string({ required_error: 'Password is required' }),
});
