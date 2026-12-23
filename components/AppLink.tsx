'use client';
// "Get the app" as a link: the top bar of the home page and the footer (founder, 2026-12-23). A phone: her own store in 1
// tap. A computer: the QR code at the end of the home page.
import { useEffect, useState } from 'react';
import { myStore } from '@/lib/my-store';

export function AppLink({ place, className }: { place: 'header' | 'footer'; className?: string }) {
  const [mine, setMine] = useState<ReturnType<typeof myStore>>(null);
  useEffect(() => setMine(myStore()), []);
  return <a className={className} href={mine?.href ?? '/#get'} data-app="" data-place={place} data-store={mine?.store}>Get the app</a>;
}
