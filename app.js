function arrayPlusArray(arr1, arr2){
    let sum =0;

    for (let i=0; i<arr1.length; i++){

    }
} 
// 2-masala  o dan katta bo'lsa nechta son borligini topish 0 dan kichik bo'lsa sonlar yig'indisini topish   10,-65

//umumiy yig'indini array uzunligiga bo'lish


function countPositivesSumNegatives(input) {
  let countOfPositives =0
  let sumOfNegatives = 0

  for (key of input) {
    if (key > 0) {
      countOfPositives++;
    } else  {
      sumOfNegatives+= key;
    }
  }

  return [countOfPositives, sumOfNegatives];
}

countPositivesSumNegatives([1, 2, 3, 4, 5, 6,-2, -16, -5])
console.log(countPositivesSumNegatives([1, 2, 3, 4, 5, 6,-2, -16, -5]));



//1-masala

function findAverage(array){
    //umumiy yig'indimi array uzunligiga bo'lish
    //1. yig'inidi

    if(arrayLength ==0){
        return 0
    }
    let count =0;
    for (key of array){
        count = count+key;
    }
    let arrLength =array.length

    return count / arrLength
}

findAverage([1,2,3,4,5,6,7])

console.log(findAverage([1,2,3,4,5,6,7])
);

