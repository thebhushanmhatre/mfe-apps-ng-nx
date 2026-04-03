import { JsonPipe, TitleCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

interface FormFieldConfig {
  name: string;
  inputType: string;
  defaultValue: string | number;
  isRequired?: boolean;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  isEmail?: boolean;
  pattern?: string;
  options?: { id: string; title: string }[];
}

@Component({
  selector: 'app-register-form',
  imports: [ReactiveFormsModule, TitleCasePipe, JsonPipe],
  templateUrl: './register-form.html',
  styleUrl: './register-form.css',
})
export class RegisterForm {
  registerForm!: FormGroup;
  registrationSuccess = false;
  registrationError: string = '';
  streams = [
    {
      id: 'science',
      title: 'Science',
    },
    {
      id: 'commerce',
      title: 'Commerce',
    },
    {
      id: 'arts',
      title: 'Arts',
    },
  ];
  registerFormConfig: FormFieldConfig[] = [
    {
      name: 'Name',
      inputType: 'text',
      defaultValue: '',
      isRequired: true,
      minLength: 3,
    },
    {
      name: 'Age',
      inputType: 'number',
      defaultValue: 18,
      isRequired: true,
      min: 18,
    },
    {
      name: 'Email',
      inputType: 'email',
      defaultValue: '',
      isRequired: true,
      isEmail: true,
    },
    {
      name: 'Stream',
      inputType: 'select',
      defaultValue: '',
      isRequired: true,
      options: this.streams,
    },
    {
      name: 'SSC Percentage',
      inputType: 'number',
      defaultValue: '',
      isRequired: true,
      min: 35,
      max: 100,
    },
    {
      name: 'School Name',
      inputType: 'text',
      defaultValue: '',
      isRequired: true,
      minLength: 3,
    },
    {
      name: 'Address Line 1',
      inputType: 'text',
      defaultValue: '',
      isRequired: true,
    },
    {
      name: 'Address Line 2',
      inputType: 'text',
      defaultValue: '',
    },
    {
      name: 'City/Village',
      inputType: 'text',
      defaultValue: '',
      isRequired: true,
      minLength: 3,
    },
    {
      name: 'State',
      inputType: 'text',
      defaultValue: '',
      isRequired: true,
      minLength: 3,
    },
    {
      name: 'Zip Code',
      inputType: 'number',
      defaultValue: '',
      isRequired: true,
      pattern: '^[0-9]{6}$',
    },
    {
      name: 'Favorite Color',
      inputType: 'color',
      defaultValue: '',
      isRequired: true,
    },
  ]; // this can be array or json object as per requirement

  // Field attributes in form config:
  // name, defaultValue, isRequired, min, max, minLength, maxLength, isEmail, pattern, options, ...

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // this.registerForm = this.fb.group({
    //   name: ['', [Validators.required, Validators.minLength(3)]],
    //   age: [18, [Validators.required, Validators.min(18)]],
    //   email: ['', [Validators.required, Validators.email]],
    //   stream: ['', [Validators.required]],
    //   sscPercentage: [
    //     '',
    //     [Validators.required, Validators.min(35), Validators.max(100)],
    //   ],
    //   schoolName: ['', [Validators.required, Validators.minLength(3)]],
    //   addressLine1: ['', [Validators.required]],
    //   addressLine2: [''],
    //   cityVillage: ['', [Validators.required, Validators.minLength(3)]],
    //   state: ['', [Validators.required, Validators.minLength(3)]],
    //   zipCode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
    //   favoriteColor: ['', [Validators.required]],
    // });

    let formGroups: any = {};
    this.registerFormConfig.forEach((field) => {
      let validations = [];

      if (field.isRequired) {
        validations.push(Validators.required);
      }

      if (field.minLength) {
        validations.push(Validators.minLength(field.minLength));
      }

      if (field.maxLength) {
        validations.push(Validators.maxLength(field.maxLength));
      }

      if (field.min) {
        validations.push(Validators.min(field.min));
      }

      if (field.max) {
        validations.push(Validators.max(field.max));
      }

      if (field.isEmail) {
        validations.push(Validators.email);
      }

      if (field.pattern) {
        validations.push(Validators.pattern(field.pattern));
      }

      formGroups[field.name] = [field.defaultValue || '', validations];
    });

    this.registerForm = this.fb.group(formGroups);
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      return;
    }

    const newUser = {
      id: Date.now(),
      ...this.registerForm.value,
    };

    console.log('New User that wants to register:', newUser);
  }
}
