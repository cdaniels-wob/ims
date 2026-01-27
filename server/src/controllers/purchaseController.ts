import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export const getPurchases = async (req: Request, res: Response): Promise<void> => {
    try {
        const search = req.query.search?.toString();
        const purchases = await prisma.purchases.findMany({
            where: {
                name: {
                    contains: search
                }
            }
        })
        res.json(purchases);
    } catch (error) {
        res.status(500).json({ message: "Error retrieving purchases." })
    }
}

export const createPurchase = async (req: Request, res: Response): Promise<void> => {
    try {
        const { 
            purchaseId, 
            timestamp, 
            quantity, 
            unitCost, 
            totalCost,
            name, 
            bulkDiscountPercent,
            manufacturer,
            sku,
            link,
            damaged,
            needsRepair,
            needsReplacing,
            inTransit,
            overstock,
            orderDate,
            arrivalDate,
            scheduledArrivalDate,
            hasArrived,
            numInPkg,
            totalQntyPurchased,
            ppId 
        } = req.body;
        const purchase = await prisma.purchases.create({
            data: {
                purchaseId, 
                timestamp, 
                quantity, 
                unitCost, 
                totalCost,
                name, 
                bulkDiscountPercent,
                manufacturer,
                sku,
                link,
                damaged,
                needsRepair,
                needsReplacing,
                inTransit,
                overstock,
                orderDate,
                arrivalDate,
                scheduledArrivalDate,
                hasArrived,
                numInPkg,
                totalQntyPurchased,
                ppId
            },
        });
        res.status(201).json(purchase);
    } catch (error) {
        res.status(500).json({ message: "Error creating purchase." })
    }
}