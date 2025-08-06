import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../service/api.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})

export class RegisterComponent {
  constructor(private apiService:ApiService, private router:Router){}

  formData: any = {
    email: '',
    name: '',
    phoneNumber: '',
    password: '',
    role:''
  };
  message:string | null = null;

  async handleSubmit(){
    if( 
      !this.formData.email || 
      !this.formData.name || 
      !this.formData.phoneNumber || 
      !this.formData.password  || 
      !this.formData.role 
    ){
      this.showMessage("All fields are required");
      return;
    }
     //PASSWORD RESTRICTIONS
    //----------------------------------//
    // const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/;

    // if (!passwordRegex.test(this.formData.password)) {
    //   this.showMessage("Password must be at least 6 characters long, include upper and lower case letters, a number, and a special character.");
    //   return;
    // }
    //----------------------------------//

    try {
      const response: any = await firstValueFrom(
        this.apiService.registerUser(this.formData)
      );
      if (response.status === 200) {
        this.showMessage(response.message)
        this.router.navigate(["/login"]);
      }
    } catch (error:any) {
      console.log(error)
      this.showMessage(error?.error?.message || error?.message || "Unable to register a user" + error)
      
    }
  }

  showMessage(message:string){
    this.message = message;
    setTimeout(() =>{
      this.message = null
    }, 4000)
  }

}
