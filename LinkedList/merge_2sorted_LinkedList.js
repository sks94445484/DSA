class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

const mergeLists = (head1, head2) => {
  if(!head1 && !head2) return null;
  if(!head1) return head2;
  if(!head2) return head1;

  let root = null;
  let next1 = head1;
  let next2 = head2;

  if(head1.val < head2.val){
    root = head1; 
    next1 = next1.next
  }
  else{
    root = head2;
    next2 = next2.next
  } 
  root.next = mergeLists(next1, next2)
  return root;
};

module.exports = {
  mergeLists,
};