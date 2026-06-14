import type { ReactNode } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { DashboardPage } from "./pages/DashboardPage";
import { LoginPage } from "./pages/LoginPage";
import { RecordDetailPage } from "./pages/RecordDetailPage";
import { RecordListPage } from "./pages/RecordListPage";
import { useAuth } from "./store/auth";

function Protected({ children }: { children: ReactNode }) {
  const token = useAuth((s) => s.token);
  return token ? children : <Navigate to="/login" replace />;
}

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<Protected><AppLayout /></Protected>}>
        <Route index element={<DashboardPage />} />
        <Route path=":object" element={<RecordListPage />} />
        <Route path=":object/:id" element={<RecordDetailPage />} />
      </Route>
    </Routes>
  );
}
