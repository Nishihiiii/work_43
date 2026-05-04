// создаем переменную id (number) со зн 5, company (string) для текста, isPublished (boolean), массив строк (string[]), в котором хранятся названия языков программирования
let id: number = 5;
let company: string = "Corporation";
let isPublished: boolean = true;
let tags: string[] = ["TypeScript", "JavaScript"];

let x: any = 10; //любой тип

console.log({ id, company, isPublished, tags, x }); // выводим все эти переменные в консоль, чтобы проверить их значения при запуске

// Интерфейсы и опциональные поля

//описываем  "User" (шаблон, по которому мы будем создавать пользователей)
interface User { 
  id: number;
  name: string;
  age?: number;

  greet: (message: string) => void; //описываем метод приветствия
}

// конкретный пользователь шаблону User
const user: User = {
  id: 1,
  name: "Anna",
  greet: (message: string) => console.log(message),
};

// проверяем, указан ли возраст. Если его нет, выводим текст, иначе - сам возраст
console.log(user.age === undefined ? "No age of the user" : user.age);
user.greet("Hello from User.greet()"); //приветсвие у созданного пользователя

// Типы функций: параметры и return type

// функция принимает два текстовых параметра и склеивает их в один
function concatValues(a: string, b: string): string { 
  return a + " " + b;
}

console.log(concatValues("hello", "world")); // проверяем работу функции

// Union (строка или число) + type alias

// создаем собственный тип Id, который разрешает хранить либо строку либо число
type Id = string | number;


// функция принимает параметр value, который должен быть типа Id
function printId(value: Id): void {
  console.log(`ID is equal to ${value}`);
}

// вызываем функцию. Первый раз передаем строку, второй раз число
printId("ID 123");
printId(123);

// Intersection (склейка двух интерфейсов)

// шаблон для бизнес-партнера
interface BusinessPartner {
  name: string;
  creditScore: number;
}

// шаблон с данными авторизации
interface UserIdentity {
  id: number;
  email: string;
}

// склеиваем два шаблона знаком &. Теперь Employee обязан содержать поля из обоих интерфейсов
type Employee = BusinessPartner & UserIdentity;

// функция принимает сотрудника (Employee) и выводит информацию о нем
function signContract(employee: Employee): void {
  console.log(
    `Contract signed by ${employee.name}, email: ${employee.email}, creditScore: ${employee.creditScore}`
  );
}

// передаем объект, в котором строго прописаны все 4 необходимых свойства
signContract({
  name: "Anna",
  creditScore: 800,
  id: 23,
  email: "anna@gmail.com",
});

// Enum

// создаем словарь с конкретными вариантами ошибок авторизации
enum LoginError {
  Unauthorized = "unauthorized",
  NoUser = "no_user",
  WrongCredentials = "wrong_credentials",
  Internal = "internal",
}

// функция принимает в качестве аргумента только те ошибки, которые есть словаре LoginError
function printLoginErrorMessage(error: LoginError): void {
// оператор switch проверяет, какое именно значение пришло, и выполняет соответствующий блок кода
  switch (error) {
    case LoginError.Unauthorized:
      console.log("User not authorized");
      return; // завершаем выполнение функции
    case LoginError.NoUser:
      console.log("No user was found with that username");
      return;
    case LoginError.WrongCredentials:
      console.log("Wrong credentials");
      return;
    default:
      console.log("Internal error");
      return;
  }
}

// проверяем работу функции, передавая разные варианты ошибок из нашего словаря
printLoginErrorMessage(LoginError.Unauthorized);
printLoginErrorMessage(LoginError.NoUser);
printLoginErrorMessage(LoginError.WrongCredentials);
printLoginErrorMessage(LoginError.Internal);

// Generics

class StorageContainer<T> {
// создаем пустой массив. Он будет хранить элементы того типа, который мы передадим вместо T
  private contents: T[] = [];

  // метод для добавления элемента в массив
  addItem(item: T): void {
    this.contents.push(item);
  }

  // метод для получения элемента по номеру (индексу)
  getItem(index: number): T | undefined {
    return this.contents[index];
  }
}

// создаем хранилище. контейнер принимает только текст
const usernames = new StorageContainer<string>();
usernames.addItem("Anna");
usernames.addItem("Echo BR");
console.log(usernames.getItem(0));

// создаем второе хранилище. контейнер принимает только числа
const friendCounts = new StorageContainer<number>();
friendCounts.addItem(23);
friendCounts.addItem(56);
console.log(friendCounts.getItem(1));

// Readonly
interface EmployeeReadOnly {
  readonly employeeId: number; //readonly запрещает менять это поле после создания объекта
  name: string;
  readonly startDate: Date; //дату тоже нельзя менять
  department: string;
}

// создаем конкретного сотрудника
const emp: EmployeeReadOnly = {
  employeeId: 1,
  name: "Anna",
  startDate: new Date(),
  department: "Finance",
};

// пробуем поменять обычное свойство
emp.name = "Jessica";
// если попытаться написать код: emp.employeeId = 2; 
// TypeScript выдаст ошибку, потому что свойство employeeId доступно только для чтения

// выводим итоговый объект в консоль
console.log(emp);

