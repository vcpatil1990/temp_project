class Student {
    constructor() {
        //  console.log("enter in parent constructor")
        this.id = 20;
    }
    study() {
        console.log("Reading books");
    }
    work() {
        console.log("Doing homework");
    }
}
class Enginner extends Student {
    constructor(branch) {
        //  console.log("enter in child constructor")
        super();
        this.branch = branch;
        //   console.log("exit from child constructor")
    }
    task() {
        super.study();
        super.work();
        console.log("Solving problem");
    }
}
let obj1 = new Enginner();
// obj1.study();
// let a=obj1.id;
// console.log(a);

obj1.task();