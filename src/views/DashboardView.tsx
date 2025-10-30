import { HealthChart } from "./HealthChart";
import { StatsCard } from "./StatsCard";
import { HealthRecordController } from "../controllers/HealthRecordController";

export function DashboardView() {
  const records = HealthRecordController.useRecords();
  const stats = HealthRecordController.useStats(30);

  if (records === undefined || stats === undefined) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const recentRecords = records.slice(0, 30).reverse(); // Last 30 records, chronological order

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Health Dashboard</h2>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <StatsCard
            title="Total Records"
            value={stats.totalRecords.toString()}
            subtitle="Last 30 days"
            color="blue"
          />
          <StatsCard
            title="Avg Weight"
            value={stats.avgWeight > 0 ? `${stats.avgWeight} kg` : "No data"}
            subtitle="Last 30 days"
            color="green"
          />
          <StatsCard
            title="Avg Calories"
            value={stats.avgCalories > 0 ? stats.avgCalories.toString() : "No data"}
            subtitle="Last 30 days"
            color="orange"
          />
          <StatsCard
            title="Avg Steps"
            value={stats.avgSteps > 0 ? stats.avgSteps.toLocaleString() : "No data"}
            subtitle="Last 30 days"
            color="purple"
          />
          <StatsCard
            title="Avg Sleep"
            value={stats.avgSleepHours > 0 ? `${stats.avgSleepHours}h` : "No data"}
            subtitle="Last 30 days"
            color="indigo"
          />
        </div>

        {records.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📊</div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">No health records yet</h3>
            <p className="text-gray-600 mb-4">Start tracking your health by adding your first record.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Weight Chart */}
            {recentRecords.some(r => r.weight) && (
              <HealthChart
                title="Weight Trend"
                data={recentRecords}
                dataKey="weight"
                color="rgb(34, 197, 94)"
                unit="kg"
              />
            )}

            {/* Calories Chart */}
            {recentRecords.some(r => r.calories) && (
              <HealthChart
                title="Calories Intake"
                data={recentRecords}
                dataKey="calories"
                color="rgb(249, 115, 22)"
                unit="cal"
              />
            )}

            {/* Steps Chart */}
            {recentRecords.some(r => r.steps) && (
              <HealthChart
                title="Daily Steps"
                data={recentRecords}
                dataKey="steps"
                color="rgb(147, 51, 234)"
                unit="steps"
              />
            )}

            {/* Sleep Chart */}
            {recentRecords.some(r => r.sleepHours) && (
              <HealthChart
                title="Sleep Hours"
                data={recentRecords}
                dataKey="sleepHours"
                color="rgb(99, 102, 241)"
                unit="hours"
              />
            )}

            {/* Heart Rate Chart */}
            {recentRecords.some(r => r.heartRate) && (
              <HealthChart
                title="Heart Rate"
                data={recentRecords}
                dataKey="heartRate"
                color="rgb(239, 68, 68)"
                unit="bpm"
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
