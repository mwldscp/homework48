const info = {
    name: "Victoria",
    age: 25,
    salary: 200,
    savings: 1000,
};

function addToSavings (){
    this.savings += this.salary;
     console.log(`Накопления - ${this.savings}`)   
};
addToSavings.call(info);