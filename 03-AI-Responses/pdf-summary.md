
# pdf summary – AI Responses

## 1. ChatGPT
1. Java defines four variable types: instance variables belong to objects and are declared in a class outside methods; local variables exist only within their block and must be initialized before use; method parameters are created during a method call; and static variables are shared by all instances of a class.
2. The `toString()` method provides a textual representation of an object, making its information easier to display, including attributes that may be private.
3. Inheritance lets a subclass extend a superclass using `extends`; Java supports single class inheritance, while interfaces can provide a form of multiple inheritance.
4. A subclass inherits accessible superclass fields and methods, can add its own members, and can override inherited methods; private superclass members are not directly inherited.
5. Method overriding occurs when a subclass provides a method with the same name and parameter signature as a superclass method; overloading adds methods with different parameter lists, and overriding cannot reduce visibility.
6. Polymorphism allows an object to be treated as an instance of its class or a superclass, while an overridden method implementation is selected according to the object's actual class.
7. The `final` keyword prevents a class from being extended or a method from being overridden; `super()` calls a superclass constructor, and `super.member` accesses a superclass field or method.
8. Constructors are not inherited, superclass constructors run during subclass object creation, and a subclass needs an explicit constructor call when its superclass has no accessible default constructor.
9. An abstract method has a declaration but no implementation; an abstract class cannot be instantiated, and a concrete subclass must implement all inherited abstract methods, as shown by the `Employee`, `PermanentEmployee`, and `TemporaryEmployee` examples.
10. An array of objects stores references to objects of a declared type; declaring and creating `Student[] students = new Student[5]` creates space for five references, not five `Student` objects.


## 2. Google Gemini
1. Java defines four variable types: instance variables (object attributes created with `new`), local variables (limited to a block and initialized before use), method parameters (existing only during a method call), and `static` variables (a single copy shared by all instances of a class).
2. The `toString()` method provides a textual representation of an object and is especially useful for giving controlled access to private attributes.
3. Inheritance allows a subclass to `extend` one superclass (single inheritance in Java, with multiple inheritance partially achieved via interfaces), inheriting non-private fields and methods while adding or overriding its own.
4. Method overriding lets a subclass replace a superclass method using the exact same name and signature, and its visibility can be widened but not restricted, whereas method overloading does not replace the superclass method.
5. Polymorphism means a method declared in a superclass is overridden by subclasses, allowing an object to be treated as an instance of both its own class and every superclass in its hierarchy.
6. The `final` keyword prevents inheritance: declaring a class `final` stops it from being subclassed, and declaring a method `final` stops it from being overridden in subclasses.
7. The `super` keyword invokes a superclass constructor on the first line of a subclass constructor (`super()`) or accesses the original version of a superclass field or method.
8. Constructors are not inherited by subclasses; superclass constructors run in sequence during object creation, and removing a superclass's default constructor also removes the subclass's implicit default constructor.
9. Abstract methods lack an implementation, and abstract classes cannot be instantiated with `new`; any concrete subclass extending an abstract class must implement all inherited abstract methods or be declared `abstract` itself.
10. An array of objects stores references to multiple objects of the same declared type (initially `null` upon creation with `new`), allowing manipulation of objects containing attributes and methods.
## 3. Claude
1. Java has four variable types: instance variables belong to objects, local variables stay inside their block (initialize before use), parameters receive values in methods or constructors, and static variables are shared by the whole class.
2. The `toString()` method gives a text representation of an object and allows controlled access to its data, which is especially useful when attributes are private.
3. Inheritance uses `extends`: a class has only one direct superclass (interfaces partly provide multiple inheritance), receives its non-private fields and methods, and can add its own.
4. Overriding replaces an inherited method using the same name and parameters without reducing its visibility, while overloading does not replace the superclass method.
5. Polymorphism lets a subclass override a superclass method, and its object can also be viewed as an instance of any of its superclasses.
6. A `final` class cannot be extended, and a `final` method cannot be overridden.
7. Use `super()` on a constructor's first line to call the superclass constructor, and `super.name` to access a superclass field or method.
8. Constructors are not inherited, superclass constructors run when an object is created, and without a no-argument superclass constructor, the subclass loses its implicit default constructor.
9. An abstract class cannot be instantiated but can be a variable type; its abstract methods have no body and must be implemented by concrete subclasses, as in the employee salary example.
10. An array of objects stores references of one declared type, such as `Student[] students = new Student[5];`, which creates five `null` slots rather than five `Student` objects.



