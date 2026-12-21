import { Product } from "../interfaces/product";

class ProductServices {


    #BaseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    async getProducts(): Promise<Product[]> {
        const response = await fetch(this.#BaseUrl + '/api/v1/products');
        const Products = await response.json();
        return Products.data;
    }


    async getProductDetails(id: string): Promise<Product> {
        const response = await fetch(this.#BaseUrl + `/api/v1/products/${id}`);
        const Products = await response.json();
        return Products.data;
    }
    



}


export const productServices = new ProductServices();