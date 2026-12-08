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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {boolean}
     */
    isSameTree(p, q) {
        if (!p && !q) {
            return true; // both null nodes
        }

        if (p && q && p.val == q.val) {
            // both defined and same
            //check left and right sides for each node
            return (
                this.isSameTree(p.left, q.left) &&
                this.isSameTree(p.right, q.right)
            )
        } else {
            //one defined and one not defined, not same
            return false;
        }
    }
}
