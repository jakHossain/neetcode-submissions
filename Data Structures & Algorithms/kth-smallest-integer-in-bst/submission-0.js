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
     * @param {number} k
     * @return {number}
     */
    kthSmallest(root, k) {
        const smallest = [];

        let dfsStack = [root];
        while (smallest.length <= k && dfsStack.length > 0) {
            const curr = dfsStack.pop();
            if (curr) {
                smallest.push(curr.val);
            }
            if (curr.right) dfsStack.push(curr.right);
            if (curr.left) dfsStack.push(curr.left); // next to be popped
        }

        console.log(smallest);
        return smallest[smallest.length -1];
    }
}
