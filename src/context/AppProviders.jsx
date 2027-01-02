import { HelmetProvider } from "react-helmet-async";
import { AuthProvider } from "./auth/AuthProvider";
import QueryProvider from "../providers/query-provider";

export const AppProviders = ({ children }) => {
  return (
    <HelmetProvider>
      <QueryProvider>
        <AuthProvider>{children}</AuthProvider>
      </QueryProvider>
    </HelmetProvider>
  );
};