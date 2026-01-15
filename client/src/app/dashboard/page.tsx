"use client"

import CardPurchases from "./CardPurchases";
import CardPurchaseSummary from "./CardPurchaseSummary";
import CardUpcomingShipments from "./CardUpcomingShipments";
import CardExpenseSummary from "./CardExpenseSummary";
import StatCard from "./StatCard";
import { CheckCircle, Package, Tag, TrendingDown, TrendingUp } from "lucide-react";

// make StatCards dynamic

const Dashboard = () => {
  return (
    <div
      className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 xl:overflow-auto gap-10 pb-4 custom-grid-rows"
    > 
      <StatCard
        title="Duties & Expenses"
        primaryIcon={<Package className="text-blue-600 w-6 h-6" />}
        dateRange="22 - 29 October 2025"
        details={[
          {
            title: "Duties",
            amount: "7,500.00",
            changePercentage: 131,
            IconComponent: TrendingUp
          },
          {
            title: "Expenses",
            amount: "100,567.23",
            changePercentage: -56,
            IconComponent: TrendingDown
          }
        ]}
      />
      <StatCard
        title="Upcoming & Pending Orders"
        primaryIcon={<CheckCircle className="text-blue-600 w-6 h-6" />}
        dateRange="22 - 29 October 2025"
        details={[
          {
            title: "Upcoming Orders",
            amount: "20,592.04",
            changePercentage: 31,
            IconComponent: TrendingUp
          },
          {
            title: "Pending Orders",
            amount: "147",
            changePercentage: 16,
            IconComponent: TrendingUp
          }
        ]}
      />
      <StatCard
        title="Discounts"
        primaryIcon={<Tag className="text-blue-600 w-6 h-6" />}
        dateRange="22 - 29 October 2023"
        details={[
          {
            title: "Purchases",
            amount: "60,802.78",
            changePercentage: 20,
            IconComponent: TrendingUp
          },
          {
            title: "Discount",
            amount: "34.08%",
            changePercentage: -10,
            IconComponent: TrendingDown
          }
        ]}
      />
      <CardUpcomingShipments />
      <CardPurchaseSummary />
      <CardPurchases />
      <CardExpenseSummary />
    </div>
  )
}

export default Dashboard;