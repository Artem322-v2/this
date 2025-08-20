const user = {
    name: 'Alice',
    greet: function() {
            console.log(`Hello, my name is ${this.name}`);
    }
};


const newMethod = user.greet;

newMethod(); // Мы скопировали просто функцию, без ее контекста


// Задание 2

const student = {

    name: 'Alice',



    greet: function () {

        console.log(`Hello, ${this.name}!`);

    },



    delayedGreet: function () {

        setTimeout(() => {

            this.greet()

        }, 1000);

    }

};

student.greet()
student.delayedGreet() // изначально мы вызывали функцию внутри другой функции и контекст this терялся, в стрелочной функции нет своего контекста и он берет его с окружения


// Задание 4

function sayHello() {

    console.log('Hello, ' + this.name)

}


const admin = {

    name: 'Bob'

};


const user = {

    name: 'John'

};

sayHello.call(admin)
sayHello.call(user)

// const sayHelloToAdmin = sayHello.bind(admin) 

// sayHelloToAdmin()



// const sayHelloToUser = sayHelloToAdmin.bind(user)

// sayHelloToUser() В этом случае мы уже создали новую функцию с привязанным контекстом и повторный bind не вызывает изминения контекста функции