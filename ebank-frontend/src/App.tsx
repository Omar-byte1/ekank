import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { NotificationProvider } from "./context/NotificationContext";
import { RequireAuth } from "./components/RequireAuth";
import { AppLayout } from "./components/AppLayout";
import SessionTimeoutManager from "./components/SessionTimeoutManager";
import { LoginPage } from "./pages/LoginPage";
import { ClientDashboardPage } from "./pages/ClientDashboardPage";
import { AgentDashboardPage } from "./pages/AgentDashboardPage";
import { ClientDirectoryPage } from "./pages/ClientDirectoryPage";
import { TransferPage } from "./pages/TransferPage";
import { ChangePasswordPage } from "./pages/ChangePasswordPage";
import { NewClientPage } from "./pages/NewClientPage";
import { NewAccountPage } from "./pages/NewAccountPage";
import { HistoryPage } from "./pages/HistoryPage";

const App = () => (
  <NotificationProvider>
    <SessionTimeoutManager />
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<RequireAuth />}>
          <Route element={<AppLayout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<ClientDashboardPage />} />
            <Route path="/agent" element={<AgentDashboardPage />} />
            <Route path="/clients" element={<ClientDirectoryPage />} />
            <Route path="/transfer" element={<TransferPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/clients/new" element={<NewClientPage />} />
            <Route path="/accounts/new" element={<NewAccountPage />} />
            <Route path="/account/security" element={<ChangePasswordPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  </NotificationProvider>
);

export default App;
