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
        // split list into two halves.
        // one that goes from 0 - n/2
        // another from n/2 +1 - n-1 
        //n -1 is the last item

        let fast = head.next;
        let slow = head; // slow will eventually point to the middle of the linked list starting at n/2+1
        //make fast grow at 2x the speed of slow

        while (fast !== null && fast.next !== null) {
            slow = slow.next;
            fast = fast.next.next;
        }

        //siince we need to interleave 0, n-1, 1, n-2. We reverse the slow list (second half)
        let prev = null;
        let secondHalf = slow.next;
        slow.next = null; // sever list in middle of head.

        while (secondHalf != null) {
            let tmp = secondHalf.next;
            secondHalf.next = prev;
            prev = secondHalf;
            secondHalf = tmp;
        }

        secondHalf = prev; //start of reversed list
        console.log(head, secondHalf);

        let curr = head;
        while (secondHalf != null) {
            let tmp1 = curr.next;
            let tmp2 = secondHalf.next;
            curr.next =  secondHalf;
            secondHalf.next = tmp1;
            curr = tmp1;
            secondHalf = tmp2;
        }

        return head;
    }
}
