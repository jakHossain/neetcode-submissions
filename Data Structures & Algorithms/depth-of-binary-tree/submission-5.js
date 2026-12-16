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

        let ptr = 0;
        while (ptr < toVisit.length) {
            const size = toVisit.length;
            console.log("\n");
            while (ptr < size) {
                const node = toVisit[ptr];
                console.log(node);
                if(node.left) toVisit.push(node.left);
                if (node.right) toVisit.push(node.right);
                ptr++;
            }
            level++;
        }

        return level;
    }
}
