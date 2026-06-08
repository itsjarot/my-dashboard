const rows = [
  {
    kategori: "Makan (3x sehari luar)",
    bulanan: "Rp1.400.000 – 1.600.000",
    mingguan: "Rp350.000 – 400.000",
    catatan: "Warteg / nasi padang + promo",
  },
  {
    kategori: "Transport BBM",
    bulanan: "Rp150.000 – 250.000",
    mingguan: "Rp40.000 – 60.000",
    catatan: "Pertamax",
  },
  {
    kategori: "Pulsa + Internet",
    bulanan: "Rp100.000 – 150.000",
    mingguan: "Rp25.000 – 40.000",
    catatan: "by.u langganan kuota 12gb/bulan",
  },
  {
    kategori: "Listrik + Laundry + Lain",
    bulanan: "Rp150.000 – 200.000",
    mingguan: "Rp40.000 – 50.000",
    catatan: "batasan laundry perminggu",
  },
  {
    kategori: "Jajan / Reward",
    bulanan: "Rp150.000 – 200.000",
    mingguan: "Rp35.000 – 50.000",
    catatan: "kalau ga jajan, masukin aja ke tabungan",
  },
];

const total = {
  kategori: "Total",
  bulanan: "Rp2.000.000 – 2.200.000",
  mingguan: "Rp500.000 – 550.000",
};

export default function Budget() {
  return (
    <div className="col-span-2 bg-gray-800/50 backdrop-blur-sm border border-gray-700/40 rounded-xl p-6">
      <h2 className="text-xs font-semibold text-emerald-400 uppercase tracking-[0.15em] mb-4">
        Budget Bulanan
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-[11px] text-gray-500 uppercase tracking-wider">
              <th className="text-left font-medium pb-2 pr-4">Kategori</th>
              <th className="text-left font-medium pb-2 pr-4">Budget Bulanan</th>
              <th className="text-left font-medium pb-2 pr-4">Budget Mingguan</th>
              <th className="text-left font-medium pb-2">Catatan</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr
                key={i}
                className={i % 2 === 0 ? "" : "bg-gray-800/20"}
              >
                <td className="py-2 pr-4 text-gray-200">{row.kategori}</td>
                <td className="py-2 pr-4 font-mono text-gray-300 whitespace-nowrap">
                  {row.bulanan}
                </td>
                <td className="py-2 pr-4 font-mono text-gray-300 whitespace-nowrap">
                  {row.mingguan}
                </td>
                <td className="py-2 text-xs text-gray-500">{row.catatan}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t border-emerald-800/30 bg-emerald-900/20">
              <td className="py-2 pr-4 font-semibold text-emerald-300">
                {total.kategori}
              </td>
              <td className="py-2 pr-4 font-mono font-semibold text-emerald-300 whitespace-nowrap">
                {total.bulanan}
              </td>
              <td className="py-2 pr-4 font-mono font-semibold text-emerald-300 whitespace-nowrap">
                {total.mingguan}
              </td>
              <td className="py-2" />
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
