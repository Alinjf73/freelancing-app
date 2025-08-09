import { useEffect } from "react";
import useAuthorize from "../features/Authentication/useAuthorize";
import { useNavigate } from "react-router-dom";
import Loading from "./Loading";

function ProtectedRoute({ children }) {
  const { isLoading, isAuthenticated, isAuthorized, isVerified } =
    useAuthorize();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated && !isLoading) navigate("/auth");
    if (!isVerified && !isLoading) navigate("/not-access");
    if (!isAuthorized && !isLoading) navigate("/not-access", { replace: true });
  }, [isLoading, isAuthenticated, isAuthorized, navigate]);

  if (isLoading)
    return (
      <div className="flex items-center justify-center h-screen bg-seconday-100">
        <Loading color="rgb(var(--color-primary-900)" width="150" heigth="50" />
      </div>
    );

  if (isAuthenticated && isAuthorized) return children;
}

export default ProtectedRoute;
