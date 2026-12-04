export interface Restaurant{
    id:string
    name:string
    category:string
    address:string
    phone:string
    description:string
    cnpj:string
    logourl:string
}

export interface Products{
    category:string
    description:string
    id:string
    name:string
    photoUrl:string
    price:number
    provider:string
    productId:string
}

export interface User{
    id:string
    username:string
    email:string
    street:string,
    number:string
    neighbourhood:string
    city:string
    state:string
    complement:string
    phone:string
    cep:string
}

export interface Order{
    id:string
    product:string 
    price:number
    photoUrl:string
    quantity:number
    total:number
    moment:string 
    client:string
    state:'REQUESTED' | 'FINISHED' | 'EXPIRED' | string
    address:string
    description:string
    paymentmethod:string
    payment_status?:string | null
    payment_approved_at?:Date | string | null
    payment_category?: 'PIX' | 'CREDIT' | 'DEBIT' | null
    archived_at?:Date | string | null
    provider:string
}