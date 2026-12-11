export interface ICartItem{
    product: string
    quantity: number
    priceWhenAdded: number
}


export interface ICart{
    _id: string
    user: string
    items: ICartItem[]
}