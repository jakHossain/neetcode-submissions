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
        let stack =[]; //emoty stack bc we are going in roder , so cant start at root
        let curr = root;

        //or cond to bootstrap root
        while (stack.length > 0 || curr !== null) {
            while (curr !== null) {
                /// push all left most descendants
                stack.push(curr); //this where right/root node gets added after loop
                curr = curr.left;
            }
            //pull out smallest node not visited
            curr = stack.pop();
            k--; //decrement current smalelst node
            if (k === 0) {
                // the 0th at k is the kth smallest node
                return curr.val
            }

            //setup right node to be added to visit stack on next loop (prioritizing it's left descendants)
            curr = curr.right; 
            }

            return null;
    }
}
