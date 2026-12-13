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

// inorder arry midpoint is always the root
// first item is the deepest leftmost node, last is the deepest right most node

class Solution {
    /**
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    buildTree(preorder, inorder) {
        let preIdx = 0;
        let inIdx = 0;

        function dfs(limit) {
            if (preIdx >= preorder.length) {
                //finished
                return null;
            }
            if (inorder[inIdx] === limit) {
                //a (left) side of tree is finished as it reached its parent
                inIdx++; //skip ahead to next side
                return null;
            }

            let root = new TreeNode(preorder[preIdx++]);
            root.left = dfs(root.val);
            root.right = dfs(limit);//right side is unbounded, exits on finished preorder
            return root;
        }
       return dfs(Infinity);
    }
}
