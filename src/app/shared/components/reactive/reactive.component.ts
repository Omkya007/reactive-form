import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { ValidationPatterns } from '../../consts/regex';
import { NoSpaceBar } from '../../Validators/noSpaceValidator';
import { empIdValidator } from '../../Validators/empIdValidator';
import { Icountry } from '../../models/country';
import { countries } from '../../consts/counteries';
import { relationshipOptions } from '../../consts/relation';
import { emailValid } from '../../Validators/emailValidator';

@Component({
  selector: 'app-reactive',
  templateUrl: './reactive.component.html',
  styleUrls: ['./reactive.component.scss']
})
export class ReactiveComponent implements OnInit {






  signUpForm!:FormGroup
  gendersArr:string[]=["male","female","others"]
  counterirsArr=countries
  citizenshipArr =countries
  relationArr=relationshipOptions
  constructor() { }

  ngOnInit(): void {
    this.createSignup()
    this.isCurrent()
    this.isPatch()
    this.addDependent()
    this.pass()


   this.f['confirmPassword'].valueChanges
    .subscribe(val=>{
      console.log(val)
      let passVal =this.f['password'].value
      if(val === passVal){
        this.f['confirmPassword'].setErrors(null)
      }else{
        this.f['confirmPassword'].setErrors({
          passMiss:`Password and Confirm Password must be same`
        })
      }
    })
   
   
   
  }

  pass(){
     this.f['password'].valueChanges
      .subscribe(val=>{
        console.log(val);
        if(this.f['password'].valid){
          this.f['confirmPassword'].enable()
        }else{
           this.f['confirmPassword'].disable()
           this.f['confirmPassword'].reset()
        }
        
      })
  }


  isPatch(){
     this.f['isAddressSame'].valueChanges
      .subscribe(val=>{
        console.log(val);
        
        if(val){
         let current = this.f['currentAddress'].value
         this.f['permanentAddress'].patchValue(current)
         this.f['permanentAddress'].disable()
        }else{
          this.f['permanentAddress'].reset()
           this.f['permanentAddress'].enable()
        }

      })
  }

  isCurrent(){
     this.f['currentAddress'].valueChanges.subscribe({
      next:data=>{
        console.log(data);
        //if current add is valid then enable radio btn
        if(this.f['currentAddress'].valid){
           this.f['isAddressSame'].enable()
        }else{
          //else disable radio and reset btn
          this.f['isAddressSame'].disable()
          this.f['isAddressSame'].reset()
        }
      }
    })
  }

  


  createSignup(){
    this.signUpForm =new FormGroup({
      username:new FormControl(null,[Validators.required,Validators.pattern(ValidationPatterns.username),
        Validators.minLength(5),
        Validators.maxLength(8),
        NoSpaceBar.noSpace
      ]),
      email:new FormControl(null,[Validators.required,Validators.pattern(ValidationPatterns.email)],[emailValid.isEmailExist]),
      empId:new FormControl(null,[Validators.required,empIdValidator.isempValid]),
      gender:new FormControl(null,[Validators.required]),
      skills:new FormArray([
        new FormControl(null,[Validators.required])

      ]),
      currentAddress:new FormGroup({
        country:new FormControl(null,[Validators.required]),
        state:new FormControl(null,[Validators.required]),
        city:new FormControl(null,[Validators.required]),
        zipcode:new FormControl(null,[Validators.required])
      }),
      permanentAddress:new FormGroup({
        country:new FormControl(null,[Validators.required]),
        state:new FormControl(null,[Validators.required]),
        city:new FormControl(null,[Validators.required]),
        zipcode:new FormControl(null,[Validators.required])
      })
      ,isAddressSame:new FormControl({
        value:false,disabled:true
      }),
      dependents:new FormArray([
        new FormGroup({
          fullname:new FormControl(null,[Validators.required]),
          relationship:new FormControl(null,[Validators.required]),
          citizenship:new FormControl(null,[Validators.required]),
          istravelling:new FormControl(null,[Validators.required])

        }),
        
      ]),
      password:new FormControl(null,[Validators.required,Validators.pattern(ValidationPatterns.password)]),
      confirmPassword:new FormControl({value:null,disabled:true},[Validators.required])
    })
    
    console.log(this.signUpForm);

  }

  onSubmit(){
    console.log(this.signUpForm);
    
  }

  get f(){
    return this.signUpForm.controls
  }
 get userName(){
   return this.signUpForm.get('username') as FormControl
  }

  get skillsArr(){
    return this.f['skills'] as FormArray
  }

  get dependentsArr(){
    return this.f['dependents'] as FormArray
  }

  onAdd() {
    if(this.skillsArr.valid){
      let fControl =new FormControl(null,[Validators.required]);
    this.skillsArr.push(fControl)
    }
    
}

  onRemove(i:number) {
   console.log(i);
   this.skillsArr.removeAt(i)
    
}

 addDependent() {
  if(this.dependentsArr.valid){
    let dContol  =new FormGroup({
      fullname:new FormControl(null,[Validators.required]),
          relationship:new FormControl(null,[Validators.required]),
          citizenship:new FormControl(null,[Validators.required]),
          istravelling:new FormControl(null,[Validators.required])
        

    })
    this.dependentsArr.push(dContol)
    
  }
  

 }

 onDep(i:number){
  this.dependentsArr.removeAt(i)
 }

 showPassword = false;

togglePasswordVisibility() {
  this.showPassword = !this.showPassword;
}


}
