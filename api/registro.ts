import { APIRequestContext } from "@playwright/test";
import { generarEmailAleatorio } from "../utils/generators";
import dotenv from 'dotenv';
dotenv.config();

export class Registro {
    static async crearUsuario(request: APIRequestContext, email: string, makeRandom: boolean = true, password: string, firstName: string, lastName: string) {
        
        if(makeRandom){
            email = generarEmailAleatorio(email);
        }

        const response = await request.post(`${process.env.DOMINIO}/api/auth/signup`, {
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            },
            data: {
                firstName: firstName,
                lastName: lastName,
                email: email,
                password: password
            }
        })
       
        return response;
    }
}