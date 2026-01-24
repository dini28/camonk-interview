import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import RootLayout from '@/components/MainLayout';
import BlogList from '@/components/BlogList';
import BlogDetail from '@/components/BlogDetail';
import BlogLayout from '@/components/BlogLayout';
import CreateBlog from '@/components/CreateBlog';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<BlogList viewMode="grid" />} />
          <Route path="blogs" element={<BlogLayout />}>
            <Route path=":id" element={<BlogDetail />} />
          </Route>
        </Route>
        <Route path="create" element={<CreateBlogRoute />} />
      </Routes>
    </BrowserRouter>
  );
}

function CreateBlogRoute() {
  const navigate = useNavigate();

  return <CreateBlog onClose={() => navigate("/")} />;
}

export default App;