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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1, list2) {
        if (list1 === null || list2 === null) {
            return list1 === null ? list2 : list1;
        }

        //both list1 and list2 are non null here
        //init head
        let head = null;
        if (list1.val > list2.val) {
            head = list2;
            list2 = list2.next;
        } else {
            head = list1;
            list1 = list1.next;
        }

        //merge rest of list
        let curr = head;
        while (list1 !== null && list2 !== null) {
            if (list1.val > list2.val) {
                curr.next = list2;
                list2 = list2.next;
            } else {
                curr.next = list1;
                list1 = list1.next;
            }
            curr = curr.next;
        }

        //handle leftover of one list
        if (list1 === null || list2 === null) {
            curr.next = list1 === null ? list2 : list1;
        }

        return head;
    }
}
