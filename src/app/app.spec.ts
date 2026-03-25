import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  function setInputValue(element: HTMLInputElement, value: string) {
    element.value = value;
    element.dispatchEvent(new Event('input'));
    element.dispatchEvent(new Event('blur'));
  }

  function setSelectValue(element: HTMLSelectElement, value: string) {
    element.value = value;
    element.dispatchEvent(new Event('change'));
    element.dispatchEvent(new Event('blur'));
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Formulario de cadastro');
    expect(compiled.querySelector('form')).toBeTruthy();
  });

  it('should keep the submit button disabled while the form is invalid', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;

    expect(button.disabled).toBe(true);
  });

  it('should show a summary modal after a valid submit', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    setInputValue(compiled.querySelector('#nome') as HTMLInputElement, 'Maria Silva');
    setInputValue(compiled.querySelector('#email') as HTMLInputElement, 'maria@email.com');
    setInputValue(compiled.querySelector('#idade') as HTMLInputElement, '28');
    setSelectValue(compiled.querySelector('#genero') as HTMLSelectElement, 'Feminino');
    setInputValue(compiled.querySelector('#senha') as HTMLInputElement, '123456');
    setInputValue(compiled.querySelector('#confirmarSenha') as HTMLInputElement, '123456');
    setInputValue(compiled.querySelector('#cidade') as HTMLInputElement, 'Vitoria');

    const termos = compiled.querySelector('#termos') as HTMLInputElement;
    termos.checked = true;
    termos.dispatchEvent(new Event('change'));
    termos.dispatchEvent(new Event('blur'));

    fixture.detectChanges();
    await fixture.whenStable();

    const button = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(button.disabled).toBe(false);

    button.click();
    fixture.detectChanges();
    await fixture.whenStable();

    const modal = compiled.querySelector('.modal-panel') as HTMLElement | null;

    expect(modal).toBeTruthy();
    expect(modal?.textContent).toContain('Maria Silva');
    expect(modal?.textContent).toContain('maria@email.com');
    expect(modal?.textContent).toContain('Vitoria');

    const closeButton = compiled.querySelector('.close-button') as HTMLButtonElement;
    closeButton.click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(compiled.querySelector('.modal-panel')).toBeNull();
  });
});
