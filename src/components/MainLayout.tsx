import Header from '@/components/Header';
import Hero from '@/components/Hero';

import Footer from '@/components/Footer';
import { Outlet } from 'react-router-dom';

export default function RootLayout() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <Header />
            <div className="flex-1 flex flex-col">
                <Hero />
                <main className="container mx-auto px-4 py-8 flex-1">
                    <Outlet />
                </main>
            </div>
            <Footer />
        </div>
    );
}
