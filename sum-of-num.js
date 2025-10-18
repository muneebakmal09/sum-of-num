let nums = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let target = 5;

function sum_of_num(target, nums) {
  for (let i = 0; i < nums.length; i++) {
    diff = target - nums[i];
   let  index_target= nums.indexOf(diff)
   let  index_num= nums.indexOf(i)
    if (nums.includes(diff)) {
      console.log('the sum of ' + diff + `(${index_target})` , '+', i +`(${index_num})` +  ' is ' + target);
    }
  }
}

sum_of_num(target, nums);
