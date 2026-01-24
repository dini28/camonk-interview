import BlogList from '@/components/BlogList';
import { Outlet } from 'react-router-dom';

export default function BlogLayout() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 top-28 self-start overflow-y-auto z-30 flex flex-col">
                <BlogList viewMode="sidebar" />
            </div>

            <div className="lg:col-span-8 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <Outlet />
            </div>
        </div>
    );
}
