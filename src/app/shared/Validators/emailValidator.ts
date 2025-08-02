import { AbstractControl, ValidationErrors } from "@angular/forms";
import { Observable } from "rxjs";


export class emailValid{
    static isEmailExist(control:AbstractControl):Promise<ValidationErrors|null>|Observable<ValidationErrors|null>{
        let val = control.value as string;

        const promise =new Promise<ValidationErrors|null>((resolve,reject)=>{
            setTimeout(()=>{
                if(val ==='omkhot0000@gmail.com'){
                    resolve({
                        emailExisterror:`This email ${val} id already exist`
                    })
                }else{
                    resolve(null)
                }
            },1500)
        })
        return promise;
    }
}