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
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        let beforeN = new ListNode(0, head); //track the node before the target with dummy
        let count = 0; //when count = n, then we start shifting beforeN for offset

        let curr = head;
        while (curr !== null) {
            if (count < n) {
                count++;
            } else {
                beforeN = beforeN.next;
            }
            curr = curr.next;
        }

        //beforeN should be node before the target
        const target = beforeN.next;
        const afterNNext = target.next;
        if (target == head) {
            //if target is head, then just return next
            return head.next;
        }
        beforeN.next = afterNNext;
        target.next = null;
        return head;
    }
}
