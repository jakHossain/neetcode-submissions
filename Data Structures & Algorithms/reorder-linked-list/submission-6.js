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

        let fast = head;
        let slow = head;

        while (fast.next !== null && fast.next.next !== null) {
            fast = fast.next.next;
            slow = slow.next;
        }

        //slow is at the midpoint. second half list starts on it's next
        let secondHalf = slow.next;
        slow.next = null; // slice off second half from first half

        //reverse secondHalf
        let prev = null
        while (secondHalf != null) {
            const tmp = secondHalf.next;
            secondHalf.next = prev;
            prev = secondHalf;
            secondHalf = tmp;
        }

        secondHalf = prev;

        //now interleave
        let firstHalf = head;

        const newListDum = new ListNode(0);
        let curr = newListDum;
        while (firstHalf != null && secondHalf != null) {
            curr.next = firstHalf;
            const tmp = firstHalf.next;

            curr.next.next = secondHalf;
            firstHalf = tmp;

            secondHalf = secondHalf.next;

            curr = curr.next.next;
            curr.next = null;
        }

        if (firstHalf !== null || secondHalf !== null) {
            curr.next = firstHalf !== null ? firstHalf : secondHalf;
        }


        return newListDum.next;
    }
}
