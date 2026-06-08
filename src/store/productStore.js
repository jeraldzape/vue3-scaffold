import { defineStore } from 'pinia'
import { useProductService } from '@/services/productService'
import { ref } from 'vue'

export const useProductStore = defineStore('product', () => {
    const productService = useProductService()
    const products = ref([])
    async function fetchProducts(){
        const response = await productService.getAll()
        products.value = response.products
    }
    return {
        products,
        fetchProducts,
    }
})