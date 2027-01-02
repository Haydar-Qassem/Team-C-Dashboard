import { useEffect, useRef, useState } from "react";
import { FiSearch, FiGlobe, FiBell, FiChevronDown } from "react-icons/fi";
import Avatar from "../../../../components/common/Avatar";
import PathConstants from "../../../../routes/pathConstants";
import {
  HeaderBar,
  HeaderTools,
  HeaderTitle,
  QuickSearch,
  LanguageButton,
  IconButton,
  UserChip,
  UserInfo,
  PopoverAnchor,
  HeaderPopover,
  PopoverButton,
  PopoverLink,
} from "./styles";

function TopBar({
  title,
  subtitle,

  // why we need to pass those here? we can directly figure those 4 props in this component
  language,
  direction,
  onToggleLanguage,
  t,

  searchQuery,
  onSearchQueryChange,
  pendingCount,
  onStatusFilterChange,

  showSearch = true,
}) {
  const searchInputRef = useRef(null);
  const [openPopover, setOpenPopover] = useState(null);

  useEffect(() => {
    const handleSearchShortcut = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleSearchShortcut);
    return () => window.removeEventListener("keydown", handleSearchShortcut);
  }, []);

  return (
    <HeaderBar>
      <div className="container">
        <HeaderTitle dir={direction}>
          <span>{subtitle}</span>
          <h1>{title}</h1>
        </HeaderTitle>

        <HeaderTools>
          <PopoverAnchor>
            <UserChip
              type="button"
              aria-expanded={openPopover === "account"}
              onClick={() =>
                setOpenPopover((current) =>
                  current === "account" ? null : "account",
                )
              }
            >
              <FiChevronDown />

              <UserInfo>
                <strong>{t("home.userName")}</strong>
                <small>{t("home.userRole")}</small>
              </UserInfo>

              <Avatar
                initials="مح"
                size="S"
                style={{
                  backgroundColor: "var(--gold-500)",
                  color: "var(--ink-950)",
                }}
              />
            </UserChip>
            {openPopover === "account" && (
              <HeaderPopover>
                <strong>{t("home.userName")}</strong>
                <p>{t("home.userRole")}</p>
                <PopoverLink
                  to={PathConstants.PROFILE}
                  onClick={() => setOpenPopover(null)}
                >
                  {t("home.viewProfile")}
                </PopoverLink>
              </HeaderPopover>
            )}
          </PopoverAnchor>

          <PopoverAnchor>
            <IconButton
              type="button"
              aria-label={t("home.notifications")}
              aria-expanded={openPopover === "notifications"}
              onClick={() =>
                setOpenPopover((current) =>
                  current === "notifications" ? null : "notifications",
                )
              }
            >
              <FiBell />
              {pendingCount > 0 && <span className="notification-dot" />}
            </IconButton>
            {openPopover === "notifications" && (
              <HeaderPopover>
                <strong>{t("home.notifications")}</strong>
                <p>
                  {t(
                    pendingCount
                      ? "home.pendingNotifications"
                      : "home.noPendingNotifications",
                    { count: pendingCount },
                  )}
                </p>
                {pendingCount > 0 && (
                  <PopoverButton
                    type="button"
                    onClick={() => {
                      onStatusFilterChange("pending");
                      setOpenPopover(null);
                    }}
                  >
                    {t("home.viewPending")}
                  </PopoverButton>
                )}
              </HeaderPopover>
            )}
          </PopoverAnchor>

          <LanguageButton
            type="button"
            onClick={onToggleLanguage}
            aria-label={t("home.changeLanguage")}
          >
            <FiGlobe />
            <span>{language === "ar" ? "AR" : "EN"}</span>
          </LanguageButton>

          {showSearch && (
            <QuickSearch>
              <input
                ref={searchInputRef}
                type="search"
                aria-label={t("home.quickSearch")}
                placeholder={t("home.quickSearch")}
                value={searchQuery}
                onChange={(event) => onSearchQueryChange(event.target.value)}
              />
              <FiSearch />
              <span className="shortcut">Ctrl/⌘ K</span>
            </QuickSearch>
          )}
        </HeaderTools>
      </div>
    </HeaderBar>
  );
}

export default TopBar;
