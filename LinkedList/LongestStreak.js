const longestStreak = (head) => {

  let current = head;
  let prev = null;
  let max = 0;
  let count = 0;

  while(current){
    if(prev === null || prev.val === current.val){
      count++;
      if(count>max){
        max=count;
      }
    }else{
      count = 1;
    }
    prev = current;
    current = current.next;
  }
  return max;
  
};


////////////////////////////////////////////////////////////////

const longestStreak = (head) => {

  return recursive(null, head, 0, 0);
  
};

const recursive = (prev, current, max, count) => {
  if(current === null){
    return max;
  }
  if(prev === null || prev.val === current.val){
    count = count + 1;
    if(count > max){
      max = count
    }
    return recursive(current, current.next, max, count)
  }else{
    return recursive(current, current.next, max, 1)
  }
}
