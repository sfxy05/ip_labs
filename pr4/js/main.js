// Практична робота #4, варіант 1: "Система управління курсами"
// Робота з об'єктами в JavaScript. Прототипне наслідування
// Яцун Софія, ТК-41
// Приклад: онлайн-школа для мандрівників

// ============ Спільні методи ============
const schoolMethods = {
    // перетворює список об'єктів на рядок з іменами
    joinNames(list) {
        return list.length ? list.map((item) => item.name).join(", ") : "порожньо";
    },
    introduce() {
        console.log(this.role + ": " + this.name);
    }
};

// ============ Course ============
function Course(name) {
    this.name = name;
    this.students = [];
}
Course.prototype = Object.create(schoolMethods);
Course.prototype.constructor = Course;
Course.prototype.role = "Курс";

Course.prototype.addStudent = function (student) {
    this.students.push(student);
    student.courses.push(this); // курс одразу з'являється і в студента
};

Course.prototype.addStudents = function (...students) {
    students.forEach((student) => this.addStudent(student));
};

Course.prototype.showStudents = function () {
    console.log(`${this.name} (${this.students.length}): ${this.joinNames(this.students)}`);
};

// ============ Teacher ============
function Teacher(name) {
    this.name = name;
    this.courses = [];
}
Teacher.prototype = Object.create(schoolMethods);
Teacher.prototype.constructor = Teacher;
Teacher.prototype.role = "Викладач";

Teacher.prototype.addCourse = function (course) {
    this.courses.push(course);
};

Teacher.prototype.showCourses = function () {
    console.log(`${this.name} викладає: ${this.joinNames(this.courses)}`);
};

// ============ Student ============
function Student(name) {
    this.name = name;
    this.courses = [];
}
Student.prototype = Object.create(schoolMethods);
Student.prototype.constructor = Student;
Student.prototype.role = "Студент";

Student.prototype.showCourses = function () {
    console.log(`${this.name} вивчає: ${this.joinNames(this.courses)}`);
};

// ============ Тестові об'єкти ============
const french = new Course("Французька для подорожей");
const photo = new Course("Тревел-фотографія");
const planning = new Course("Планування маршрутів");

const teacherA = new Teacher("Наталія Гайдук");
const teacherB = new Teacher("Павло Сорока");
teacherA.addCourse(french);
teacherB.addCourse(photo);
teacherB.addCourse(planning);

const solomiia = new Student("Соломія Панчук");
const ostap = new Student("Остап Левицький");
const yana = new Student("Яна Дорош");
french.addStudents(solomiia, yana);
photo.addStudents(solomiia, ostap, yana);

console.log("=== Хто є хто ===");
french.introduce();   // Курс: Французька для подорожей
teacherA.introduce(); // Викладач: Наталія Гайдук
ostap.introduce();    // Студент: Остап Левицький

console.log("=== Студенти на курсах ===");
french.showStudents();   // Французька для подорожей (2): Соломія Панчук, Яна Дорош
photo.showStudents();    // Тревел-фотографія (3): Соломія Панчук, Остап Левицький, Яна Дорош
planning.showStudents(); // Планування маршрутів (0): порожньо

console.log("=== Курси викладачів ===");
teacherA.showCourses(); // Наталія Гайдук викладає: Французька для подорожей
teacherB.showCourses(); // Павло Сорока викладає: Тревел-фотографія, Планування маршрутів

console.log("=== Курси студентів ===");
solomiia.showCourses(); // Соломія Панчук вивчає: Французька для подорожей, Тревел-фотографія
ostap.showCourses();    // Остап Левицький вивчає: Тревел-фотографія

console.log("=== Прототипне наслідування ===");
console.log(schoolMethods.isPrototypeOf(french)); // true
console.log(schoolMethods.isPrototypeOf(ostap));  // true
console.log(yana instanceof Student);             // true
console.log(yana instanceof Teacher);             // false
console.log("introduce" in yana);                 // true: метод знайдено в ланцюжку прототипів
console.log(Object.hasOwn(yana, "introduce"));    // false: у самому об'єкті його немає
