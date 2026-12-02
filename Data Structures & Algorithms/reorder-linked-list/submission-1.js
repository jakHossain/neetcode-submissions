/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {void}
     */
    reorderList(head) {
      //
      let slow = head;
      let fast = head.next;
      //ensure fast points at tail (latter half, first half of accounts for one node)
      while (fast !== null && fast.next !== null) {
        slow = slow.next;
        fast = fast.next.next;
      }
      // slow ends up at midpoint. fast ends up at tail (grows twice as fast)
      // only needed fast to know when to stop incrementing slow
     
      //reverse from midpoint to end.
      let secondHalf = slow.next; //start at midpoint +1. midpoint is going to be new tail
      slow.next = null;//severs first half from second half to make two separate lists
      let prev = null; //track new hed of reverse list and prev values 
      while (secondHalf !== null) {
        const tmp = secondHalf.next;
        secondHalf.next = prev;
        prev = secondHalf;
        secondHalf = tmp;
      }

      let first = head;
      secondHalf = prev; //restore reversed head
      //secondHalf is always shorter or equal length than first half, so it bounds while loop
      while (secondHalf !== null) {
        const tmpFirst = first.next;
        const tmpSecond = secondHalf.next;
        first.next = secondHalf;
        secondHalf.next = tmpFirst;
        first = tmpFirst;
        secondHalf = tmpSecond;
      }
    }
}
