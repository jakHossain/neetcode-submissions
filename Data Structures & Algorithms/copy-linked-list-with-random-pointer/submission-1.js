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
    copyRandomList(head) {

        const copyMap = new Map();
        function deepCopy(node, copyMap) {
            if (node == null) {
                return null;
            }

            if (copyMap.has(node)) {
                return copyMap.get(node);
            } 

            const copy = new Node(node.val)
            copyMap.set(node, copy);
            copy.next = deepCopy(node.next, copyMap);
            copy.random = copyMap.has(node.random) ? copyMap.get(node.random) : null;
            return copy;
        }

        return deepCopy(head, copyMap)
    }
}
