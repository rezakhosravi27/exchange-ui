import type { MouseEvent } from 'react';
import { Shield } from 'lucide-react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { LoginForm } from '../components/login-form';
import useViewModel from '../view-models/useViewModel';
import { Card, CardContent } from '@/components/ui/card';

const springConfig = { stiffness: 160, damping: 24, mass: 0.4 } as const;
const containerVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: 'easeOut',
      staggerChildren: 0.18,
    },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
} as const;

export default function LoginView() {
  const { onSubmit, loginForm, loginMutation } = useViewModel();

  const cursorX = useMotionValue(50);
  const cursorY = useMotionValue(50);

  const smoothCursorX = useSpring(cursorX, springConfig);
  const smoothCursorY = useSpring(cursorY, springConfig);

  const interactiveGlow = useMotionTemplate`radial-gradient(900px circle at ${smoothCursorX}% ${smoothCursorY}%, rgba(136, 94, 255, 0.32), transparent 65%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    cursorX.set(x);
    cursorY.set(y);
  };

  const handleMouseLeave = () => {
    cursorX.set(50);
    cursorY.set(50);
  };

  return (
    <motion.section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0b011a] px-4 text-white"
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ background: interactiveGlow }}
      />
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(125,46,255,0.35),transparent_60%)]"
        animate={{ opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(20,162,255,0.22),transparent_65%)] mix-blend-screen"
        animate={{ opacity: [0.2, 0.45, 0.2] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      />
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-10 [background-image:linear-gradient(135deg,rgba(255,255,255,0.22)_1px,transparent_1px)] [background-size:60px_60px]"
        animate={{ backgroundPosition: ['0% 0%', '6% 8%', '0% 0%'] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      />
      <motion.span
        className="pointer-events-none absolute top-24 left-[12%] h-28 w-28 rounded-full bg-gradient-to-br from-fuchsia-500/35 via-transparent to-transparent blur-3xl"
        animate={{ scale: [0.92, 1.08, 0.92], opacity: [0.2, 0.55, 0.2] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.span
        className="pointer-events-none absolute bottom-24 right-[10%] h-32 w-32 rounded-full bg-gradient-to-br from-indigo-400/30 via-transparent to-transparent blur-3xl"
        animate={{ scale: [1, 1.12, 1], opacity: [0.18, 0.5, 0.18] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-xl space-y-10"
      >
        <motion.div variants={itemVariants} className="text-center">
          <motion.p
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="text-xs uppercase tracking-[0.55em] text-violet-200/80"
          >
            Welcome to
          </motion.p>
          <motion.h1
            variants={itemVariants}
            className="mt-4 text-4xl font-semibold tracking-tight text-white drop-shadow-[0_0_35px_rgba(125,46,255,0.4)]"
          >
            Dashboard
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="mt-3 text-sm text-violet-200/70"
          >
            Authenticate to enter the decentralized operations dashboard.
          </motion.p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.02 }}
          transition={{ type: 'spring', stiffness: 140, damping: 12 }}
        >
          <Card className="relative overflow-hidden border-white/10 bg-white/5 p-0 text-white shadow-[0_35px_70px_rgba(72,0,160,0.45)] backdrop-blur-2xl">
            <motion.div
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent"
              animate={{ opacity: [0.25, 0.45, 0.25] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="pointer-events-none absolute -top-28 right-16 h-48 w-48 rounded-full bg-fuchsia-500/35 blur-3xl"
              animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.3, 0.5, 0.3] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="pointer-events-none absolute -bottom-32 left-12 h-56 w-56 rounded-full bg-indigo-600/25 blur-3xl"
              animate={{ scale: [1, 1.1, 1], opacity: [0.25, 0.45, 0.25] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            />
            <div className="relative z-10 space-y-8 px-8 pb-10 pt-10">
              <motion.div
                className="flex justify-center"
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <motion.div
                  className="rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/30 via-fuchsia-500/40 to-blue-500/30 p-3 shadow-[0_0_45px_rgba(125,46,255,0.45)]"
                  animate={{ rotate: [0, 2, -2, 0], scale: [1, 1.02, 1] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Shield className="size-12 text-white" />
                </motion.div>
              </motion.div>
              <CardContent className="px-0">
                <LoginForm
                  onSubmit={onSubmit}
                  loginForm={loginForm}
                  loginMutation={loginMutation}
                />
              </CardContent>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
