import StatCard from "../stat-card";
import { StatsGrid } from "./styles";
import { stats } from "../../../../constants/stats-cards";

function StatsOverview({ rows, locale, selectedStatus, onStatusSelect, t }) {
  return (
    <StatsGrid>
      {stats.map((stat) => {
        const count =
          stat.status === "all"
            ? rows.length
            : rows.filter((row) => row.status === stat.status).length;
        const percentage = rows.length
          ? Math.round((count / rows.length) * 100)
          : 0;
        const formatCount = (value) =>
          new Intl.NumberFormat(locale).format(value);

        return (
          <StatCard
            key={stat.key}
            label={t(`home.stats.${stat.key}.label`)}
            value={formatCount(count)}
            note={t(`home.stats.${stat.key}.note`, {
              count: formatCount(count),
              percentage: formatCount(percentage),
            })}
            accent={stat.accent}
            selected={selectedStatus === stat.status}
            onClick={() => onStatusSelect(stat.status)}
          />
        );
      })}
    </StatsGrid>
  );
}

export default StatsOverview;
