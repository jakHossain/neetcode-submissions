/**
 * // Definition for a Node.
 * class Node {
 *     constructor(val = 0, neighbors = []) {
 *       this.val = val;
 *       this.neighbors = neighbors;
 *     }
 * }
 */

class Solution {
    /**
     * @param {Node} node
     * @return {Node}
     */
    cloneGraph(node) {
        const oldToNew = new Map();

        function clone(node) {
            if (!node) return null;
            if (oldToNew.has(node)) return oldToNew.get(node);

            const copy = new Node(node.val);
            oldToNew.set(node, copy);
            for (const n of node.neighbors){
                copy.neighbors.push(clone(n));
            } 

            return copy;
        }

        return clone(node);
    }
}
