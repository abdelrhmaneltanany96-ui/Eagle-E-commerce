


class BrandsServices{

    #BaseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    #token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMjNkNWE4NDMyNDI0MDAxMmQxM2M4NSIsIm5hbWUiOiJNb2FheiBOYXNzZXIiLCJyb2xlIjoidXNlciIsImlhdCI6MTc5NzUxMDYwMywiZXhwIjoxODA1Mjg2NjAzfQ.C4Gpi3OT42iDs0c_gzHOr_EF74FW4zawJOYyXUFHRls"

    async getAllBrands(){
        const response = await fetch( this.#BaseUrl + "/api/v1/brands")
        const brandsResponse = await response.json();
        return brandsResponse.data;
    }

    async getSpecificBrand(id: string) {
    const response = await fetch(this.#BaseUrl + `/api/v1/brands/` + id );
    const specificBrandsResponse = await response.json();
    return specificBrandsResponse.data;
  }
}

export const brandsServices = new BrandsServices();