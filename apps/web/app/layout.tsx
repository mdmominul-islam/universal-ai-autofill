import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter, Noto_Sans_Bengali } from 'next/font/google';
import './globals.css';
const inter=Inter({subsets:['latin'],variable:'--font-inter',display:'swap'});
const bengali=Noto_Sans_Bengali({subsets:['bengali'],variable:'--font-bengali',display:'swap'});
export const metadata: Metadata = {title:'Universal AI Autofill',description:'Document intelligence workspace'};
export default function Layout({children}:{children:ReactNode}){return <html lang="en" className={inter.variable+' '+bengali.variable}><body>{children}</body></html>}
