// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */

    constructor() {
        this.copyMap = new Map();
    }

    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head) {

        if (head == null) {
            return null;
        }

        if (this.copyMap.has(head)) {
            return this.copyMap.get(head);
        } 

        const copy = new Node(head.val)
        this.copyMap.set(head, copy);
        copy.next = this.copyRandomList(head.next);
        copy.random = this.copyMap.has(head.random) ? this.copyMap.get(head.random) : null;
        return copy;
    }
}
