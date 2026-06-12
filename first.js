let arr = [10, 20, 30, 40];

// Indexes:
// Value: 10  20  30  40
// Index:  0   1   2   3
for (let i = 0; i < arr.length; i++) {
  console.log("index: ", i, "values : ", arr[i]);
}

// ✅ Sum of array
let sum = 0;

for (let i = 0; i < arr.length; i++) {
  sum = sum + arr[i];
}
console.log("✅ Sum of array: ", sum);
let largest = 0;
for (let i = 0; i < arr.length; i++) {
  largest = arr[i];
  if (largest > arr[i + 1]) {
    largest = arr[i + 1];
  }
}
console.log("✅ Largest element: ", largest);
let smallest = arr[0];
for (let i = 0; i < arr.length; i++) {
  if (arr[i] < smallest) {
    smallest= arr[i]
  } 
}
console.log("✅ smallest element: ", smallest);
// ✅ Count even numbers
arr = [1,2,3,4,6]
let evenCount =0;
for (let i = 0; i < arr.length; i++) {
  if (arr[i]%2==0) {
    evenCount++;
  } 
}
console.log("even number count: ",evenCount)

// 🟢 DAY 2: LINEAR SEARCH
arr= [4,7,1,9,3]
let target = 9
for (let i = 0; i < arr.length; i++) {
  if (arr[i]==target) {
   console.log("Found at index of :",i);
   break;
  } 
}