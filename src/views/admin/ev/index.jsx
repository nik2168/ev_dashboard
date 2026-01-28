import React from "react";
import Card from "components/card";
import Widget from "components/widget/Widget";
import LineChart from "components/charts/LineChart";
import BarChart from "components/charts/BarChart";
import PieChart from "components/charts/PieChart";
import {
  MdElectricCar,
  MdOutlineBatteryChargingFull,
  MdVerified,
  MdInsights,
} from "react-icons/md";
import {
  avgRangeByMake,
  cafvBreakdown,
  computeEvMetrics,
  groupCount,
  loadEvData,
  rangeHistogram,
  topN,
  typeBreakdown,
  yearSeries,
} from "utils/evData";

const applePalette = [
  "#007AFF",
  "#34C759",
  "#FF9500",
  "#FF3B30",
  "#AF52DE",
  "#5AC8FA",
];

export default function EVDashboard() {
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");
  const [data, setData] = React.useState([]);
  const [metrics, setMetrics] = React.useState(null);

  React.useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        const d = await loadEvData();
        if (!mounted) return;
        setData(d);
        setMetrics(computeEvMetrics(d));
      } catch (e) {
        if (!mounted) return;
        setError(e?.message || "Failed to load EV dataset");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const year = metrics ? yearSeries(data) : { years: [], counts: [] };
  const topMakes = metrics ? groupCount(data, "Make").slice(0, 10) : [];
  const topCounties = metrics ? topN(data, "County", 10) : [];
  const topModels = metrics ? topN(data, "Model", 10) : [];
  const types = metrics
    ? typeBreakdown(data)
    : { labels: ["BEV", "PHEV"], series: [0, 0] };
  const cafv = metrics
    ? cafvBreakdown(data)
    : { labels: ["Eligible", "Not eligible", "Unknown"], series: [0, 0, 0] };
  const rangeBins = metrics
    ? rangeHistogram(data, 50, 400)
    : { labels: [], series: [] };
  const avgByMake = metrics
    ? avgRangeByMake(data, 25, 10)
    : { labels: [], series: [], counts: [] };

  const lineSeries = [
    {
      name: "Registrations",
      data: year.counts,
      color: applePalette[0],
    },
  ];
  const lineOptions = {
    chart: { toolbar: { show: false } },
    stroke: { curve: "smooth", width: 3 },
    grid: { borderColor: "rgba(163, 174, 208, 0.25)" },
    xaxis: {
      categories: year.years.map(String),
      labels: {
        style: { colors: "#A3AED0", fontSize: "12px", fontWeight: 500 },
      },
    },
    yaxis: { labels: { show: false } },
    tooltip: { theme: "light" },
    colors: [applePalette[0]],
  };

  const barData = [
    {
      name: "Vehicles",
      data: topMakes.map((x) => x.value),
    },
  ];
  const barOptions = {
    chart: { toolbar: { show: false } },
    plotOptions: { bar: { horizontal: true, borderRadius: 8 } },
    grid: { borderColor: "rgba(163, 174, 208, 0.25)" },
    xaxis: {
      categories: topMakes.map((x) => x.key),
      labels: {
        style: { colors: "#A3AED0", fontSize: "12px", fontWeight: 500 },
      },
    },
    yaxis: {
      labels: {
        style: { colors: "#A3AED0", fontSize: "12px", fontWeight: 500 },
      },
    },
    dataLabels: { enabled: false },
    tooltip: { theme: "light" },
    colors: [applePalette[1]],
  };

  const pieOptions = {
    labels: types.labels,
    colors: [applePalette[0], applePalette[2]],
    legend: { show: true, position: "bottom" },
    dataLabels: { enabled: false },
    tooltip: { theme: "light" },
  };

  const cafvPieOptions = {
    labels: cafv.labels,
    colors: [applePalette[1], applePalette[3], "#E5E7EB"],
    legend: { show: true, position: "bottom" },
    dataLabels: { enabled: false },
    tooltip: { theme: "light" },
  };

  const countiesBarData = [
    {
      name: "Vehicles",
      data: topCounties.map((x) => x.value),
    },
  ];
  const countiesBarOptions = {
    chart: { toolbar: { show: false } },
    plotOptions: { bar: { horizontal: true, borderRadius: 8 } },
    grid: { borderColor: "rgba(163, 174, 208, 0.25)" },
    xaxis: {
      categories: topCounties.map((x) => x.key),
      labels: {
        style: { colors: "#A3AED0", fontSize: "12px", fontWeight: 500 },
      },
    },
    yaxis: {
      labels: {
        style: { colors: "#A3AED0", fontSize: "12px", fontWeight: 500 },
      },
    },
    dataLabels: { enabled: false },
    tooltip: { theme: "light" },
    colors: [applePalette[4]],
  };

  const modelsBarData = [
    {
      name: "Vehicles",
      data: topModels.map((x) => x.value),
    },
  ];
  const modelsBarOptions = {
    chart: { toolbar: { show: false } },
    plotOptions: { bar: { horizontal: true, borderRadius: 8 } },
    grid: { borderColor: "rgba(163, 174, 208, 0.25)" },
    xaxis: {
      categories: topModels.map((x) => x.key),
      labels: {
        style: { colors: "#A3AED0", fontSize: "12px", fontWeight: 500 },
      },
    },
    yaxis: {
      labels: {
        style: { colors: "#A3AED0", fontSize: "12px", fontWeight: 500 },
      },
    },
    dataLabels: { enabled: false },
    tooltip: { theme: "light" },
    colors: [applePalette[5]],
  };

  const rangeBarData = [
    {
      name: "Vehicles",
      data: rangeBins.series,
    },
  ];
  const rangeBarOptions = {
    chart: { toolbar: { show: false } },
    grid: { borderColor: "rgba(163, 174, 208, 0.25)" },
    xaxis: {
      categories: rangeBins.labels,
      labels: {
        style: { colors: "#A3AED0", fontSize: "12px", fontWeight: 500 },
      },
    },
    yaxis: { labels: { show: false } },
    dataLabels: { enabled: false },
    tooltip: { theme: "light" },
    colors: [applePalette[2]],
    plotOptions: { bar: { borderRadius: 8, columnWidth: "55%" } },
  };

  const avgRangeBarData = [
    {
      name: "Avg Range (mi)",
      data: avgByMake.series,
    },
  ];
  const avgRangeBarOptions = {
    chart: { toolbar: { show: false } },
    plotOptions: { bar: { horizontal: true, borderRadius: 8 } },
    grid: { borderColor: "rgba(163, 174, 208, 0.25)" },
    xaxis: {
      categories: avgByMake.labels,
      labels: {
        style: { colors: "#A3AED0", fontSize: "12px", fontWeight: 500 },
      },
    },
    yaxis: {
      labels: {
        style: { colors: "#A3AED0", fontSize: "12px", fontWeight: 500 },
      },
    },
    dataLabels: { enabled: false },
    tooltip: { theme: "light" },
    colors: [applePalette[0]],
  };

  if (loading) {
    return (
      <div className="flex h-[70vh] w-full items-center justify-center">
        <Card extra="p-6">
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 animate-pulse rounded-full bg-brand-500" />
            <p className="font-dm text-sm font-medium text-gray-600">
              Loading EV dataset…
            </p>
          </div>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <Card extra="p-6">
        <p className="text-sm font-medium text-red-500">{error}</p>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {/* KPIs */}
      <div className="mt-3 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-3 3xl:grid-cols-6">
        <Widget
          icon={<MdElectricCar className="h-7 w-7" />}
          title={"Total Vehicles"}
          subtitle={metrics.total.toLocaleString()}
        />
        <Widget
          icon={<MdOutlineBatteryChargingFull className="h-7 w-7" />}
          title={"Avg Range (mi)"}
          subtitle={metrics.avgRange.toLocaleString()}
        />
        <Widget
          icon={<MdVerified className="h-7 w-7" />}
          title={"CAFV Eligible"}
          subtitle={`${metrics.cafvRate}%`}
        />
        <Widget
          icon={<MdInsights className="h-7 w-7" />}
          title={"Unique Makes"}
          subtitle={metrics.uniqueMakes.toLocaleString()}
        />
        <Widget
          icon={<MdInsights className="h-7 w-7" />}
          title={"Unique Models"}
          subtitle={metrics.uniqueModels.toLocaleString()}
        />
        <Widget
          icon={<MdInsights className="h-7 w-7" />}
          title={"Year Range"}
          subtitle={`${metrics.yearMin}–${metrics.yearMax}`}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card extra="p-6">
          <div className="mb-3">
            <p className="text-lg font-bold text-navy-700 dark:text-white">
              Registrations by Year
            </p>
            <p className="text-sm font-medium text-gray-600">
              Adoption trend over model years
            </p>
          </div>
          <div className="h-[320px] w-full">
            <LineChart series={lineSeries} options={lineOptions} />
          </div>
        </Card>

        <Card extra="p-6">
          <div className="mb-3">
            <p className="text-lg font-bold text-navy-700 dark:text-white">
              Vehicle Type Split
            </p>
            <p className="text-sm font-medium text-gray-600">BEV vs PHEV</p>
          </div>
          <div className="h-[320px] w-full">
            <PieChart series={types.series} options={pieOptions} />
          </div>
        </Card>
      </div>

      {/* More breakdown charts */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card extra="p-6">
          <div className="mb-3">
            <p className="text-lg font-bold text-navy-700 dark:text-white">
              CAFV Eligibility
            </p>
            <p className="text-sm font-medium text-gray-600">
              Policy eligibility coverage in the dataset
            </p>
          </div>
          <div className="h-[320px] w-full">
            <PieChart series={cafv.series} options={cafvPieOptions} />
          </div>
        </Card>

        <Card extra="p-6">
          <div className="mb-3">
            <p className="text-lg font-bold text-navy-700 dark:text-white">
              Electric Range Distribution
            </p>
            <p className="text-sm font-medium text-gray-600">
              Range buckets (miles) for vehicles with known range
            </p>
          </div>
          <div className="h-[320px] w-full">
            <BarChart chartData={rangeBarData} chartOptions={rangeBarOptions} />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5">
        <Card extra="p-6">
          <div className="mb-3">
            <p className="text-lg font-bold text-navy-700 dark:text-white">
              Top Makes
            </p>
            <p className="text-sm font-medium text-gray-600">
              Most common EV manufacturers in the dataset
            </p>
          </div>
          <div className="h-[420px] w-full">
            <BarChart chartData={barData} chartOptions={barOptions} />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card extra="p-6">
          <div className="mb-3">
            <p className="text-lg font-bold text-navy-700 dark:text-white">
              Top Counties
            </p>
            <p className="text-sm font-medium text-gray-600">
              Geographic concentration (top 10 counties)
            </p>
          </div>
          <div className="h-[420px] w-full">
            <BarChart
              chartData={countiesBarData}
              chartOptions={countiesBarOptions}
            />
          </div>
        </Card>

        <Card extra="p-6">
          <div className="mb-3">
            <p className="text-lg font-bold text-navy-700 dark:text-white">
              Top Models
            </p>
            <p className="text-sm font-medium text-gray-600">
              Most common vehicle models (top 10)
            </p>
          </div>
          <div className="h-[420px] w-full">
            <BarChart
              chartData={modelsBarData}
              chartOptions={modelsBarOptions}
            />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5">
        <Card extra="p-6">
          <div className="mb-3">
            <p className="text-lg font-bold text-navy-700 dark:text-white">
              Average Range by Make
            </p>
            <p className="text-sm font-medium text-gray-600">
              Top makes by average range (only makes with at least 25 vehicles
              with known range)
            </p>
          </div>
          <div className="h-[420px] w-full">
            <BarChart
              chartData={avgRangeBarData}
              chartOptions={avgRangeBarOptions}
            />
          </div>
        </Card>
      </div>

      {/* Insights */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Card extra="p-6">
          <p className="text-base font-bold text-navy-700 dark:text-white">
            Insight: BEV Dominance
          </p>
          <p className="mt-2 text-sm font-medium text-gray-600">
            Battery Electric Vehicles account for{" "}
            <span className="font-bold text-navy-700 dark:text-white">
              {metrics.total
                ? Math.round((metrics.bev / metrics.total) * 100)
                : 0}
              %
            </span>{" "}
            of the fleet, suggesting a strong preference for fully-electric
            drivetrains.
          </p>
        </Card>
        <Card extra="p-6">
          <p className="text-base font-bold text-navy-700 dark:text-white">
            Insight: Range Maturity
          </p>
          <p className="mt-2 text-sm font-medium text-gray-600">
            Average electric range is{" "}
            <span className="font-bold text-navy-700 dark:text-white">
              {metrics.avgRange} miles
            </span>{" "}
            with a best-in-dataset maximum of{" "}
            <span className="font-bold text-navy-700 dark:text-white">
              {metrics.maxRange} miles
            </span>
            .
          </p>
        </Card>
      </div>
    </div>
  );
}
