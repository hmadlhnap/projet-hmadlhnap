import Link from "next/link";

export type CompareRow = { label: string; href?: string; cells: string[] };

type CompareTableProps = {
  firstColumn: string;
  columns: string[];
  rows: CompareRow[];
};

/** A real table on large screens, and one block per row on phones. */
export default function CompareTable({
  firstColumn,
  columns,
  rows,
}: CompareTableProps): React.JSX.Element {
  return (
    <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card">
      <table className="block w-full text-left text-sm leading-6 md:table">
        <thead className="hidden bg-muted text-heading md:table-header-group">
          <tr>
            <th className="px-5 py-4 font-semibold">{firstColumn}</th>
            {columns.map((column) => (
              <th key={column} className="px-5 py-4 font-semibold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block md:table-row-group">
          {rows.map((row) => (
            <tr
              key={row.label}
              className="block border-t border-border p-5 first:border-t-0 md:table-row md:p-0 md:first:border-t"
            >
              <td className="block text-base font-semibold text-heading md:table-cell md:px-5 md:py-4 md:align-top md:text-sm">
                {row.href ? (
                  <Link
                    href={row.href}
                    prefetch={false}
                    className="text-primary hover:text-primary-hover"
                  >
                    {row.label}
                  </Link>
                ) : (
                  row.label
                )}
              </td>
              {row.cells.map((cell, index) => (
                <td
                  key={columns[index]}
                  className="mt-1 block text-text-secondary md:mt-0 md:table-cell md:px-5 md:py-4 md:align-top"
                >
                  <span className="font-semibold text-heading md:hidden">
                    {columns[index]}:{" "}
                  </span>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
