import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { InputTransformComponent } from './components/input-transform/input-transform.component';
import { of } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export interface User {
  name: string;
  age: string;
  profession: string;
  id: string;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, InputTransformComponent],
  template: ` <app-input-transform
      [userAge]="userDatasList[0].age"
      [showUserAge]="showUser"
    />
    <!--<div-->
    <!--    style="-->
    <!--    display: flex;-->
    <!--    justify-content: center;-->
    <!--    align-items: center;-->
    <!--    flex-direction: column;-->
    <!--    gap: 1rem;-->
    <!--  "-->
    <!--  >-->
    <!--    <button (click)="renderBlock = true">Renderizar título</button>-->

    <!--    @defer (when renderBlock) {-->
    <!--      <h3 style="color: red">Element rendered on interaction</h3>-->
    <!--    } @placeholder {-->
    <!--      <span style="color: blue">Conteúdo inicial do placeholder</span>-->
    <!--    }-->
    <!--  </div>-->`,
  standalone: true,
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  destroyedRef = inject(DestroyRef);
  showUser = 'true';
  renderBlock = false;
  title = 'learnAngular17';
  userDatasList: Array<User> = [
    { age: '24', name: 'Marcos', profession: 'Software Developer', id: '123' },
    { age: '20', name: 'Carlos', profession: 'Scrum Master', id: '432' },
    { age: '21', name: 'Pedro', profession: 'UI/UX Designer', id: '115' },
    { age: '32', name: 'Victor', profession: 'Software Developer', id: '544' },
  ];
  userDatas$ = of(this.userDatasList);

  ngOnInit(): void {
    this.userDatas$.pipe(takeUntilDestroyed(this.destroyedRef)).subscribe({
      next: (response) => console.log('User Datas in Observable', response),
    });
  }
}
