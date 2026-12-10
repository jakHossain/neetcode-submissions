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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {TreeNode}
     */
    lowestCommonAncestor(root, p, q) {
        let curr = root;

        while (curr !== null) {
            if (p.val < curr.val && q.val < curr.val) {
                curr = curr.left; //search left since both targets are smaller
            } else if (p.val > curr.val && q.val > curr.val) {
                curr = curr.right;
            } else {
                //equal/divergent case. one is on left one is on right of curr, curr is LCA 
                return curr;
            }
        }

        return null;
        
    }
}
