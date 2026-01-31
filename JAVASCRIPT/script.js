// document.getElementById("demo").innerHTML = "Hello Himanshu";

// var a =3;
// var b = 4;
// var sum = function(a,b) { return a+b };
// let c  = sum(2,3);
// console.log(c);
// var result = (a,b) => {return a *b};
// let d = result(4,5);
// console.log(d);

const personDetail = {
    Name: "Himansnu",
    Age: 18,
    Address: "Bihar",
    print : function() {
            return this.Name + " " + this.Age;
        }
};
var a = personDetail.print();
console.log(a);


