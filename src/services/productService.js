import { getProducts } from '@/api/products'

export function useProductService(){
    async function getAll(){
        return await getProducts()
    }
    return {
        getAll,
    }
}