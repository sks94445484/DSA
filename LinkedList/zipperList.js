// class Node {
//   constructor(val) {
//     this.val = val;
//     this.next = null;
//   }
// }

const zipperLists = (head1, head2) => {
  if(!head1){
    return head2;
  }
  let root = head1;
  let tail = root;
  let current1 = head1.next;
  let current2 = head2;
  while(current1 && current2){
    let next1 = current1.next;
    let next2 = current2.next;
    tail.next = current2;
    current2.next = current1;
    tail = current1;
    current1 = next1
    current2 = next2  
  }
  if(!current1 && current2){
    tail.next = current2;
  }
  if(!current2 && current1){
    tail.next = current1;
  }
  return root;
};

module.exports = { zipperLists };
