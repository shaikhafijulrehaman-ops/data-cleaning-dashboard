import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Clean Data", value: 75 },
  { name: "Missing Values", value: 15 },
  { name: "Duplicates", value: 10 },
];

const COLORS = ["#22c55e", "#f59e0b", "#ef4444"];

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-4xl font-bold text-center mb-8">
        Data Cleaning & Reporting Dashboard
      </h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">Total Records</h2>
          <p className="text-3xl font-bold">12,500</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">Missing Values</h2>
          <p className="text-3xl font-bold text-orange-500">320</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">Duplicate Records</h2>
          <p className="text-3xl font-bold text-red-500">85</p>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-gray-500">Data Quality Score</h2>
          <p className="text-3xl font-bold text-green-600">92%</p>
        </div>

      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-2xl shadow mb-8">

        <h2 className="text-2xl font-bold mb-4">
          Data Cleaning Summary
        </h2>

        <div className="h-96">

          <ResponsiveContainer width="100%" height="100%">

            <PieChart>

              <Pie
                data={data}
                dataKey="value"
                outerRadius={140}
                label
              >

                {data.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}

              </Pie>

              <Tooltip />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* Report Table */}
      <div className="bg-white p-6 rounded-2xl shadow mb-8">

        <h2 className="text-2xl font-bold mb-4">
          Automated Report
        </h2>

        <table className="w-full">

          <thead>
            <tr className="border-b text-left">
              <th className="p-3">Issue Type</th>
              <th className="p-3">Count</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>

            <tr className="border-b">
              <td className="p-3">Missing Values</td>
              <td className="p-3">320</td>
              <td className="p-3 text-orange-500">Pending</td>
            </tr>

            <tr className="border-b">
              <td className="p-3">Duplicate Records</td>
              <td className="p-3">85</td>
              <td className="p-3 text-red-500">Detected</td>
            </tr>

            <tr>
              <td className="p-3">Cleaned Rows</td>
              <td className="p-3">11,950</td>
              <td className="p-3 text-green-600">Completed</td>
            </tr>

          </tbody>

        </table>

      </div>

      {/* Insights */}
      <div className="bg-white p-6 rounded-2xl shadow">

        <h2 className="text-2xl font-bold mb-4">
          Reporting Insights
        </h2>

        <ul className="list-disc pl-6 space-y-2 text-gray-700">

          <li>
            Most dataset issues were caused by missing customer information.
          </li>

          <li>
            Duplicate entries were automatically identified and flagged.
          </li>

          <li>
            Data quality improved significantly after preprocessing.
          </li>

          <li>
            Automated reporting reduced manual analysis time.
          </li>

        </ul>

      </div>

    </div>
  );
}

export default App;