import { redirect } from 'next/navigation';
import { ROUTE_PREFIX } from '@/constants/content';

export default function RootPage() {
  redirect(`${ROUTE_PREFIX}/homepage`);
}
