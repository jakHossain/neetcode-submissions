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
        if (!root) {
            return true;
        }

        if (root.left && root.right) {
            if (root.val <= root.left.val || root.val >= root.right.val ) {
                return false;
            }
        }


        return this.isValidBST(root.left) && this.isValidBST(root.right);
    }
}
