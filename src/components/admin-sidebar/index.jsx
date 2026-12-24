import {
  FiLayers,
  FiClipboard,
  FiGrid,
  FiUsers,
  FiChevronLeft,
} from "react-icons/fi";

import logo from "../../assets/brand/logo-mark.svg";
import logoutIcon from "../../assets/icons/logout.svg";
import collapseIcon from "../../assets/icons/sidebar.svg";

import {
  Sidebar,
  Brand,
  BrandText,
  Navigation,
  NavItem,
  NavIcon,
  NavLabel,
  NavBadge,
  NavCount,
  NavIndicator,
  SidebarFooter,
  UserCard,
  UserDetails,
  UserAvatar,
  UserInfo,
  UserName,
  UserRole,
  CollapseButton,
  CollapseLabel,
} from "./styles";
import { useTranslation } from "react-i18next";
import Avatar from "../common/Avatar";
import MaskedIcon from "../common/masked-icon";

const navigationItems = [
  {
    label: "الطلبات",
    path: "/",
    icon: FiClipboard,
    count: 24,
  },
  {
    label: "الخدمات",
    path: "/services",
    icon: FiGrid,
  },
  {
    label: "الموظفين",
    path: "/staff",
    icon: FiUsers,
    badge: "مدير",
  },
];

const AdminSidebar = ({ collapsed, onToggle }) => {
  const { t } = useTranslation();

  return (
    <Sidebar $collapsed={collapsed}>
      <Brand $collapsed={collapsed}>
        <BrandText $collapsed={collapsed} aria-hidden={collapsed}>
          <strong>{t("sideBar.title")}</strong>
          <span>{t("sideBar.subtitle")}</span>
        </BrandText>
        <img src={logo} alt="AlDandashi Logo" />
      </Brand>

      <Navigation $collapsed={collapsed}>
        <h3 aria-hidden={collapsed}>{t("sideBar.menu")}</h3>
        {navigationItems.map(({ label, path, icon: Icon, badge, count }) => (
          <NavItem
            key={label}
            to={path}
            end={path === "/"}
            $collapsed={collapsed}
            title={collapsed ? label : undefined}
          >
            <NavIndicator />
            <NavIcon>
              <Icon />
            </NavIcon>

            <NavLabel $collapsed={collapsed}>{label}</NavLabel>
            {badge && (
              <NavBadge $collapsed={collapsed} aria-hidden={collapsed}>
                {badge}
              </NavBadge>
            )}
            {count !== undefined && (
              <NavCount $collapsed={collapsed} aria-hidden={collapsed}>
                {count}
              </NavCount>
            )}
          </NavItem>
        ))}
      </Navigation>

      <SidebarFooter>
        <UserCard $collapsed={collapsed}>
          <UserDetails $collapsed={collapsed}>
            <MaskedIcon src={logoutIcon} color="var(--ink-500)" size={18} />
            <UserInfo>
              <UserName>سارة المحمد</UserName>
              <UserRole>موظفة</UserRole>
            </UserInfo>
          </UserDetails>

          <UserAvatar $collapsed={collapsed}>
            <Avatar size="M" initials={"سم"} />
          </UserAvatar>
        </UserCard>

        <CollapseButton
          type="button"
          $collapsed={collapsed}
          onClick={onToggle}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
        >
          <MaskedIcon src={collapseIcon} size={18} className="collapse-icon" />

          <CollapseLabel $collapsed={collapsed}>
            {t("sideBar.collapse")}
          </CollapseLabel>
        </CollapseButton>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AdminSidebar;
