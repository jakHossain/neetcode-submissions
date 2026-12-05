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
        [1,2,3,4,5]
        let offset = 0;
        let fast = head;
        //move fast to create n-size gap
        while (offset < n) {
            fast = fast.next;
            offset++; 
        }

        let slow = new ListNode(0, head); //add dummy pointing to head to handle if target is head
        while (fast !== null) {
            fast = fast.next;
            slow = slow.next;
        }

        //slow is at one position behind target
        const target = slow.next;
        if (target == head) {
            return head.next;
        }
        slow.next = target.next;
        target.next = null;
        return head;
    }
}
