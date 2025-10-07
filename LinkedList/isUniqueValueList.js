
const isUnivalueList = (head) => {
  if(head.next === null) return true
  let result = isUnivalueList(head.next)
  return  result ?( 
    (head.next.val === head.val)? true :  false        
  ) : false 
};

module.exports = {
  isUnivalueList,
};

/////////////////////////

const isUnivalueList = (head) => {
  let current = head;
  let prev = null;
  while(current){
    if(prev && prev.val !== current.val){
      return false;
    }
    prev = current;
    current= current.next;
  }
  return true
};

module.exports = {
  isUnivalueList,
};