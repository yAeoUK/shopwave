
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RootLayout from './layouts/RootLayout'; // You'll create this
import StoreLayout from './layouts/StoreLayout';
import AdminLayout from './layouts/AdminLayout';

// Import all your page components
import LandingPage from './pages/LandingPage';
import StoreHomePage from './pages/store/StoreHomePage';
import ProductDetailPage from './pages/store/ProductDetailPage';
import CategoryPage from './pages/store/CategoryPage';
import SearchPage from './pages/store/SearchPage';
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import CategoriesPage from './pages/admin/CategoriesPage';
import ProductsPage from './pages/admin/ProductsPage';
import ProfilePage from './pages/admin/ProfilePage';
import SettingsPage from './pages/admin/SettingsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<LandingPage />} />

          {/* Store Routes */}
          <Route path="/:store_name" element={<StoreLayout />}>
            <Route index element={<StoreHomePage />} />
            <Route path="products/:slug" element={<ProductDetailPage />} />
            <Route path="category/:name" element={<CategoryPage />} />
            <Route path="search" element={<SearchPage />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/:store_name/admin" element={<AdminLayout />}>
             <Route index element={<Navigate to="dashboard" replace />} />
             <Route path="dashboard" element={<AdminDashboardPage />} />
             <Route path="login" element={<AdminLoginPage />} />
             <Route path="categories" element={<CategoriesPage />} />
             <Route path="products" element={<ProductsPage />} />
             <Route path="profile" element={<ProfilePage />} />
             <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
