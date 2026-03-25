import {
  Component,
  Directive,
  forwardRef,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import {
  FormsModule,
  NG_VALIDATORS,
  AbstractControl,
  NgForm,
  ValidationErrors,
  Validator,
} from '@angular/forms';
import { CadastroForm, ResumoCadastro } from './cadastro.types';
import { ResumoModalComponent } from './resumo-modal/resumo-modal';

@Directive({
  selector: '[appMatchPassword]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => MatchPasswordDirective),
      multi: true,
    },
  ],
})
export class MatchPasswordDirective implements Validator, OnChanges {
  @Input() appMatchPassword = '';

  private onValidatorChange?: () => void;

  ngOnChanges(_: SimpleChanges): void {
    this.onValidatorChange?.();
  }

  validate(control: AbstractControl): ValidationErrors | null {
    const password = this.appMatchPassword;
    const confirmPassword = control.value;

    if (!password || !confirmPassword) {
      return null;
    }

    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  registerOnValidatorChange(fn: () => void): void {
    this.onValidatorChange = fn;
  }
}

@Component({
  selector: 'app-root',
  imports: [FormsModule, MatchPasswordDirective, ResumoModalComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  cadastro: CadastroForm = this.createInitialState();
  resumoCadastro: ResumoCadastro | null = null;

  readonly generos = ['Feminino', 'Masculino', 'Nao binario', 'Prefiro nao informar'];

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.resumoCadastro = {
      nome: this.cadastro.nome,
      email: this.cadastro.email,
      idade: this.cadastro.idade ?? 0,
      genero: this.cadastro.genero,
      cidade: this.cadastro.cidade,
      senhaMascarada: '*'.repeat(this.cadastro.senha.length),
      termos: this.cadastro.termos,
    };
  }

  resetForm(form: NgForm): void {
    this.cadastro = this.createInitialState();
    this.resumoCadastro = null;
    form.resetForm(this.cadastro);
  }

  fecharResumo(): void {
    this.resumoCadastro = null;
  }

  private createInitialState(): CadastroForm {
    return {
      nome: '',
      email: '',
      idade: null,
      senha: '',
      confirmarSenha: '',
      genero: '',
      cidade: '',
      termos: false,
    };
  }
}
