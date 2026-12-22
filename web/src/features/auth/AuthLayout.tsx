/**
 * @author Tyler Gaines
 * @description The frame shared by the login, sign-up and reset-password screens: the screen's name set large
 *   over the smoke background on the left, the form on the right. On small screens the name sits above the form.
 *   The name side is always dark; the form side follows the visitor's theme. Also exports the 48px input and
 *   52px button styles those screens use.
 * @traces UC-08, UC-09, UC-11, SE-NFR-05
 */
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { GlitchText, Logo } from '../../shared/ui';
import { SmokeBackdrop } from '../../shared/SmokeBackdrop';

export const AUTH_INPUT = 'input h-12 px-4';
export const AUTH_BUTTON = 'btn-primary h-[52px] w-full';

export function AuthLayout({ title, subtitle, children, footer, below }: { title: string; subtitle?: ReactNode; children: ReactNode; footer?: ReactNode; below?: ReactNode }) {
  return (
    <main className="grid min-h-screen bg-canvas lg:grid-cols-[1.1fr_1fr]">
      <div className="dark relative flex min-h-[46vh] flex-col justify-between gap-16 bg-canvas p-6 sm:p-10 lg:sticky lg:top-0 lg:h-screen">
        <SmokeBackdrop />
        <Link to="/" className="group relative self-start" aria-label="ProjectForge home">
          <Logo className="h-10" withName />
        </Link>
        <div className="relative">
          <h1 className="display text-[clamp(2.5rem,4.4vw,5.5rem)]">
            <GlitchText key={title} burst>{title}</GlitchText>
          </h1>
          {subtitle ? <p className="editorial mt-5 max-w-md text-2xl leading-tight text-ink sm:text-[28px]">{subtitle}</p> : null}
        </div>
      </div>
      <div className="flex flex-col justify-center px-6 py-12 sm:px-10">
        <div className="mx-auto w-full max-w-[440px]">
          {children}
          {footer ? <div className="mt-6 text-[15px] leading-[22px] text-body">{footer}</div> : null}
          {below ? <div className="mt-10">{below}</div> : null}
        </div>
      </div>
    </main>
  );
}
