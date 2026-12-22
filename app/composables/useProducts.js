
export const useProducts = () => {
  const config = useRuntimeConfig()

  // =========================
  // GET ALL PRODUCTS
  // =========================

  const getProducts = async (
    limit = 12,
    skip = 0,
    sortBy = 'rating',
    order = 'desc',
    modifiedAfter = '',
    modifiedBefore = ''
  ) => {
    try {
      const data = await $fetch(
        `${config.public.apiBase}/products`,
        {
          query: {
            limit,
            skip,
            sortBy,
            order,
            select: 'id,title,price,rating,thumbnail,discountPercentage,reviews,meta',
            ...(modifiedAfter && { modifiedAfter }),
            ...(modifiedBefore && { modifiedBefore })
          }
        }
      )

      return data
    } catch (error) {
      console.error('Gagal mengambil produk:', error)
      throw error
    }
  }

  // =========================
  // GET SINGLE PRODUCT
  // =========================

  const getProductDetail = async (id) => {
    try {
      return await $fetch(
        `${config.public.apiBase}/products/${id}`
      )
    } catch (error) {
      console.error('Gagal mengambil detail produk:', error)
      throw error
    }
  }

  // =========================
  // SEARCH PRODUCTS
  // =========================

  const searchProducts = async (
    keyword,
    limit = 12,
    skip = 0,
    sortBy = 'rating',
    order = 'desc',
    modifiedAfter = '',
    modifiedBefore = ''
  ) => {
    try {
      return await $fetch(
        `${config.public.apiBase}/products/search`,
        {
          query: {
            q: keyword,
            limit,
            skip,
            sortBy,
            order,
            ...(modifiedAfter && { modifiedAfter }),
            ...(modifiedBefore && { modifiedBefore })
          }
        }
      )
    } catch (error) {
      console.error('Gagal mencari produk:', error)
      throw error
    }
  }

  return {
    getProducts,
    getProductDetail,
    searchProducts
  }
}
