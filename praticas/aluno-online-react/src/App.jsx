import { Routes, Route, Navigate } from "react-router";
import { useAuth } from "./contexts/useAuth.jsx";
import "./App.css";
import Boletos from "./pages/Boletos";
import Dashboard from "./pages/Dashboard";
import Faltas from "./pages/Faltas";
import Notas from "./pages/Notas";
import Requerimentos from "./pages/Requerimentos";
import RequerimentoForm from "./pages/RequerimentoForm";
import Layout from "./layouts/Layout";
import Login from "./pages/Login";

function ProtectedRoute({ children }) {
  const { autenticado } = useAuth();
  if (!autenticado) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="boletos" element={<Boletos />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="faltas" element={<Faltas />} />
        <Route path="notas" element={<Notas />} />
        <Route path="requerimentos" element={<Requerimentos />}>
          <Route path="novo" element={<RequerimentoForm />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default App;
