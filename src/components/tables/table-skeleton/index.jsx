import { TableSkeletonStyles } from "./styles";

function TableSkeleton({ columns = 5, rows = 5 }) {
  return (
    <>
      {Array.from({ length: rows }, (_, rowIndex) => (
        <tr key={rowIndex} aria-hidden="true">
          {Array.from({ length: columns }, (_, columnIndex) => (
            <td key={columnIndex}>
              <TableSkeletonStyles $short={columnIndex === columns - 1} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

export default TableSkeleton;
