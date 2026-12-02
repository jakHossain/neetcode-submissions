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
     * @return {ListNode}
     */
    reverseList(head) {
        if (head === null || head.next ===null) {
            return head;
        }

        let prev = null;
        let curr = head;
        while (curr) {
            const next = curr.next; //store next curr
            curr.next = prev; // replace curr's next with prev (reverse)
            prev = curr; // set curr as next prev for next round
            curr = next; // move forward curr
        }

        return prev; //return prev as last curr will be null
    }
}
