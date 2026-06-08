<template>
    <h1>Date: {{ date }}</h1>
    <h2>Products:</h2>
    <ul class="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4 p-4">
        <li v-for="product in productStore.products" :key="product.id" class="p-4 border border-gray-700 rounded-md">
            <img :src="product.thumbnail" alt="product image" class="w-full h-auto object-contain">
            <div class="p-4 text-left">
                <h3 class="text-lg font-bold">{{ product.title }}</h3>
                <p class="text-sm text-gray-500">{{ product.description }}</p>
                <p class="text-sm text-gray-500">{{ product.price }}</p>
            </div>
        </li>
    </ul>
</template>

<script setup>

import {ref, computed} from 'vue';
import {useDateTime} from '@/composables/useDateTime';


const {formatDate} = useDateTime();
import {useProductStore} from '@/store/productStore';
const productStore = useProductStore();

productStore.fetchProducts();
const date = formatDate(new Date())
</script>