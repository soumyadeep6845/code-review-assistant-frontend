import { lazy, Suspense, type ReactElement } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import PageLoader from "./components/PageLoader";
import ProtectedRoute from "./utils/ProtectedRoute";

const Home = lazy(() => import("./pages/Home"));
const CodeReview = lazy(() => import("./pages/CodeReview"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Auth = lazy(() => import("./pages/Auth"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));

function page(name: string, element: ReactElement) {
  return <Suspense key={name} fallback={<PageLoader />}>{element}</Suspense>;
}

function App() {
  const isAuthenticated = !!localStorage.getItem("token");

  return (
    <Router>
      <ToastContainer />
      <Routes>
        {/* Public Authentication Route */}
        <Route path="/auth" element={isAuthenticated ? <Navigate to="/" replace /> : page("Auth", <Auth />)} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={page("Home", <Home />)} />
          <Route path="/review" element={page("CodeReview", <CodeReview />)} />
          <Route path="/about" element={page("About", <About />)} />
          <Route path="/contact" element={page("Contact", <Contact />)} />
          <Route path="*" element={page("NotFound", <NotFound />)} />
        </Route>

        {/* Default Redirect for Unmatched Routes */}
        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
