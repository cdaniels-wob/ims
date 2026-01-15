import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getDashboardMetrics = async (
    req: Request,
    res: Response
) : Promise<void> => {
    try {
        const popularItems = await prisma.purchases.findMany({
            take: 15,
            orderBy: {
                quantity: "desc",
            }
        });

        const upcomingShipments = await prisma.purchases.findMany({
            take: 15,
            orderBy: {
                scheduledArrivalDate: "desc",
            }
        });

        const expenseSummary = await prisma.expenseSummary.findMany({
            take: 5,
            orderBy: {
                date: "desc",
            }
        });

        const purchaseSummary = await prisma.purchaseSummary.findMany({
            take: 5,
            orderBy: {
                date: "desc",
            }
        });

        const expenseByCategorySummaryRaw = await prisma.expenseByCategory.findMany({
            take: 5,
            orderBy: {
                date: "desc"
            }
        })

        const expenseByCategorySummary = expenseByCategorySummaryRaw.map(
            (item) => ({
                ...item,
                amount: item.amount.toString()
            })
        )

        // add controllers for damaged items, items that need repair, items in transit, upcoming deliveries, overstock items, etc. reference mockup ppt
        // when adding controllers, update DashboardMetrics interface in state/api.ts
        res.json({
            popularItems,
            expenseSummary,
            purchaseSummary,
            expenseByCategorySummary,
            upcomingShipments
        })

    } catch (error) {
        res.status(500).json({ message: "Error retrieving dashboard metrics" });
    }
};



