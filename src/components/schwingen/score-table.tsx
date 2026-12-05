import type { ScoreRow } from "@/content/schwingen/types";
import type { Locale } from "@/types/locale";

interface ScoreTableProps {
  rows: ScoreRow[];
  locale: Locale;
  columns: {
    score: string;
    result: string;
    description: string;
  };
}

export function ScoreTable({ rows, locale, columns }: ScoreTableProps) {
  return (
    <div className="overflow-x-auto border border-border bg-card">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-border bg-secondary/60 text-sm font-medium text-muted-foreground">
            <th scope="col" className="px-5 py-3.5">
              {columns.score}
            </th>
            <th scope="col" className="px-5 py-3.5">
              {columns.result}
            </th>
            <th scope="col" className="px-5 py-3.5">
              {columns.description}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border text-base">
          {rows.map(row => (
            <tr key={`${row.score}-${row.symbol}`}>
              <td className="whitespace-nowrap px-5 py-4 font-serif text-xl text-primary tabular-nums">
                {row.score}
                <span className="ml-2 font-sans text-sm font-medium text-muted-foreground">
                  (
                  {row.symbol}
                  )
                </span>
              </td>
              <td className="px-5 py-4 font-medium text-foreground">
                {row.label[locale]}
              </td>
              <td className="px-5 py-4 text-muted-foreground">
                {row.description[locale]}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
