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

        const dummy = new ListNode(0, head);

        let prev = null;
        let curr = dummy.next;

        while (curr != null) {
            let tmp = curr.next;
            curr.next = prev;

        }

        return dummy.next;
    }
}
