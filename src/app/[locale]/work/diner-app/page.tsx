import { setRequestLocale } from 'next-intl/server';
import DinerAppClient from './DinerAppClient';

export default async function DinerAppPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <DinerAppClient />;
}
