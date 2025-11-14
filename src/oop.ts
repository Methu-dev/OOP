import { NewLineKind } from './node_modules/typescript/lib/typescript.d';
// class Animal {
//     constructor(public name: string, public qualaty: string, public sound: string){}
// }

// const dog = new Animal("dog", "fine", "ghew ghew")
// console.log(dog.name)

class Animal {
    // name: string;
    // qualaty: string;
    // sound: string;

    constructor(public name: string, public qualaty: string, public sound: string) {
    //     this.name = name;
    //     this.qualaty = qualaty;
    //     this.sound = sound;
    // }
}

makeSound(){
    console.log(`${this.name} is making sound ${this.sound}`)
}
}

const cat = new Animal("cat", "cute", "meaw meaw")
cat.makeSound()
const dog = new Animal("dog", "fine", "ghew ghew");
// console.log(dog.name);
