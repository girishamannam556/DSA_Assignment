
// check inptu is positive or negative or zero
//need to check if input greate than 0 to print positive
// chck input less than 0 to print negative
// check input is equa; to 0 to print Zero

const number = 3;
function checkNumber(number){
    if (number >0){
      console.log("Positive Number");
}
else if (number < 0){
      console.log("Negative Number");
}
else if (number === 0){
      console.log("Zero");
}
}
checkNumber(number)

// check if the input is divisble by 2 is equal to 0 
// means input is divisble by 2 and the remainder is 0 then  it is even number else odd number


const input = 8;
function checkEvenOrOdd(input){
    if (input %2 === 0){
      console.log("Even Number");
}
else if (input %2 === 1){
      console.log("Negative Number");
}
}
checkEvenOrOdd(input)


// check the given input is divisible by 5 and the remainder is equal to 0 to check input is divisble by 5 or not


const N = 17;
function checkDivisibeBy(N){
    if (N %5  === 0){
      console.log("Divisible by 5");
}
else{
      console.log("Not Divisible by 5");
}
}
checkDivisibeBy (N)


// we need to check both inputs are divisble by 5 and 3
// so check input is divisible by 5 is equal to 0 
// and also check input is divisible by 3 is equal to 0 

const n = 15;
function checkDivisibeBy(n){
    if (n %5  === 0 && n %3  === 0){
      console.log("Divisible by 3 and 5");
}
else{
      console.log("Not Divisible by 3 and 5");
}
}
checkDivisibeBy (n)

// check input A is greater than B, so comparision operator > and check

const A = 10;
const B = 20;
function checkLarger(A, B){
    if (A>B){
      console.log("A is larger");
}
else{
      console.log("B is larger");
}
}
checkLarger (A, B)

// need to compare largest number among three numbers
// so check a is greater than b and c to print a is larger
// then check b is greater than a and c to print b is larger
// then check c is greater than a and b to print c is larger

const a = 10;
const b = 25;
const c = 15;

function checkLarger(a, b, c){
    if (a>b && a>c){
      console.log("A is larger");
}
else if (b>a && b>c){
     console.log("B is larger");
}
else{
      console.log("C is larger");
}
}
checkLarger (a, b, c)


// need to print temperature category based on the given temperature value.

// chekc if input is 15 then it is cold
// check input is 22 then it is warm
// otherwise input is 30 then it is hot

const temp = 15;
function checkTemperature(temp){
if (temp === 15){
      console.log("Cold");
}
else if (temp === 22){
console.log("Warm");
}
else if (temp === 30){
      console.log("Hot");
}
}
checkTemperature (temp)
 

// need print grade based on user marks , if the marks is grater than eqaul to 92 it is grade A
// if marks is greater than equal to 60 and less than 92 it is grade B
// if marks is greater than equal to 35 and less than 60 it is grade C
// other it is fail


const grade = 92;
function checkGrade (grade){
    if (grade >=92){
      console.log("Grade A");
}
else if (grade>=60 && grade <92){
console.log("Grade B");
}
else if (grade>=35 && grade<60){
console.log("Grade C");
}
else{
      console.log("Fail");
}
}
checkGrade (grade)


// need to check both numbers are even, both are odd, or one is even and the other is odd.
// so check input divisible by 2 is equal to 0 , check for both numbers to print both are even
// check both inputs are divisble by 2 is equal to 1 then both are odd numbers
// otherwise both are mixed numbers 

const X = 4;
const Y = 4;

function checkEvenOrOdd (X, Y){
    if (X %2===0 && Y %2===0){
      console.log("Both are Even Numbers");
}
else if (X%2!==0 && Y%2!==0){
console.log("Both are Odd numbers");
}
else{
      console.log("Mixed Numbers");
}
}
checkEvenOrOdd (X, Y)


// hour value (0–24) and need to print the time of the day category.

// if time is less than 12 it is morning
// if time is greater than 12 and less than 16 it is afternoon
// if the input is greater than 16 and LESS THAN 21 IT IS EVENING
// it the time is greater than 21 and less than or eqaul to 24 it is night

const day = 9;
function checkTime (day){
    if (day <12 ){
      console.log("Morning");
}
else if (day>12 && day<18){
console.log("Afternoon");
}
else if(day > 18 && day < 21){
      console.log("Evening");
}
else if(day>21 && day<=24){
      console.log("Night");
}

}
checkTime (day)


// based on amount we need to print whether it is small, medium or large order
// if amount less than 1500 it is small order 
// if amount greater than or eqaul to 1500 and less than 5000 , it is medium order 
// if amount greater than or eqaul to 5000 it is large order 

const amount = 3000;
function  orderAmount(amount){
 if (amount<1500){
   console.log("Small Order");
}
else if (amount>=1500 && amount<5000){
console.log("Medium Order");
}
else if (amount>=5000){
console.log("Large Order");
} 
}
orderAmount(amount)

// we need to check the stoack is available or not based on given value

// if the value is greater than 0, then stacok available
// otherwise stock is not available 


const stock= 10;
function  checkStock (stock){
 if (stock>0){
   console.log("Stock Available");
}
else{
   console.log("Out Of Stock");

}
}
checkStock (stock)

// we need to check the given value and based on amount we need to print whether it is free delivery or charges applicable

// if the amount is greater than or eqaul to 900, it is free delivary

// otherwise  Delivery Charges Apply


const delivery = 900;
function  deliveryCharges (delivery){
 if (delivery>=900){
   console.log("Free Delivery");
}
else{   
console.log("Delivery Charges Apply");
}
}
deliveryCharges (delivery)


// based on rating value we need to print excellent, average, or poor.

// if rating is greater than equal to 4.5 it is excellent product


//if rating is greater than 2 and less than eqaul to 3, it is average product

// otherwise, it is poor product

const rating = 4.5;
function  rating(rating){
 if (rating>=4.5){
   console.log("Excellent Product");
}
else if(rating>2 && irating<=3){
console.log("Average Product");
}
else{   
console.log("Poor Product");
}
}
rating (rating)

//  based on number of days, we need to print return is allowed or not for product

// if the days are greater than or equal to 12 , retun not allowed
// otherwise return allowed




const policy = 12;
function  returnPolicy(policy){
 if (policy>=12){
   console.log("Return Not Allowed");
}
else{   
console.log("Return Allowed");
}

}
returnPolicy(policy)

//  we need to print cart limit exceed or not based on number of items in cart
// if the products count is greater than or eqaul to 12 then Cart Limit Reached
// otherwise Item Added to Cart

const limit = 12;
function  cartLimit(limit){
 if (limit>=12){
   console.log("Cart Limit Reached");
}
else{   
console.log("Item Added to Cart");
}
}
cartLimit (limit)

// we need to check the wishlist products limit and need to print Wishlist Limit Reached or Product Added to Wishlist"

// if the  wishlist products greater than or eqaul to 60 then print Wishlist Limit Reached
//otherwise print Product Added to Wishlist"


const wishlist = 20;
function  wishLimit(wishlist){
 if (wishlist>=60){
   console.log("Wishlist Limit Reached");
}else{   
   console.log("Product Added to Wishlist");
}
}
wishLimit (wishlist)

// base don amount we need to print discount applied or not
// if the amount is greater than or eqaul to 3500, then Discount Applied
// otherwise print No Discount

const purchase = 3500;
function  purchaseAmount (purchase){
 if (purchase>=3500){
   console.log("Discount Applied");
}else{   
   console.log("No Discount");
}
}
purchaseAmount (purchase)


// based on location, we need to print express delivery or normal delivery. 
//so if it is hyderabad, Express Delivery Available"
// otherwiswe it is Standard Delivery Only

const location = "Hyderabad";
function  deliveryAvailable (location){
 if (location === "Hyderabad"){
   console.log("Express Delivery Available");
}else{   
   console.log("Standard Delivery Only");
}
}
deliveryAvailable (location)


//  if the length of username is eqaul to "shopper01" and password is "myntra123" then only it is Login Successful
// otherwise it is Invalid login details

const username = "shopper01";
const password= "myntra123";
function  loginCheck(username, password){
 if (username === "shopper01" && password === "myntra123"){
   console.log("Login Successful");
}else{   
   console.log("Invalid login details");
}

}
loginCheck (input)
