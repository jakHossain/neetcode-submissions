/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    maxDepth(root) {
        if (!root) return 0;

        let level = 0;
        const toVisit = [root];

        while (toVisit.length > 0) {
            const size = toVisit.length;
            for (let i = 0; i < size; i++) {
                const node = toVisit.shift();
                if(node.left) toVisit.push(node.left);
                if (node.right) toVisit.push(node.right);
            }
            level++;
        }

        return level;
    }
}
