import { Category } from "@/interfaces/CartResponse";




class categoryServices {


    #BaseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    #token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMjNkNWE4NDMyNDI0MDAxMmQxM2M4NSIsIm5hbWUiOiJNb2FheiBOYXNzZXIiLCJyb2xlIjoidXNlciIsImlhdCI6MTc5NzUxMDYwMywiZXhwIjoxODA1Mjg2NjAzfQ.C4Gpi3OT42iDs0c_gzHOr_EF74FW4zawJOYyXUFHRls"

    async getAllCategories(): Promise<Category> {

        const response = await fetch(this.#BaseUrl + '/api/v1/categories', {
            headers: {
                token: this.#token,
            }
        });
        const CategoryResponse = await response.json();
        return CategoryResponse;

    }

    async GetSpecificCategory(categortid:string): Promise<{ data: Category }>{

        const response = await fetch(this.#BaseUrl + '/api/v1/categories/' + categortid , {
            headers: {
                token: this.#token,
            }
        });
        const SpecificCategoryResponse = await response.json();
        return SpecificCategoryResponse;


    }


}

export const CategoryServices = new categoryServices();