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
     * @return {TreeNode}
     */
    invertTree(root) {
        if (root === null) return null;

        let tmp = root.right;
        if (root.left) {
            root.right = this.invertTree(root.left);
        }

        if (tmp) {
            root.left = this.invertTree(tmp);
        }

        return root;
    }
}
