import axiosInstance from './index'

export async function getProducts(){
    const {data} = await axiosInstance.get('/products')
    return data
}