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


        let slow = head;
        let fast = head;
        let offset = 0;
        while (fast.next != null) {
            if (offset != n) {
                offset++;
            } else {
                slow = slow.next; //trail fast ptr by n spaces
            }
            fast = fast.next;
        }

        if (offset === n -1 && slow === head) {
            //case where we remove head
            head = head.next;
            return head;
        }

        //else we surgery
        const target = slow.next;
        slow.next= target.next;
        target.next = null;
        return head;
    }
}
