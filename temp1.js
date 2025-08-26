class Parent{
   constructor(){
    this.parentName="Amit";
   }
}
class Child extends Parent{
constructor(){
    console.log("enter in child constructor");
    super();
    this.childName="Pratik";
}
shownames(){
    console.log("Parent name="+ this.parentName);
    console.log("Child name="+ this.childName);
}
}
const obj=new Child();
obj.shownames();