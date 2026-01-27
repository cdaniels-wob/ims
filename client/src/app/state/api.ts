import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export interface Purchases {
    purchaseId: string;
    timestamp: string;
    quantity: number;
    unitCost: number;
    totalCost?: number;
    name: string;
    bulkDiscountPercent?: number;
    manufacturer: string;
    sku?: string;
    link?: string;
    damaged?: string;
    needsRepair?: string;
    needsReplacing?: string;
    inTransit?: string;
    overstock?: string;
    orderDate?: string;
    arrivalDate?: string;
    scheduledArrivalDate?: string;
    hasArrived?: string;
    numInPkg?: number;
    totalQntyPurchased?: number;
    ppId?: string;
}

export interface NewPurchase {
    timestamp: string;
    quantity: number;
    unitCost: number;
    totalCost?: number;
    name: string;
    bulkDiscountPercent?: number;
    manufacturer: string;
    sku?: string;
    link?: string;
    damaged?: string;
    needsRepair?: string;
    needsReplacing?: string;
    inTransit?: string;
    overstock?: string;
    orderDate?: string;
    arrivalDate?: string;
    scheduledArrivalDate?: string;
    hasArrived?: string;
    numInPkg?: number;
    totalQntyPurchased?: number;
    ppId?: string;
}

export interface PurchaseSummary {
    purchaseSummaryId: string;
    totalPurchased: number;
    changePercentage?: number;
    date: string;
}

export interface ExpenseSummary {
    expenseSummaryId: string;
    totalExpenses: number;
    date: string;
}

export interface ExpenseByCategorySummary {
    expenseByCategorySummaryId: string;
    category: string;
    amount: string;
    date: string;
}

export interface DashboardMetrics {
    popularItems: Purchases[];
    purchaseSummary: PurchaseSummary[];
    expenseSummary: ExpenseSummary[];
    expenseByCategorySummary: ExpenseByCategorySummary[];
    upcomingShipments: Purchases[];
}

export const api = createApi({
    baseQuery: fetchBaseQuery({ baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL }),
    reducerPath: "api",
    tagTypes: ["DashboardMetrics", "Purchases"],
    endpoints: (build) => ({
        getDashboardMetrics: build.query<DashboardMetrics, void>({
            query: () => "/dashboard",
            providesTags: ["DashboardMetrics"]
        }),
        getPurchases: build.query<Purchases[], string | void>({
            query: (search) => ({
                url: "/purchases",
                params: search ? { search } : {}
            }),
            providesTags: ["Purchases"]
        }),
        createPurchase: build.mutation<Purchases, NewPurchase>({
            query: (newPurchase) => ({
                url: "/purchases",
                method: "POST",
                body: newPurchase
            }),
            invalidatesTags: ["Purchases"]
        })
    }),
})

export const {
    useGetDashboardMetricsQuery,
    useGetPurchasesQuery,
    useCreatePurchaseMutation
} = api;