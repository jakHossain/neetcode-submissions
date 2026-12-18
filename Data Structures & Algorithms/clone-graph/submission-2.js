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
        function copyNode(node) {
            if (!node) return null;
            if (oldToNew.has(node)) return oldToNew.get(node);

            const copy = new Node(node.val);
            oldToNew.set(node, copy);
            for (const nei of node.neighbors) {
                const copiedNeight = copyNode(nei);
                copy.neighbors.push(copiedNeight);
            }
            return copy;
        }

        return copyNode(node);
    }
}
