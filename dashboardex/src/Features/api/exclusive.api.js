import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const exclusiveApi = createApi({
    reducerPath: 'exclusive',
    baseQuery: fetchBaseQuery({ 
        baseUrl: import.meta.env.VITE_BASE_URL || 'https://localhost:4000/api/v1/' 
    }),
    tagTypes: ["banner", "categori", "subcategori", "product"],
    endpoints: (builder) => ({
      getAllBanner: builder.query({
        query: () => "banner",
        providesTags: ["banner"],
      }),
      
      uploadBanner: builder.mutation({
        query: (bannerData) => ({
          url: `banner`,
          method: 'post',
          body: bannerData,
        }),
        invalidatesTags: ["banner"],
      }),

      DeleteBanner: builder.mutation({
        query: (id) => ({
          url: `banner/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: ["banner"],
      }),

      createCategori: builder.mutation({
        query: (fromdata) => {
          return {
            url: `categori`,
            method: "POST",
            data: fromdata,
            formData: true,
          };
        },
        invalidatesTags: ["categori"],
      }),

      getCategori: builder.query({
        query: () => "categori",
        providesTags: ["categori"],
      }),

      getsubCategori: builder.query({
        query: () => "subcategori",
        providesTags: ["subcategori"],
      }),

      getsingleCategori: builder.query({
        query: (id) => `categori/${id}`,
        providesTags: ["categor"],
      }),

      GetAllproduct: builder.query({
        query: () => `product`,
        providesTags: ["product"],
      }),

      GetallOrder: builder.query({
        query: () => `allorder`,
      }),
      
      GetSingleOrder: builder.query({
        query: (id) => `order/${id}`,
      }),

      updateBanner: builder.mutation({
        query: (updateData) =>({
          url: `banner`,
          method: "put",
          body: updateData,
        }),
        invalidatesTags: ["banner"],
      })
    }),
  })
  
  export const {  
    useGetSingleOrderQuery,
    useGetallOrderQuery,
    useGetAllproductQuery,
    useGetsubCategoriQuery,
    useGetsingleCategoriQuery,
    useCreatesubCategoriMutation,
    useGetCategoriQuery,
    useDeleteBannerMutation,
    useGetAllBannerQuery, 
    useUploadBannerMutation, 
    useUpdateBannerMutation} = exclusiveApi;