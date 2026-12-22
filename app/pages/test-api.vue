
<script setup>
const { getProducts } = useProducts()

const { data, pending, error } = await useAsyncData(
  'test-products',
  () => getProducts(12, 0)
)
</script>

<template>
  <div style="padding: 30px">
    <h1>Testing DummyJSON API</h1>

    <p v-if="pending">Mengambil data produk...</p>

    <p v-else-if="error">
      Gagal mengambil data: {{ error.message }}
    </p>

    <div v-else>
      <h2>Total produk: {{ data.total }}</h2>

      <div
        v-for="product in data.products"
        :key="product.id"
        style="margin-bottom: 20px"
      >
        <img
          :src="product.thumbnail"
          :alt="product.title"
          width="100"
        >

        <h3>{{ product.title }}</h3>
        <p>Harga: ${{ product.price }}</p>
        <p>Kategori: {{ product.category }}</p>
      </div>
    </div>
  </div>
</template>
