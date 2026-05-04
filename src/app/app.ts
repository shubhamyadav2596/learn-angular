import { Component, inject, Inject, signal } from '@angular/core';
import { UserService } from './services/user-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { User } from './models/user';
// import { Login } from './login/login';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // userService = inject(UserService)

  // users = toSignal<User[]>(this.userService.getUsers())

  users = signal<User[]>([]);

  name = signal<string>('');
  email = signal<string>('');

  editingUpdateId = signal<number | null>(null);

  constructor(private userService: UserService) {}
  ngOnInit() {
    this.loadUser();
  }

  loadUser() {
    this.userService.getUsers().subscribe((users) => {
      this.users.set(users);
    });
  }

  // update user logic
  editUser(user: User) {
    this.editingUpdateId.set(user.id!);
    this.name.set(user.name);
    this.email.set(user.email);
  }

  submitForm() {
    // event.preventDefault();
    const newUser: User = {
      name: this.name(),
      email: this.email(),
      isActive: false,
    };

    // update user
    if (this.editingUpdateId() !== null) {
      this.userService.updateUser(this.editingUpdateId()!, newUser).subscribe(() => {
        alert('User Update Successfylly');
        this.afterSave();
      });
    } else {
      this.userService.addUser(newUser).subscribe((addedUser) => {
        alert('User added successfully!');
        console.log('User added:', addedUser);
        this.afterSave();
      });
    }
  }

  toogleStatus(user: User) {
    this.userService.updateUserStatus(user.id!, !user.isActive).subscribe(() => {
      this.users.update((list) =>
        list.map((u) => (u.id === user.id ? { ...u, isActive: !u.isActive } : u)),
      );
    });
  }

  // delete User

  deleteUser(user: User) {
    const confirmDelete = confirm('Do you really want to delete this user?');
    if (!confirmDelete) return;

    this.userService.deleteUser(user.id!).subscribe(() => {
      this.users.update((list) => list.filter((u) => u.id !== user.id));
    });
  }

  afterSave() {
    this.loadUser();
    this.name.set('');
    this.email.set('');
    this.editingUpdateId.set(null);
  }
}
