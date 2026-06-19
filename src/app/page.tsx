import { redirect } from 'next/navigation';

export default function RootPage() {
  // Automatically redirect anyone who visits the root domain to your new prefix folder
  redirect('/pages/homepage');
}