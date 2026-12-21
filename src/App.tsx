import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { routes } from "@/routes";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { AuthProvider } from "@/hooks/AuthProvider";

function NotFoundPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-3xl font-bold">No encontramos esa página</h1>
      <p>La dirección no coincide con ninguna vista disponible.</p>
      <Link to="/" className="font-bold text-primary underline">
        Volver al inicio
      </Link>
    </main>
  );
}

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {routes.map(({ path, element }) => (
              <Route key={path} path={path} element={element} />
            ))}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
