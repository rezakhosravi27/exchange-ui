import zod from 'zod';

export const loginRequestSchema = zod.object({
  username: zod.string({ required_error: 'Username is required' }),
  password: zod.string({ required_error: 'Password is required' }),
});
