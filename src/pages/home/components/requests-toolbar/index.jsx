import { useState } from "react";
import { FiCalendar, FiDownload, FiSearch } from "react-icons/fi";

import {
  DateFilter,
  DateSelect,
  DownloadButton,
  FilterButton,
  SearchField,
  SearchInput,
  StatusFilters,
  ToolbarActions,
  ToolbarWrapper,
} from "./styles";

const dateRanges = ["7", "30", "90", "all"];

function RequestsToolbar({
  filters,
  statusFilter,
  onStatusFilterChange,
  searchQuery,
  onSearchQueryChange,
  onDownload,
  isDownloadDisabled,
  t,
}) {
  const [dateRange, setDateRange] = useState("all");

  const updateDateRange = (event) => {
    setDateRange(event.target.value);
    console.log(
      "TODO: call endpoint requests with method GET and date range:",
      event.target.value,
    );
  };

  return (
    <ToolbarWrapper>
      <StatusFilters>
        {filters.map((filter) => (
          <FilterButton
            key={filter.key}
            type="button"
            $active={statusFilter === filter.key}
            aria-pressed={statusFilter === filter.key}
            onClick={() => onStatusFilterChange(filter.key)}
          >
            <span>{t(`home.filters.${filter.key}`)}</span>
            <small>{filter.count}</small>
          </FilterButton>
        ))}
      </StatusFilters>

      <ToolbarActions>
        <DownloadButton
          type="button"
          aria-label={t("home.download")}
          title={t("home.download")}
          onClick={onDownload}
          disabled={isDownloadDisabled}
        >
          <FiDownload />
        </DownloadButton>

        <DateFilter>
          <FiCalendar aria-hidden="true" />
          <DateSelect
            aria-label={t("home.dateRange")}
            value={dateRange}
            onChange={updateDateRange}
          >
            {dateRanges.map((range) => (
              <option key={range} value={range}>
                {t(`home.dateRanges.${range}`)}
              </option>
            ))}
          </DateSelect>
        </DateFilter>

        <SearchField>
          <FiSearch aria-hidden="true" />
          <SearchInput
            type="search"
            aria-label={t("home.searchRequests")}
            placeholder={t("home.searchRequests")}
            value={searchQuery}
            onChange={(event) => onSearchQueryChange(event.target.value)}
          />
        </SearchField>
      </ToolbarActions>
    </ToolbarWrapper>
  );
}

export default RequestsToolbar;
