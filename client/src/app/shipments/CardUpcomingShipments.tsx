import { ShoppingBag } from 'lucide-react';
import { useGetDashboardMetricsQuery } from '../state/api'
import React from 'react'

const CardUpcomingShipments = () => {

    const { data: dashboardMetrics, isLoading } = useGetDashboardMetricsQuery();

    return (
         <div className="row-span-3 xl:row-span-6 bg-white shadow-md rounded-2xl pb-16">
            {isLoading ? (
                <div className="m-5">Loading...</div>
            ) : (
                <>
                    <h3 className="text-lg font-semibold px-7 pt-5 pb-2">
                        Shipments in Transit
                    </h3>
                    <hr />
                    <div className="overflow-auto h-full">
                        {dashboardMetrics?.upcomingShipments.map((purchase) => (
                            <div
                                key={purchase.purchaseId}
                                className="flex items-center jusitfy-between gap-3 px-5 py-7 border-b"
                            >
                                <div className="flex items-center gap-3">
                                    <div></div>
                                    <div className="flex flex-col justify-between gap-1">
                                        <div className="font-bold text-gray-700">
                                            {purchase.name}
                                        </div>
                                        <div className="flex text-sm items-center">
                                            <span className="font-bold text-blue-500 text-xs">
                                                {purchase.manufacturer}
                                            </span>
                                            <span className="mx-2">|</span>
                                            <div>{purchase.scheduledArrivalDate}</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="text-xs flex items-center">
                                    <button className="p-2 rounded-full bg-blue-100 text-blue-600 mr-2">
                                        <ShoppingBag className="w-4 h-4"/>
                                    </button>
                                    {purchase.quantity} Purchased
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}

export default CardUpcomingShipments