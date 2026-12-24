import styled from "styled-components";
import { NavLink } from "react-router-dom";

const SIDEBAR_WIDTH = "264px";
const COLLAPSED_WIDTH = "84px";

const transitionDuration = "320ms";
const transition = `${transitionDuration} cubic-bezier(0.22, 0.61, 0.36, 1)`;
const navItemTransition = "220ms cubic-bezier(0.2, 0.8, 0.2, 1)";

export const Sidebar = styled.aside`
  display: flex;
  flex-direction: column;

  flex: 0 0
    ${({ $collapsed }) => ($collapsed ? COLLAPSED_WIDTH : SIDEBAR_WIDTH)};

  width: ${({ $collapsed }) => ($collapsed ? COLLAPSED_WIDTH : SIDEBAR_WIDTH)};

  height: 100vh;
  min-height: 0;
  flex-shrink: 0;

  padding: 24px 16px;

  background: var(--ink-0);
  border-inline-end: 1px solid var(--ink-200);

  overflow: hidden;

  transition:
    width ${transition},
    flex-basis ${transition};

  @media (max-width: 768px) {
    flex-basis: ${({ $collapsed }) =>
      $collapsed ? COLLAPSED_WIDTH : "220px"};

    width: ${({ $collapsed }) => ($collapsed ? COLLAPSED_WIDTH : "220px")};
  }
`;

export const Brand = styled.div`
  display: flex;
  align-items: center;
  justify-content: ${({ $collapsed }) =>
    $collapsed ? "center" : "flex-start"};

  gap: ${({ $collapsed }) => ($collapsed ? "0" : "10px")};
  min-height: 69px;
  margin-bottom: 24px;
  overflow: hidden;
  transition: gap ${transition};

  img {
    width: 44px;
    height: auto;
  }
`;

export const BrandText = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
  max-width: ${({ $collapsed }) =>
    $collapsed ? "0" : "calc(100% - 54px)"};
  overflow: hidden;

  white-space: nowrap;
  opacity: ${({ $collapsed }) => ($collapsed ? 0 : 1)};
  visibility: ${({ $collapsed }) =>
    $collapsed ? "hidden" : "visible"};

  transform: ${({ $collapsed }) =>
    $collapsed ? "translateX(8px)" : "translateX(0)"};

  transition:
    max-width ${transition},
    opacity 180ms ease,
    transform ${transition},
    visibility 0s linear
      ${({ $collapsed }) => ($collapsed ? transitionDuration : "0ms")};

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

    transition: opacity 180ms ease;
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
  justify-content: flex-start;
  align-self: flex-start;

  gap: ${({ $collapsed }) => ($collapsed ? "0" : "10px")};
  width: ${({ $collapsed }) => ($collapsed ? "48px" : "100%")};
  min-height: 44px;
  padding: 10px 12px;

  color: var(--ink-600);
  background: transparent;
  border-radius: 10px;

  text-decoration: none;
  white-space: nowrap;

  transition:
    width ${transition},
    gap ${transition},
    padding ${transition},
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
    opacity 180ms ease,
    max-width ${transition};

  font-size: 13px;
  font-weight: 500;
`;

export const NavBadge = styled.span`
  flex-shrink: 0;
  margin-inline-start: ${({ $collapsed }) => ($collapsed ? "0" : "auto")};
  max-width: ${({ $collapsed }) => ($collapsed ? "0" : "80px")};
  padding: ${({ $collapsed }) => ($collapsed ? "0" : "4px 10px")};
  overflow: hidden;
  opacity: ${({ $collapsed }) => ($collapsed ? 0 : 1)};
  visibility: ${({ $collapsed }) =>
    $collapsed ? "hidden" : "visible"};

  color: var(--gold-700);
  background: var(--ink-0);
  border: ${({ $collapsed }) =>
    $collapsed ? "0 solid var(--gold-400)" : "1px solid var(--gold-400)"};
  border-radius: 8px;

  font-size: 13px;
  line-height: 1.2;

  transition:
    max-width ${transition} ${({ $collapsed }) => ($collapsed ? "0ms" : transitionDuration)},
    padding ${transition} ${({ $collapsed }) => ($collapsed ? "0ms" : transitionDuration)},
    border-width ${transition} ${({ $collapsed }) => ($collapsed ? "0ms" : transitionDuration)},
    opacity 160ms ease ${({ $collapsed }) => ($collapsed ? "0ms" : transitionDuration)},
    visibility 0s linear ${({ $collapsed }) => ($collapsed ? "160ms" : transitionDuration)};
`;

export const NavCount = styled.span`
  flex-shrink: 0;
  margin-inline-start: ${({ $collapsed }) => ($collapsed ? "0" : "auto")};
  max-width: ${({ $collapsed }) => ($collapsed ? "0" : "48px")};
  padding: ${({ $collapsed }) => ($collapsed ? "0" : "0 8px")};
  overflow: hidden;
  opacity: ${({ $collapsed }) => ($collapsed ? 0 : 1)};
  visibility: ${({ $collapsed }) =>
    $collapsed ? "hidden" : "visible"};

  color: var(--gold-400);
  background: var(--ink-900);
  border-radius: 999px;

  font-size: var(--font-size-sm);
  line-height: 1.5;
  font-family: var(--font-heading);

  transition:
    max-width ${transition} ${({ $collapsed }) => ($collapsed ? "0ms" : transitionDuration)},
    padding ${transition} ${({ $collapsed }) => ($collapsed ? "0ms" : transitionDuration)},
    opacity 160ms ease ${({ $collapsed }) => ($collapsed ? "0ms" : transitionDuration)},
    visibility 0s linear ${({ $collapsed }) => ($collapsed ? "160ms" : transitionDuration)};
`;

export const SidebarFooter = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  margin-top: auto;
  padding-top: 24px;
`;

export const UserCard = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-start;

  min-height: 64px;
  padding: ${({ $collapsed }) => ($collapsed ? "8px 0" : "12px")};

  background: ${({ $collapsed }) =>
    $collapsed ? "transparent" : "var(--ink-50)"};

  border-radius: 12px;
  overflow: hidden;

  transition:
    background ${navItemTransition},
    padding ${transition};
`;

export const UserDetails = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
  max-width: ${({ $collapsed }) =>
    $collapsed ? "0" : "calc(100% - 56px)"};
  overflow: hidden;
  white-space: nowrap;
  opacity: ${({ $collapsed }) => ($collapsed ? 0 : 1)};
  visibility: ${({ $collapsed }) =>
    $collapsed ? "hidden" : "visible"};

  transition:
    max-width ${transition},
    opacity 160ms ease,
    visibility 0s linear ${({ $collapsed }) => ($collapsed ? "160ms" : "0ms")};
`;

export const UserAvatar = styled.div`
  position: absolute;
  top: 50%;
  inset-inline-end: ${({ $collapsed }) =>
    $collapsed ? "calc(50% - 20px)" : "12px"};
  width: 40px;
  height: 40px;

  transform: translateY(-50%);
  transition: inset-inline-end ${transition};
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
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  width: 100%;
  min-height: 40px;
  padding: 0;

  border: none;
  border-radius: 8px;
  background: transparent;

  color: var(--ink-500);
  cursor: pointer;

  font-size: var(--font-size);

  &:hover {
    color: var(--ink-700);
  }

  transition:
    color ${navItemTransition},
    background ${navItemTransition};

  .collapse-icon {
    position: absolute;
    top: 50%;
    inset-inline-start: ${({ $collapsed }) =>
      $collapsed ? "calc(50% - 9px)" : "0"};
    transform: translateY(-50%)
      ${({ $collapsed }) => ($collapsed ? "rotate(180deg)" : "rotate(0deg)")};
    transition:
      inset-inline-start ${transition},
      transform ${transition};
  }

  [dir="rtl"] & .collapse-icon {
    transform: translateY(-50%)
      ${({ $collapsed }) => ($collapsed ? "rotate(0deg)" : "rotate(180deg)")};
  }
`;

export const CollapseLabel = styled.span`
  white-space: nowrap;
  overflow: hidden;
  margin-inline-start: ${({ $collapsed }) => ($collapsed ? "0" : "28px")};

  opacity: ${({ $collapsed }) => ($collapsed ? 0 : 1)};
  max-width: ${({ $collapsed }) => ($collapsed ? "0" : "120px")};

  transition:
    margin-inline-start ${transition},
    opacity 160ms ease,
    max-width ${transition};
`;
