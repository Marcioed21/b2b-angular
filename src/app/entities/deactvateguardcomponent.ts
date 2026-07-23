import { Observable } from 'rxjs';

export interface DeactivateGuardComponent {
    canDeactivate(): Observable<boolean> | boolean;
}
