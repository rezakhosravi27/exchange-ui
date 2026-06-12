import { Loader2Icon } from 'lucide-react';
import { motion } from 'framer-motion';
import type zod from 'zod';
import type { loginSchema } from '../schemas/login.schema';
import type { UseFormReturn } from 'react-hook-form';
import type { UseMutationResult } from '@tanstack/react-query';
import type { LoginResponseType } from '../types/loginResponse.type';
import type { AxiosError } from 'axios';
import type { LoginRequestType } from '../types/loginAPI.type';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { TypographyP } from '@/components/ui/typography';

type Props = {
  loginForm: UseFormReturn<zod.infer<typeof loginSchema>>;
  onSubmit: (values: zod.infer<typeof loginSchema>) => void;
  loginMutation?: UseMutationResult<
    LoginResponseType,
    AxiosError,
    LoginRequestType
  >;
};

export function LoginForm({
  loginForm,
  onSubmit,
  loginMutation,
}: Readonly<Props>) {
  const formVariants = {
    hidden: {
      opacity: 0,
      y: 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: 'easeOut',
        staggerChildren: 0.12,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: 'easeOut',
      },
    },
  } as const;

  return (
    <Form {...loginForm}>
      <motion.form
        onSubmit={loginForm.handleSubmit(onSubmit)}
        variants={formVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto w-full max-w-md space-y-6"
      >
        <motion.div variants={itemVariants} className="space-y-2 text-center">
          <motion.h2
            variants={itemVariants}
            className="text-3xl font-semibold tracking-tight text-white"
          >
            Admin Access
          </motion.h2>
          <motion.div variants={itemVariants}>
            <TypographyP className="text-sm text-violet-200/70">
              Log in with your secure credentials to sync with the network core.
            </TypographyP>
          </motion.div>
        </motion.div>

        <FormField
          control={loginForm.control}
          name="username"
          render={({ field }) => (
            <motion.div variants={itemVariants}>
              <FormItem className="space-y-3 text-left">
                <FormLabel className="text-sm font-medium text-violet-100/80">
                  Username
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="Username"
                    className="border-white/10 bg-white/5 text-white placeholder:text-violet-100/40 focus-visible:border-violet-400/70 focus-visible:ring-violet-400/50"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            </motion.div>
          )}
        />

        <FormField
          control={loginForm.control}
          name="password"
          render={({ field }) => (
            <motion.div variants={itemVariants}>
              <FormItem className="space-y-3 text-left">
                <FormLabel className="text-sm font-medium text-violet-100/80">
                  Password
                </FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Password"
                    className="border-white/10 bg-white/5 text-white placeholder:text-violet-100/40 focus-visible:border-violet-400/70 focus-visible:ring-violet-400/50"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            </motion.div>
          )}
        />

        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.97 }}
        >
          <Button
            type="submit"
            className="w-full border border-white/10 bg-gradient-to-r from-[#8b5cf6] via-[#a855f7] to-[#6366f1] text-base font-medium text-white shadow-[0_18px_30px_rgba(99,102,241,0.35)] transition-all hover:shadow-[0_25px_45px_rgba(99,102,241,0.45)] focus-visible:ring-violet-400/60"
            size="lg"
            disabled={loginMutation?.isPending}
          >
            {loginMutation?.isPending && (
              <Loader2Icon className="animate-spin text-white" />
            )}
            Login
          </Button>
        </motion.div>
      </motion.form>
    </Form>
  );
}
