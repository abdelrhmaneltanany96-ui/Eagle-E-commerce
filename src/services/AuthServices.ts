interface signinResponse {
    message: string
    user: {
        name: string
        email: string
        role: string
    }
    token: string
}


interface signupResponse {
    message: string;
    user: {
        name: string;
        email: string;
        role: string;
    };
    token: string;
}

class AuthServices {

    #BaseUrl = process.env.NEXT_PUBLIC_BASE_URL;

    async signin(email: string, password: string): Promise<signinResponse> {

        const response = await fetch(this.#BaseUrl + "/api/v1/auth/signin", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                password
            })
        })
        const signinResponse = await response.json()
        return signinResponse

    }


    async signup(data: {
        name: string,
        email: string,
        password: string,
        rePassword: string,
        phone: string
    }): Promise<signupResponse> {

        const response = await fetch(this.#BaseUrl + "/api/v1/auth/signup", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })

        const signupResponse = await response.json()
        return signupResponse

    }

}

export const authServices = new AuthServices()