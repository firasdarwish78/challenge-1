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
 
