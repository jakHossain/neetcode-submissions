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
     * @return {boolean}
     */
    isValidBST(root) {
       return this.isValid(root, -Infinity, Infinity);
    }

    isValid(node, min, max) {
        if (!node) return true;
        if (!(min < node.val && node.val < max)) {
            return false;
        }

        return (
            this.isValid(node.left, min, node.val) &&
            this.isValid(node.right, node.val, max)
        )
    }
}
