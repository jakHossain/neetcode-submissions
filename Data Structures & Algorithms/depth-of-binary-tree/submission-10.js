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
        let toVisit = [root];
        let level = 0;
        while (toVisit.length > 0) {
            level++;
            const nodesInLevel = toVisit.length;
            const toVisitNext = []; 
            for (let i = 0; i < nodesInLevel; i++) {
                const node = toVisit[i];
                if (node.left) toVisitNext.push(node.left);
                if (node.right) toVisitNext.push(node.right);
            }
            toVisit = toVisitNext;
        }

        return level;
        

    }
}
