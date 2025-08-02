import { AbstractControl, ValidationErrors } from "@angular/forms";


export class empIdValidator{
    static isempValid(control:AbstractControl):null|ValidationErrors{
        let val = control.value as string;

        if(!val){
            return null
        }
        
            let regex =/^[A-Z]\d{3}$/
            let isval=regex.test(val)
        if(isval){
            return null
        }else{
            return{
             invalidId:`Emp id must start with one cap Alphabet and ends with 3 numbers `
            }
        }

        

    }
}