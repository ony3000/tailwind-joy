import { Table } from "tailwind-joy";
import type { Settings } from "../playground/controls";

export default function Example({
  size,
  hoverRow,
  stickyHeader,
  stripe,
  t,
}: Settings<"Table">) {
  const cities = [t("Seoul", "서울"), t("Busan", "부산"), t("Jeju", "제주")];
  return (
    <div className="max-h-52 w-full max-w-md overflow-auto" tabIndex={0}>
      <Table
        aria-label={t("Orders", "주문 목록")}
        size={size}
        hoverRow={hoverRow}
        stickyHeader={stickyHeader}
        stripe={stripe === "none" ? undefined : stripe}
      >
        <thead>
          <tr>
            <th>{t("Order", "주문")}</th>
            <th>{t("City", "도시")}</th>
            <th>{t("Items", "수량")}</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 9 }, (_, i) => (
            <tr key={i}>
              <td>#{320 + i}</td>
              <td>{cities[i % 3]}</td>
              <td>{i + 1}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
