import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { form, FormField } from "@angular/forms/signals";

interface formData {
    email: string;
    password: string;
}

@Component({
    selector: 'app-root',
    templateUrl: 'index.html',
    styleUrl:'styles.css',
    imports: [FormField],
    changeDetection: ChangeDetectionStrategy.OnPush,

})
export class App {
 loginModel = signal<formData>({
    email:'',
    password: '',

}); 
loginForm = form(this.loginModel);
}




