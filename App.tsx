
import React, { useState, useEffect } from 'react';
import { ModuleId } from './types';
import { Sidebar } from './components/Sidebar';
import { CodeBlock } from './components/CodeBlock';
import { getAnalysisInsight } from './services/gemini';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { 
  MOCK_HOURLY_DATA, 
  WEEKDAY_DATA, 
  DISTANCE_BUCKETS 
} from './constants';
// Fixed: Added missing icon imports Briefcase, TrendingUp, Zap
import { BrainCircuit, Sparkles, MessageSquare, Briefcase, TrendingUp, Zap } from 'lucide-react';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleId>(ModuleId.PROJECT_OVERVIEW);
  const [aiInsight, setAiInsight] = useState<string>('');
  const [loadingInsight, setLoadingInsight] = useState(false);

  useEffect(() => {
    // Reset insight when switching modules
    setAiInsight('');
  }, [activeModule]);

  const generateAIInsight = async (query: string) => {
    setLoadingInsight(true);
    const insight = await getAnalysisInsight(activeModule, query);
    setAiInsight(insight);
    setLoadingInsight(false);
  };

  const renderContent = () => {
    switch (activeModule) {
      case ModuleId.PROJECT_OVERVIEW:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Project Understanding & Business Problem</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-blue-600">
                  <Briefcase size={20} /> Problem Definition
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Uber operates in a multi-sided marketplace where supply (drivers) and demand (riders) must be perfectly synchronized. The core business problem is addressing <strong>under-utilization</strong> during off-peak hours and <strong>supply deficits</strong> during peak hours, which lead to high wait times and lost revenue.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-emerald-600">
                  <TrendingUp size={20} /> Analysis Goals
                </h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>Optimize driver allocation patterns</li>
                  <li>Analyze trip distance influence on churn</li>
                  <li>Refine dynamic surge pricing models</li>
                  <li>Identify geographical hotspots</li>
                </ul>
              </div>
            </div>
            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
              <h4 className="font-bold text-blue-800 mb-2">Stakeholder Perspective</h4>
              <p className="text-blue-700 text-sm">"We need to reduce the standard deviation of ETAs across New York City by 15% without increasing driver fuel costs by more than 5%." — Regional Director</p>
            </div>
          </div>
        );

      case ModuleId.DATASET_SCHEMA:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Dataset Selection & Schema Understanding</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="px-6 py-4 font-semibold text-sm">Column</th>
                    <th className="px-6 py-4 font-semibold text-sm">Type</th>
                    <th className="px-6 py-4 font-semibold text-sm">Description</th>
                    <th className="px-6 py-4 font-semibold text-sm">Business Meaning</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    ['pickup_datetime', 'DateTime', 'Timestamp of ride start', 'Peak hour identification'],
                    ['dropoff_datetime', 'DateTime', 'Timestamp of ride end', 'Trip duration calc'],
                    ['trip_distance', 'Float', 'Total distance in miles/km', 'Fuel cost/Fare basis'],
                    ['fare_amount', 'Float', 'Base cost of the ride', 'Primary revenue stream'],
                    ['pickup_longitude', 'Float', 'GPS coordinate', 'Supply mapping'],
                    ['passenger_count', 'Int', 'Number of riders', 'Vehicle type optimization']
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-bold text-blue-600">{row[0]}</td>
                      <td className="px-6 py-4 text-sm font-mono text-gray-500">{row[1]}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{row[2]}</td>
                      <td className="px-6 py-4 text-sm font-medium">{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case ModuleId.DATA_CLEANING:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Python Data Cleaning (Pandas)</h2>
            <p className="text-gray-600">Garbage in, garbage out. High-fidelity transport data requires rigorous outlier handling.</p>
            <CodeBlock 
              language="python" 
              title="cleaning_uber_data.py"
              code={`
import pandas as pd
import numpy as np

# Load dataset
df = pd.read_csv('uber_rides.csv')

# 1. Handle Missing Locations
# Drop rows where coordinates are missing - critical for mapping
df.dropna(subset=['pickup_latitude', 'pickup_longitude'], inplace=True)

# 2. Timestamp Conversion
df['pickup_datetime'] = pd.to_datetime(df['pickup_datetime'], errors='coerce')
df.dropna(subset=['pickup_datetime'], inplace=True) # Remove invalid formats

# 3. Filter Impossible Trips
# Remove zero distance or negative fare amounts
df = df[(df['trip_distance'] > 0) & (df['fare_amount'] > 0)]

# 4. Remove Duplicates
df.drop_duplicates(inplace=True)

# 5. Outlier Removal (Using IQR)
Q1 = df['fare_amount'].quantile(0.25)
Q3 = df['fare_amount'].quantile(0.75)
IQR = Q3 - Q1
df = df[~((df['fare_amount'] < (Q1 - 1.5 * IQR)) | (df['fare_amount'] > (Q3 + 1.5 * IQR)))]
              `}
            />
          </div>
        );

      case ModuleId.FEATURE_ENGINEERING:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Advanced Feature Engineering</h2>
            <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl mb-6">
              <h3 className="text-emerald-800 font-bold mb-2 flex items-center gap-2">
                <Sparkles size={18} /> Why it matters for 2025?
              </h3>
              <p className="text-emerald-700 text-sm">
                ML models for ETA prediction and Surge need cyclic features (Sin/Cos of time) and categorical buckets to handle the non-linear nature of traffic.
              </p>
            </div>
            <CodeBlock 
              language="python"
              title="feature_engineering.py"
              code={`
# Cyclic time features
df['hour'] = df['pickup_datetime'].dt.hour
df['day_of_week'] = df['pickup_datetime'].dt.day_name()
df['is_weekend'] = df['pickup_datetime'].dt.dayofweek.isin([5, 6]).astype(int)

# Peak Hour Logic (Rush Hour)
df['is_peak'] = df['hour'].apply(lambda x: 1 if (7 <= x <= 10) or (16 <= x <= 19) else 0)

# Trip Classification
bins = [0, 2, 5, 10, 50, 200]
labels = ['Ultra-Short', 'Short', 'Medium', 'Long', 'Inter-City']
df['distance_bucket'] = pd.cut(df['trip_distance'], bins=bins, labels=labels)

# Fare per KM (Unit Economics)
df['fare_per_km'] = df['fare_amount'] / df['trip_distance']
              `}
            />
          </div>
        );

      case ModuleId.PEAK_HOUR_ANALYSIS:
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Peak Hour Demand Analysis</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Demand Heat (Hourly)</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={MOCK_HOURLY_DATA}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="hour" fontSize={10} />
                      <YAxis fontSize={10} />
                      <Tooltip />
                      <Bar dataKey="rides" fill="#1d4ed8">
                        {MOCK_HOURLY_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={(entry.hour >= 8 && entry.hour <= 10) || (entry.hour >= 17 && entry.hour <= 19) ? '#ef4444' : '#1d4ed8'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="mt-4 text-xs text-gray-500 text-center">Red indicates "Extreme Demand" slots (Rush Hours)</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Weekly Distribution</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={WEEKDAY_DATA}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="day" fontSize={10} />
                      <YAxis fontSize={10} />
                      <Tooltip />
                      <Line type="monotone" dataKey="rides" stroke="#10b981" strokeWidth={3} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <p className="mt-4 text-xs text-gray-500 text-center">Peak activity spikes on Friday/Saturday nights</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100">
              <h3 className="font-bold mb-4">Business Recommendation</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-gray-50 rounded-xl">
                  <span className="text-blue-600 font-bold block text-lg">Shift Incentive</span>
                  <p className="text-xs text-gray-500">Deploy high-multiplier bonuses specifically between 17:00 and 19:00.</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <span className="text-blue-600 font-bold block text-lg">Supply Pre-warming</span>
                  <p className="text-xs text-gray-500">Notify drivers 30 mins before peak starts to reduce initial cold-start latency.</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <span className="text-blue-600 font-bold block text-lg">Dynamic Dispatch</span>
                  <p className="text-xs text-gray-500">Favor shorter trips in peak windows to increase driver turnover rates.</p>
                </div>
              </div>
            </div>
          </div>
        );

      case ModuleId.TRIP_DISTANCE:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Trip Distance Analysis</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-600 p-6 rounded-2xl text-white">
                <span className="text-xs opacity-80 uppercase font-bold tracking-widest">Avg Trip Dist</span>
                <div className="text-4xl font-black mt-1">6.42 km</div>
                <div className="text-xs mt-2 text-blue-200">↑ 0.4km from last quarter</div>
              </div>
              <div className="bg-slate-900 p-6 rounded-2xl text-white">
                <span className="text-xs opacity-80 uppercase font-bold tracking-widest">Med Distance</span>
                <div className="text-4xl font-black mt-1">4.10 km</div>
                <div className="text-xs mt-2 text-slate-400">Skewed by ultra-short trips</div>
              </div>
              <div className="bg-emerald-600 p-6 rounded-2xl text-white">
                <span className="text-xs opacity-80 uppercase font-bold tracking-widest">Outlier Count</span>
                <div className="text-4xl font-black mt-1">1,204</div>
                <div className="text-xs mt-2 text-emerald-200">Trips > 50km (Airport/Suburban)</div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Frequency Distribution</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={DISTANCE_BUCKETS} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" hide />
                    <YAxis dataKey="range" type="category" fontSize={12} width={80} />
                    <Tooltip />
                    <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );

      case ModuleId.FARE_PATTERNS:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Fare Pattern Analysis</h2>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-6">Fare Correlation Analysis</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={MOCK_HOURLY_DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="hour" fontSize={10} label={{ value: 'Hour of Day', position: 'bottom', offset: 0 }} />
                    <YAxis yAxisId="left" orientation="left" stroke="#8884d8" fontSize={10} label={{ value: 'Avg Fare ($)', angle: -90, position: 'insideLeft' }} />
                    <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" fontSize={10} label={{ value: 'Rides', angle: 90, position: 'insideRight' }} />
                    <Tooltip />
                    <Line yAxisId="left" type="monotone" dataKey="avgFare" stroke="#8884d8" strokeWidth={3} />
                    <Line yAxisId="right" type="monotone" dataKey="rides" stroke="#82ca9d" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-4 text-xs text-center text-gray-500">Notice how fares spike at Hour 18 (Surge) even as distances remain constant.</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <h4 className="font-bold mb-2">Weekend vs Weekday</h4>
                <div className="flex justify-between items-end h-32 px-10">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 bg-slate-300 h-20 rounded-t-lg" />
                    <span className="text-xs font-bold">$14.20</span>
                    <span className="text-[10px] text-gray-500 uppercase">Weekday</span>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 bg-blue-600 h-28 rounded-t-lg" />
                    <span className="text-xs font-bold">$18.45</span>
                    <span className="text-[10px] text-gray-500 uppercase">Weekend</span>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <h4 className="font-bold mb-2">Distance Correlation</h4>
                <p className="text-sm text-gray-600">Strong linear relationship (R² = 0.88) between distance and fare, with non-linear variance during inclement weather and peak surge.</p>
                <div className="mt-4 p-3 bg-white rounded-lg border border-slate-200 text-xs mono">
                  Fare = Base + (Rate_Dist * Dist) + (Rate_Time * Time) + Surge
                </div>
              </div>
            </div>
          </div>
        );

      case ModuleId.SURGE_PRICING:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Surge Pricing Insight (Advanced)</h2>
            <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl">
              <h3 className="text-amber-800 font-bold mb-2 flex items-center gap-2">
                <Zap size={18} fill="#f59e0b" /> Inferring the Multiplier
              </h3>
              <p className="text-amber-700 text-sm">
                Surge is identified when the <code>(Fare / Distance)</code> ratio exceeds the 90th percentile of typical trips. This usually occurs when the demand-to-supply ratio > 1.4.
              </p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl border border-gray-100">
              <h4 className="font-bold mb-4">Strategic Impact</h4>
              <ul className="space-y-4">
                <li className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold">1</div>
                  <div>
                    <span className="font-bold block">Elasticity Management</span>
                    <p className="text-sm text-gray-500">By increasing fares, we dampen non-essential demand, ensuring high-value users get rides instantly.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center font-bold">2</div>
                  <div>
                    <span className="font-bold block">Supply Repositioning</span>
                    <p className="text-sm text-gray-500">Heatmaps drive idle drivers from low-demand residential areas toward surge centers (Financial District/SOHO).</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        );

      case ModuleId.SQL_ANALYSIS:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">SQL Analysis Deep Dive</h2>
            <p className="text-gray-600">Production-ready queries for high-performance databases (BigQuery / Postgres).</p>
            
            <CodeBlock 
              language="sql"
              title="peak_hours_analysis.sql"
              code={`
-- Find top 5 peak hours by ride volume
SELECT 
    EXTRACT(HOUR FROM pickup_datetime) as ride_hour,
    COUNT(*) as total_rides,
    ROUND(AVG(fare_amount), 2) as avg_revenue
FROM uber_rides
GROUP BY 1
ORDER BY total_rides DESC
LIMIT 5;

-- Calculate Average Fare per KM using Window Functions
SELECT 
    pickup_datetime,
    trip_distance,
    fare_amount,
    AVG(fare_amount / NULLIF(trip_distance, 0)) OVER (
        PARTITION BY EXTRACT(DAYOFWEEK FROM pickup_datetime)
    ) as daily_avg_fare_per_km
FROM uber_rides
WHERE trip_distance > 0;

-- Identify High Revenue Clusters
WITH LocStats AS (
    SELECT 
        pickup_location_id,
        COUNT(*) as ride_count,
        SUM(fare_amount) as total_revenue,
        RANK() OVER (ORDER BY SUM(fare_amount) DESC) as rev_rank
    FROM uber_rides
    GROUP BY 1
)
SELECT * FROM LocStats WHERE rev_rank <= 10;
              `}
            />
          </div>
        );

      case ModuleId.DASHBOARD_DESIGN:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Dashboard UX Design</h2>
            <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-xl font-bold">Uber Executive Overview</h3>
                <div className="flex gap-2">
                  <div className="px-3 py-1 bg-slate-800 rounded text-xs">Region: NYC</div>
                  <div className="px-3 py-1 bg-slate-800 rounded text-xs">Period: Last 7 Days</div>
                </div>
              </div>
              
              <div className="grid grid-cols-4 gap-6 mb-10">
                <div className="bg-slate-800 p-4 rounded-xl">
                  <div className="text-slate-400 text-[10px] uppercase font-bold tracking-tighter">Total Rides</div>
                  <div className="text-2xl font-black mt-1">42.8k</div>
                  <div className="text-green-400 text-[10px] mt-1">↑ 12%</div>
                </div>
                <div className="bg-slate-800 p-4 rounded-xl">
                  <div className="text-slate-400 text-[10px] uppercase font-bold tracking-tighter">Avg Fare</div>
                  <div className="text-2xl font-black mt-1">$22.40</div>
                  <div className="text-red-400 text-[10px] mt-1">↓ 2%</div>
                </div>
                <div className="bg-slate-800 p-4 rounded-xl">
                  <div className="text-slate-400 text-[10px] uppercase font-bold tracking-tighter">Active Drivers</div>
                  <div className="text-2xl font-black mt-1">1,402</div>
                  <div className="text-slate-400 text-[10px] mt-1">Stable</div>
                </div>
                <div className="bg-slate-800 p-4 rounded-xl">
                  <div className="text-slate-400 text-[10px] uppercase font-bold tracking-tighter">Unfulfilled</div>
                  <div className="text-2xl font-black mt-1">4.2%</div>
                  <div className="text-green-400 text-[10px] mt-1">Excellent</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-800 h-40 rounded-xl flex items-center justify-center text-slate-500 border border-slate-700 border-dashed">
                  [Interactive Geo Heatmap]
                </div>
                <div className="bg-slate-800 h-40 rounded-xl flex items-center justify-center text-slate-500 border border-slate-700 border-dashed">
                  [Time-Series Forecast]
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 mt-6">
              <h4 className="font-bold mb-4">Implementation Slicers</h4>
              <div className="flex flex-wrap gap-2">
                {['Vehicle Type', 'Payment Method', 'Weather Condition', 'Rush Hour Toggle', 'Region Selector'].map(tag => (
                  <span key={tag} className="px-3 py-1 bg-blue-50 text-blue-600 text-xs rounded-full font-medium border border-blue-100">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        );

      case ModuleId.INSIGHT_STORYTELLING:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Insight Storytelling (Interview Focus)</h2>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold mb-6 text-indigo-600">The "Three Pillars" Approach</h3>
              
              <div className="space-y-8">
                <div className="relative pl-8 border-l-2 border-indigo-100">
                  <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-indigo-600" />
                  <h4 className="font-bold text-gray-800">Operational Efficiency</h4>
                  <p className="text-sm text-gray-600 mt-2">"Our data reveals that 25% of driver downtime occurs because they remain in residential areas after the morning drop-off peak. By suggesting immediate repositioning to corporate hubs via the app, we can increase rides per hour by 12%."</p>
                </div>

                <div className="relative pl-8 border-l-2 border-indigo-100">
                  <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-indigo-600" />
                  <h4 className="font-bold text-gray-800">Financial Growth</h4>
                  <p className="text-sm text-gray-600 mt-2">"The elasticity analysis shows that users are 40% less sensitive to surge pricing during rain. We should adjust the multiplier threshold for weather triggers to capture this surplus value."</p>
                </div>

                <div className="relative pl-8 border-l-2 border-indigo-100">
                  <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-indigo-600" />
                  <h4 className="font-bold text-gray-800">Customer Retention</h4>
                  <p className="text-sm text-gray-600 mt-2">"Wait times exceeding 7 minutes lead to a 50% cancellation rate. Our predictive model can preemptively assign 'ghost supply' (near-available drivers) to hotspots to drop wait times below the 5-minute psychological threshold."</p>
                </div>
              </div>
            </div>
          </div>
        );

      case ModuleId.RESUME_BUILDER:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Resume-Ready Project Description</h2>
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-xl">
              <h3 className="text-xl font-bold mb-4 border-b pb-2">Uber Rides & Transport Data Analysis</h3>
              <p className="text-gray-700 leading-relaxed">
                Performed end-to-end exploratory data analysis (EDA) on a 1M+ record ride-sharing dataset to optimize supply-demand logistics and dynamic pricing strategies.
              </p>
              <ul className="mt-4 space-y-3 list-disc list-inside text-sm text-gray-600">
                <li>Developed <strong>Python/Pandas</strong> pipelines to clean GPS coordinates, handle timestamp inconsistencies, and remove financial outliers, improving data reliability by 30%.</li>
                <li>Engineered 10+ time-series and categorical features, including cyclic hour encoding and rush-hour flagging, to enhance demand forecasting accuracy.</li>
                <li>Constructed complex <strong>SQL queries</strong> using window functions and CTEs to identify high-revenue pickup clusters and rank driver performance tiers.</li>
                <li>Designed an interactive <strong>Power BI</strong> executive dashboard visualizing KPIs such as ARPU, supply-gap heatmaps, and surge multiplier trends.</li>
                <li>Delivered actionable business insights resulting in a theoretical 15% reduction in customer wait times and a 12% increase in peak-hour revenue potential.</li>
              </ul>
              <div className="mt-6 pt-6 border-t flex flex-wrap gap-2">
                {['Python', 'SQL', 'Pandas', 'Matplotlib', 'Power BI', 'EDA', 'Business Insights', 'Data Visualization'].map(skill => (
                  <span key={skill} className="px-2 py-1 bg-slate-100 text-slate-700 text-[10px] rounded uppercase font-bold tracking-widest">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        );

      case ModuleId.GITHUB_README:
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">GitHub README Template</h2>
            <CodeBlock 
              language="markdown"
              title="README.md"
              code={`
# 🚕 Uber Ride-Sharing Data Analytics

An end-to-end data analysis project focusing on supply-demand synchronization, dynamic pricing, and driver logistics for the NYC Uber marketplace.

## 📊 Project Highlights
- **Problem Statement**: Optimizing driver allocation to reduce customer churn and wait times.
- **Tools**: Python (Pandas, Numpy, Seaborn), SQL (BigQuery), Power BI.
- **Dataset**: 1.5M Uber ride records (Pickup/Dropoff timestamps, coordinates, fares).

## 🚀 Key Insights
1. **The Friday Spike**: Friday 5 PM - 8 PM sees a 3x demand increase compared to Tuesday mornings.
2. **Surge Impact**: Multipliers above 1.8x lead to a 22% drop in ride acceptance but a 40% increase in revenue per ride.
3. **Distance Bias**: 60% of trips are under 5km; however, 15km+ trips contribute to 45% of total revenue.

## 📁 Repository Structure
- \`notebooks/\`: Jupyter notebooks for EDA and Cleaning.
- \`sql/\`: Advanced analytical queries.
- \`dashboards/\`: PBIX files and screenshot walkthroughs.
- \`scripts/\`: Automation scripts for feature engineering.

## 🖼️ Dashboard Preview
![Dashboard Screenshot](https://picsum.photos/800/400)
              `}
            />
          </div>
        );

      default:
        return <div>Select a module to begin analysis.</div>;
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar activeModule={activeModule} onSelect={setActiveModule} />
      
      <main className="flex-1 ml-64 p-8 max-w-5xl mx-auto">
        {renderContent()}

        {/* AI Insight Overlay */}
        <div className="mt-12 mb-20">
          <div className="bg-white rounded-2xl p-6 shadow-xl border-t-4 border-blue-600">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                  <BrainCircuit size={20} />
                </div>
                <div>
                  <h3 className="font-bold">Gemini AI Analyst Assistant</h3>
                  <p className="text-xs text-gray-500">Ask for deeper strategic insights on this section</p>
                </div>
              </div>
              <button 
                onClick={() => generateAIInsight("Give me 3 strategic recommendations for this data.")}
                disabled={loadingInsight}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-bold transition-all disabled:opacity-50 flex items-center gap-2"
              >
                {loadingInsight ? 'Analysing...' : <><MessageSquare size={16} /> Get Strategic Insights</>}
              </button>
            </div>

            {aiInsight && (
              <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-200 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">{aiInsight}</p>
              </div>
            )}
            
            {!aiInsight && !loadingInsight && (
              <div className="flex flex-col items-center justify-center py-10 text-gray-300 border-2 border-dashed border-gray-100 rounded-xl">
                <Sparkles size={40} className="mb-2 opacity-20" />
                <p className="text-sm italic">Click the button above to generate AI-driven business recommendations.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Floating Status Bar */}
      <div className="fixed bottom-4 right-4 bg-slate-900 text-white px-4 py-2 rounded-full shadow-2xl flex items-center gap-4 text-xs font-bold border border-slate-700 z-50">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
          <span>V2.0.25-PRO</span>
        </div>
        <div className="w-px h-3 bg-slate-700" />
        <div className="flex items-center gap-2">
          <span className="opacity-50">MODE:</span>
          <span>MASTERCLASS</span>
        </div>
      </div>
    </div>
  );
};

export default App;
