class Animal {
    constructor(name,age) {
        this.name = name;
        this.age = age;
    }
    makesound() {
        console.log(this.name + "makes a sound"+"  "+this.age);
    }
}
class Dog extends Animal {
    constructor(name,age,eat) {
        super(name,age);
        this.eat=eat;
    }
    bark() {
        console.log(this.name + "Barks and his age is "+this.age+"he is eating"+this.eat);
    }
    callParentSound() {
        super.makesound();
    }
}
const obj = new Dog("Ramu",6,"food");
obj.bark();
obj.callParentSound();