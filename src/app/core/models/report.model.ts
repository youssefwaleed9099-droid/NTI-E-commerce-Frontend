export interface IReport{
    overallOrders: {
        totalOrdersAmount: number
        totalUnits: number
        numberOfOrders: number
    }[]
    topProduct: {
        _id: string
        name: string
        revenue: number
        quantitySold: number
    }[]
    topUser:{
        _id: string
        name: string
        email: string
        totalSpent: number
        totalOrders: number
    }[]
    monthlyOrders:{
        _id: {year: number, month: number}
        totalRevenue: number
        totalQuantity: number
        totalOrders: number
    }[]
}
