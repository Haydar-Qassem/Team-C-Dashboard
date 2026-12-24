import styled from "styled-components";
import { NavLink } from "react-router-dom";

const SIDEBAR_WIDTH = "264px";
const COLLAPSED_WIDTH = "84px";

const transition = "250ms cubic-bezier(0.2, 0.8, 0.2, 1)";
const navItemTransition = "300ms ease";

export const Sidebar = styled.aside`
  display: flex;
  flex-direction: column;

  flex: 0 0
    ${({ $collapsed }) => ($collapsed ? COLLAPSED_WIDTH : SIDEBAR_WIDTH)};

  width: ${({ $collapsed }) => ($collapsed ? COLLAPSED_WIDTH : SIDEBAR_WIDTH)};

  height: 100vh;
  min-height: 0;
  flex-shrink: 0;

  padding: ${({ $collapsed }) => ($collapsed ? "24px 10px" : "24px 16px")};

  background: var(--ink-0);
  border-inline-end: 1px solid var(--ink-200);

  overflow: hidden;

  transition:
    width ${transition},
    flex-basis ${transition},
    padding ${transition};

  @media (max-width: 768px) {
    flex-basis: ${({ $collapsed }) => ($collapsed ? "64px" : "220px")};

    width: ${({ $collapsed }) => ($collapsed ? "64px" : "220px")};
  }
`;

export const Brand = styled.div`
  display: flex;
  align-items: center;
  justify-content: ${({ $collapsed }) =>
    $collapsed ? "center" : "flex-start"};

  gap: 10px;
  min-height: 69px;
  margin-bottom: 24px;
  overflow: hidden;

  img {
    width: 44px;
    height: auto;
  }
`;

export const BrandText = styled.div`
  display: ${({ $collapsed }) => ($collapsed ? "none" : "flex")};
  flex-direction: column;
  min-width: 0;

  white-space: nowrap;
  opacity: ${({ $collapsed }) => ($collapsed ? 0 : 1)};

  transform: ${({ $collapsed }) =>
    $collapsed ? "translateX(8px)" : "translateX(0)"};

  transition:
    opacity ${transition},
    transform ${transition};

  strong {
    color: var(--ink-900);
    font-size: var(--font-size-lg);
    font-weight: 600;
    line-height: 1.5;
  }

  span {
    /* margin-top: 3px; */
    color: var(--gold-700);
    font-size: var(--font-size-sm);
    line-height: 1.6;
  }
`;

export const Navigation = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 8px;

  h3 {
    font-size: var(--font-size-sm);
    color: var(--ink-400);
    line-height: 1.5;

    opacity: ${({ $collapsed }) => ($collapsed ? "0" : "1")};

    transition: opacity ${transition};
  }
`;

export const NavIndicator = styled.div`
  opacity: 0;
  position: absolute;
  top: 50%;
  inset-inline-start: 0;
  width: 3px;
  height: 24px;
  transform: translateY(-50%);
  border-radius: 999px;
  background: var(--gold-500);
  pointer-events: none;
  transition: opacity ${navItemTransition};
`;

export const NavItem = styled(NavLink)`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: ${({ $collapsed }) =>
    $collapsed ? "center" : "flex-start"};
  align-self: ${({ $collapsed }) => ($collapsed ? "center" : "stretch")};

  gap: ${({ $collapsed }) => ($collapsed ? "0" : "10px")};
  width: ${({ $collapsed }) => ($collapsed ? "44px" : "100%")};
  min-height: 44px;
  padding: ${({ $collapsed }) => ($collapsed ? "10px 0" : "10px 12px")};

  color: var(--ink-600);
  background: transparent;
  border-radius: 10px;

  text-decoration: none;
  white-space: nowrap;

  transition:
    background ${navItemTransition},
    color ${navItemTransition};

  &:hover {
    color: var(--ink-900);
    background: var(--gold-50);
  }

  &.active {
    color: var(--ink-900);
    background: var(--gold-100);

    ${NavIndicator} {
      opacity: 1;
    }
  }
`;

export const NavIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  width: 24px;
  height: 24px;

  font-size: 18px;
`;

export const NavLabel = styled.span`
  min-width: 0;
  overflow: hidden;

  opacity: ${({ $collapsed }) => ($collapsed ? 0 : 1)};
  max-width: ${({ $collapsed }) => ($collapsed ? "0" : "160px")};

  transition:
    opacity ${transition},
    max-width ${transition};

  font-size: 13px;
  font-weight: 500;
`;

export const NavBadge = styled.span`
  flex-shrink: 0;
  margin-inline-start: auto;
  padding: 4px 10px;

  color: var(--gold-700);
  background: var(--ink-0);
  border: 1px solid var(--gold-400);
  border-radius: 8px;

  font-size: 13px;
  line-height: 1.2;
`;

export const NavCount = styled.span`
  flex-shrink: 0;
  margin-inline-start: auto;
  padding: 0px 8px;

  color: var(--gold-400);
  background: var(--ink-900);
  border-radius: 999px;

  font-size: var(--font-size-sm);
  line-height: 1.5;
  font-family: var(--font-heading);
`;

export const SidebarFooter = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  margin-top: auto;
  padding-top: 24px;
`;

export const UserCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: ${({ $collapsed }) =>
    $collapsed ? "center" : "space-between"};
  /* justify-content: space-between; */

  gap: 10px;
  min-height: 64px;
  padding: ${({ $collapsed }) => ($collapsed ? "8px 0" : "12px")};

  background: ${({ $collapsed }) =>
    $collapsed ? "transparent" : "var(--ink-50)"};

  border-radius: 12px;
  overflow: hidden;
`;

export const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;

  white-space: nowrap;
  opacity: ${({ $collapsed }) => ($collapsed ? 0 : 1)};

  transition: opacity ${transition};
`;

export const UserName = styled.span`
  color: var(--ink-900);
  font-size: var(--font-size);
  font-weight: 600;
  line-height: 1.5;
  font-family: var(--font-heading);
`;

export const UserRole = styled.span`
  /* margin-top: 3px; */
  color: var(--gold-700);
  font-size: var(--font-size-sm);
  line-height: 1.6;
`;

export const CollapseButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: fit-content;

  gap: 10px;
  /* width: 100%; */
  /* min-height: 40px; */
  /* padding: 8px; */

  border: none;
  border-radius: 8px;
  background: transparent;

  color: var(--ink-500);
  cursor: pointer;

  font-size: var(--font-size);

  &:hover {
    /* background: var(--gold-50); */
    color: var(--ink-700);
  }
  transition: all 0.3s ease-in-out;
  /* span:hover {
    color: var(--ink-700);
  } */

  ${({ $collapsed }) =>
    $collapsed &&
    `
      align-self: center;
      justify-content: center;
      width: 40px;
      min-height: 40px;
      padding: 0;
      gap: 0;
    `}

  /* svg {
    flex-shrink: 0;
    font-size: 17px;
    transition: transform ${transition};
  } */

  ${({ $collapsed }) =>
    $collapsed &&
    `
      svg {
        transform: rotate(180deg);
      }
    `}

  [dir="rtl"] & svg {
    transform: rotate(180deg);
  }

  [dir="rtl"] & {
    ${({ $collapsed }) =>
      $collapsed &&
      `
        svg {
          transform: rotate(0deg);
        }
      `}
  }
`;

export const CollapseLabel = styled.span`
  white-space: nowrap;
  overflow: hidden;

  opacity: ${({ $collapsed }) => ($collapsed ? 0 : 1)};
  max-width: ${({ $collapsed }) => ($collapsed ? "0" : "120px")};

  transition:
    opacity ${transition},
    max-width ${transition};
`;
