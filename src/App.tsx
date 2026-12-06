import { Routes, Route, Navigate } from 'react-router';
import Layout, { Home, PageBySlug } from './components/Layout';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/sk" replace />} />
      <Route path="/:lang" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path=":slug" element={<PageBySlug />} />
      </Route>
      <Route path="*" element={<Navigate to="/sk" replace />} />
    </Routes>
  );
}
