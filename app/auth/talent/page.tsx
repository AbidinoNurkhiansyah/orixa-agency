import { TalentLoginForm } from '@/features/auth/components/talent-login-form';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft } from 'lucide-react';
import logoImg from '@/assets/images/orixa-logo.png';

export default function TalentLoginPage() {
  return <TalentLoginForm />;
}
