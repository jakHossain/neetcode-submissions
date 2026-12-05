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
     * @param {ListNode} l1
     * @param {ListNode} l2
     * @return {ListNode}
     */
    addTwoNumbers(l1, l2) {

        let carry = 0;

        let first = l1;
        let second = l2;
        const sumList = new ListNode();
        let curr = sumList;
        //keep adding when numbers exist on either first second or carry
        while (first != null || second != null || carry != 0) {
            //handle null first and second cases to coalesce to zero!
            const sum = (first?.val ?? 0) + (second?.val ?? 0) + carry;
            carry = sum > 9 ? 1 : 0;
            const digit = sum % 10;

            curr.next = new ListNode(digit, null);

            curr = curr.next;
            first = first?.next;
            second = second?.next;
        }

        

        return sumList.next;

    }
}
