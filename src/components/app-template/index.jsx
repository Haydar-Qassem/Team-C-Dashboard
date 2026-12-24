import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import styled from "styled-components";

import {
  getLocalStorage,
  setLocalStorage,
} from "../../helpers/local-storage";
import AdminSidebar from "../admin-sidebar";

const SIDEBAR_COLLAPSED_STORAGE_KEY = "adminSidebarCollapsed";

const AppShell = styled.div`
  display: flex;
  flex-direction: row;

  width: 100%;
  height: 100vh;
  min-height: 0;

  overflow: hidden;
  background: var(--ink-0);
`;

const AppMain = styled.main`
  /* display: flex; */
  flex: 1 1 0%;

  /* flex-direction: column; */

  /* min-width: 0; */
  /* min-height: 0; */
  /* height: 100%; */

  overflow-x: hidden;
  overflow-y: auto;
`;

const AppTemplate = ({
  pageTitle,
  pageDescription,
  path,
  sidebar = true,
  children,
}) => {
  const location = useLocation();

  const [sidebarCollapsed, setSidebarCollapsed] = useState(
    () => getLocalStorage(SIDEBAR_COLLAPSED_STORAGE_KEY) === true,
  );

  const canonicalPath = path || location.pathname || "/";

  const title = pageTitle ? `${pageTitle} | Challenges` : "Challenges";

  const description = pageDescription || "Challenges React Project";

  const toggleSidebar = () => {
    const nextCollapsed = !sidebarCollapsed;
    setSidebarCollapsed(nextCollapsed);
    setLocalStorage(SIDEBAR_COLLAPSED_STORAGE_KEY, nextCollapsed);
  };

  return (
    <AppShell className="app-shell">
      <Helmet>
        <title>{title}</title>
        <meta name="title" content={title} />
        <meta name="description" content={description} />
        <link rel="canonical" href={canonicalPath} />
      </Helmet>

      {sidebar && (
        <AdminSidebar collapsed={sidebarCollapsed} onToggle={toggleSidebar} />
      )}

      <AppMain className="app-main">{children}</AppMain>
    </AppShell>
  );
};

export default AppTemplate;
