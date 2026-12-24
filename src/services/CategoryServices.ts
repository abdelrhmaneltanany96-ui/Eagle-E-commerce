import { Category } from "@/interfaces/CartResponse";




class categoryServices {


    #BaseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    async getAllCategories(): Promise<Category> {

        const response = await fetch(this.#BaseUrl + '/api/v1/categories', {
            // headers: {
            //     token: this.#token,
            // }
        });
        const CategoryResponse = await response.json();
        return CategoryResponse;

    }

    async GetSpecificCategory(categortid:string): Promise<{ data: Category }>{

        const response = await fetch(this.#BaseUrl + '/api/v1/categories/' + categortid , {
            // headers: {
            //     token: this.#token,
            // }
        });
        const SpecificCategoryResponse = await response.json();
        return SpecificCategoryResponse;


    }


}

export const CategoryServices = new categoryServices();