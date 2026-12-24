


class BrandsServices{

    #BaseUrl = process.env.NEXT_PUBLIC_BASE_URL;
    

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